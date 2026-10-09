import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type { Subject } from "@/types/curriculum";
import type { RehydratedAttempt } from "@/types/progressSync";

interface LessonHistoryRow {
  lesson_id: string;
  lesson_date: string;
  subject: string;
  topic: string;
  quiz_correct: number | null;
  quiz_total: number | null;
  flashcards_reviewed: number;
  duration_minutes: number;
  video_watch_pct: number | null;
  visual_model_opened: boolean | null;
  is_on_schedule: boolean | null;
  parent_signed_off: boolean;
  answers: Record<string, string> | null;
  scratchpad_png: string | null;
  signed_off_at: string;
}

/**
 * Called once per login (see src/lib/useActiveStudent.ts) to recover a student's completed-lesson
 * status on a different device/browser than the one they finished it on — localStorage
 * (src/store/progressStore.ts) is still this app's primary, same-device source of truth, so the
 * client only fills in whatever lessons it doesn't already have locally (see
 * progressStore's mergeRemoteAttempts). No PIN required: a student reading back their own
 * completion history is not a parent-only action.
 */
export async function GET(req: NextRequest) {
  const studentId = req.nextUrl.searchParams.get("studentId");
  if (!studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId.", attempts: [] }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: true, attempts: [] });
  }

  try {
    const { data, error } = await supabase
      .from("lesson_history")
      .select(
        "lesson_id, lesson_date, subject, topic, quiz_correct, quiz_total, flashcards_reviewed, duration_minutes, video_watch_pct, visual_model_opened, is_on_schedule, parent_signed_off, answers, scratchpad_png, signed_off_at"
      )
      .eq("student_id", studentId);
    if (error) throw new Error(error.message);

    const attempts: RehydratedAttempt[] = (data as LessonHistoryRow[]).map((row) => ({
      lessonId: row.lesson_id,
      dateISO: row.signed_off_at ?? `${row.lesson_date}T00:00:00.000Z`,
      subject: row.subject as Subject,
      topic: row.topic,
      quiz:
        row.quiz_correct != null && row.quiz_total != null
          ? { correct: row.quiz_correct, total: row.quiz_total }
          : null,
      flashcardsReviewed: row.flashcards_reviewed,
      durationMinutes: row.duration_minutes,
      videoWatchPercent: row.video_watch_pct ?? undefined,
      visualModelOpened: row.visual_model_opened ?? undefined,
      onSchedule: row.is_on_schedule ?? undefined,
      signedOff: row.parent_signed_off,
      answers: row.answers ?? undefined,
      scratchpadDataUrl: row.scratchpad_png ?? undefined,
    }));

    return NextResponse.json({ success: true, attempts });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error rehydrating progress.";
    return NextResponse.json({ success: false, error: message, attempts: [] }, { status: 502 });
  }
}
