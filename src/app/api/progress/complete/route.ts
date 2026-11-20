import { NextRequest, NextResponse } from "next/server";
import { syncProgressToSupabase } from "@/lib/supabaseSync";
import { sendTelegramMessage } from "@/lib/telegram";
import { formatParentReport } from "@/lib/lessonReport";
import type { CompleteLessonRequestBody } from "@/types/progressSync";

function escapeMarkdown(text: string): string {
  return text.replace(/([_*`[\]])/g, "\\$1");
}

/**
 * Student-initiated, no PIN required (same trust level as /api/tutor-chat — this device is
 * already scoped to one student via the Student Access passcode). Called from
 * LessonSession.handleFinishSession when "Finish Session" is clicked. There is no parent PIN
 * sign-off any more: finishing records the completion (so it's recoverable from a different
 * device/browser) and sends the parents a "student finished" Telegram message.
 */
export async function POST(req: NextRequest) {
  let body: CompleteLessonRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!body?.studentId || !body?.lessonId || !body?.dateISO) {
    return NextResponse.json({ success: false, error: "Missing studentId, lessonId, or dateISO." }, { status: 400 });
  }

  const result = await syncProgressToSupabase({
    studentId: body.studentId,
    lessonId: body.lessonId,
    dateISO: body.dateISO,
    subject: body.subject,
    topic: body.topic,
    quiz: body.quiz,
    flashcardsReviewed: body.flashcardsReviewed,
    durationMinutes: body.durationMinutes,
    videoWatchPercent: body.videoWatchPercent,
    visualModelOpened: body.visualModelOpened,
    simulatorEngaged: body.simulatorEngaged,
    onSchedule: body.onSchedule,
    answers: body.answers,
    scratchpadDataUrl: body.scratchpadDataUrl,
    parentSignedOff: true,
    xp: body.progress?.xp,
    streak: body.progress?.streak,
    badges: body.progress?.badges,
    performanceNotes: body.progress?.performanceNotes,
    weakTopics: body.progress?.weakTopics,
  });

  const studentName = body.studentName ?? "Your student";
  const message = body.report
    ? [
        "*Crab Pulsar Tutor — Lesson Report* ✅",
        "",
        ...formatParentReport(studentName, body.topic, body.report).map(escapeMarkdown),
      ].join("\n")
    : [
        "*Crab Pulsar Tutor — Lesson Finished* ✅",
        "",
        `🎓 *Student:* ${escapeMarkdown(studentName)} has finished the lesson.`,
        `📝 *Topic:* ${escapeMarkdown(body.topic)}`,
        `⏱ *Duration:* ${body.durationMinutes} min`,
        `🎯 *Quiz:* ${
          body.quiz
            ? `${body.quiz.correct}/${body.quiz.total} (${Math.round((body.quiz.correct / Math.max(body.quiz.total, 1)) * 100)}%)`
            : "Not attempted"
        }`,
      ].join("\n");

  let parentNotified = true;
  try {
    await sendTelegramMessage(message.length > 3900 ? `${message.slice(0, 3890)}…` : message);
  } catch (err) {
    parentNotified = false;
    console.warn("Lesson-finished Telegram notification failed:", err);
  }

  return NextResponse.json({ success: true, cloudSynced: result.synced, parentNotified });
}
