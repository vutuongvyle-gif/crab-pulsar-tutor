import { NextRequest, NextResponse } from "next/server";
import { syncProgressToSupabase } from "@/lib/supabaseSync";
import type { CompleteLessonRequestBody } from "@/types/progressSync";

/**
 * Student-initiated, no PIN required (same trust level as /api/tutor-chat — this device is
 * already scoped to one student via the Student Access passcode). Called from
 * LessonSession.handleFinishSession as soon as "Finish Session" is clicked, so a completion is
 * recoverable from a different device/browser even if the parent never does the PIN sign-off
 * flow (see /api/notify, which later updates this same row to parent_signed_off: true).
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
    onSchedule: body.onSchedule,
    answers: body.answers,
    scratchpadDataUrl: body.scratchpadDataUrl,
    parentSignedOff: false,
  });

  return NextResponse.json({ success: true, cloudSynced: result.synced });
}
