import { NextRequest, NextResponse } from "next/server";
import { sendTelegramMessage } from "@/lib/telegram";
import { syncProgressToSupabase } from "@/lib/supabaseSync";
import type { NotifyRequestBody } from "@/types/session";

function escapeMarkdown(text: string): string {
  return text.replace(/([_*`[\]])/g, "\\$1");
}

export async function POST(req: NextRequest) {
  let body: NotifyRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const expectedPin = process.env.PARENT_PIN;
  if (!expectedPin) {
    return NextResponse.json(
      { success: false, error: "Server is missing PARENT_PIN configuration." },
      { status: 500 }
    );
  }

  if (!body?.pin || body.pin !== expectedPin) {
    return NextResponse.json({ success: false, error: "Incorrect PIN. Please try again." }, { status: 401 });
  }

  const { summary } = body;
  if (!summary) {
    return NextResponse.json({ success: false, error: "Missing session summary." }, { status: 400 });
  }

  const parsedDate = new Date(summary.dateISO);
  const dateLabel = Number.isNaN(parsedDate.getTime())
    ? summary.dateISO
    : parsedDate.toLocaleDateString("en-NZ", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  const quizLine = summary.quiz
    ? `${summary.quiz.correct}/${summary.quiz.total} (${Math.round(
        (summary.quiz.correct / Math.max(summary.quiz.total, 1)) * 100
      )}%)`
    : "Not attempted";

  const message = [
    "*Crab Pulsar Tutor — Session Complete* ✅",
    "",
    `📅 *Date:* ${escapeMarkdown(dateLabel)}`,
    `⏱ *Duration:* ${summary.durationMinutes} min`,
    `📘 *Subject:* ${escapeMarkdown(summary.subject)}`,
    `📝 *Topic:* ${escapeMarkdown(summary.topic)}`,
    `🎯 *Quiz / Flashcard Accuracy:* ${quizLine}`,
    `🗂 *Flashcards Reviewed:* ${summary.flashcardsReviewed}`,
    `✅ *Practice:* Completed & Signed off by Parent`,
  ].join("\n");

  try {
    await sendTelegramMessage(message);
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error sending Telegram message.";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 502 });
  }

  // Best-effort cloud mirror (see src/lib/supabaseSync.ts) — Telegram delivery above is what
  // actually gates "success" here, so a missing/failed Supabase sync never blocks sign-off.
  let cloudSynced = false;
  if (body.lessonId && body.progress && body.studentId) {
    const result = await syncProgressToSupabase({
      studentId: body.studentId,
      lessonId: body.lessonId,
      dateISO: summary.dateISO,
      subject: summary.subject,
      topic: summary.topic,
      quiz: summary.quiz,
      flashcardsReviewed: summary.flashcardsReviewed,
      durationMinutes: summary.durationMinutes,
      videoWatchPercent: summary.videoWatchPercent,
      visualModelOpened: summary.visualModelOpened,
      simulatorEngaged: summary.simulatorEngaged,
      onSchedule: summary.onSchedule,
      answers: summary.answers,
      scratchpadDataUrl: summary.scratchpadDataUrl,
      xp: body.progress.xp,
      streak: body.progress.streak,
      badges: body.progress.badges,
      performanceNotes: body.progress.performanceNotes,
      weakTopics: body.progress.weakTopics,
    });
    cloudSynced = result.synced;
    if (!result.synced) {
      console.warn("Supabase sync skipped/failed:", result.error);
    }
  }

  return NextResponse.json({ success: true, cloudSynced });
}
