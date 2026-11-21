import type { Subject } from "@/types/curriculum";
import type { RehydratedAttempt } from "@/types/progressSync";

/** One `lesson_history` row as /api/progress/rehydrate selects it (see supabase/schema.sql). */
export interface LessonHistoryRow {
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
  /** Absent when supabase/add_simulator_engaged_2026-11-21.sql has not been run yet. */
  simulator_engaged?: boolean | null;
  is_on_schedule: boolean | null;
  parent_signed_off: boolean;
  answers: Record<string, string> | null;
  scratchpad_png: string | null;
  signed_off_at: string;
}

const BASE_COLUMNS =
  "lesson_id, lesson_date, subject, topic, quiz_correct, quiz_total, flashcards_reviewed, duration_minutes, video_watch_pct, visual_model_opened, is_on_schedule, parent_signed_off, answers, scratchpad_png, signed_off_at";

export const LESSON_HISTORY_COLUMNS = `${BASE_COLUMNS}, simulator_engaged`;
/** Fallback select for projects that have not run the simulator_engaged migration yet. */
export const LESSON_HISTORY_COLUMNS_LEGACY = BASE_COLUMNS;

export function rowToRehydratedAttempt(row: LessonHistoryRow): RehydratedAttempt {
  return {
    lessonId: row.lesson_id,
    dateISO: row.signed_off_at ?? `${row.lesson_date}T00:00:00.000Z`,
    subject: row.subject as Subject,
    topic: row.topic,
    quiz:
      row.quiz_correct != null && row.quiz_total != null ? { correct: row.quiz_correct, total: row.quiz_total } : null,
    flashcardsReviewed: row.flashcards_reviewed,
    durationMinutes: row.duration_minutes,
    videoWatchPercent: row.video_watch_pct ?? undefined,
    visualModelOpened: row.visual_model_opened ?? undefined,
    simulatorEngaged: row.simulator_engaged ?? undefined,
    onSchedule: row.is_on_schedule ?? undefined,
    signedOff: row.parent_signed_off,
    answers: row.answers ?? undefined,
    scratchpadDataUrl: row.scratchpad_png ?? undefined,
  };
}

/** 0–100 share of `true` among the known flags, or null when none are known. */
export function percentTrue(flags: Array<boolean | null | undefined>): number | null {
  const known = flags.filter((v): v is boolean => v != null);
  return known.length > 0 ? Math.round((known.filter(Boolean).length / known.length) * 100) : null;
}
