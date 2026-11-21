import type { Subject } from "./curriculum";
import type { ProgressSnapshot } from "./session";
import type { LessonReport } from "@/lib/lessonReport";

/**
 * Sent by LessonSession on "Finish Session" — mirrors a lesson's completion to Supabase's
 * `lesson_history` immediately, before any parent sign-off, so the Done status survives a
 * different device/browser logging in (not just this device's localStorage). See
 * src/lib/supabaseSync.ts for the parent_signed_off: false semantics this writes under.
 */
export interface CompleteLessonRequestBody {
  studentId: string;
  /** For the Telegram message only. */
  studentName?: string;
  lessonId: string;
  dateISO: string;
  subject: Subject;
  topic: string;
  quiz: { correct: number; total: number } | null;
  flashcardsReviewed: number;
  durationMinutes: number;
  videoWatchPercent?: number;
  visualModelOpened?: boolean;
  simulatorEngaged?: boolean;
  onSchedule?: boolean;
  answers?: Record<string, string>;
  scratchpadDataUrl?: string;
  /** Full step-by-step breakdown for the parent Telegram message (see src/lib/lessonReport.ts). */
  report?: LessonReport;
  /** XP / streak / badges at completion — recorded alongside the row now that no parent sign-off follows. */
  progress?: ProgressSnapshot;
}

export interface CompleteLessonResponseBody {
  success: boolean;
  error?: string;
  /** Best-effort — false just means Supabase isn't configured or the mirror write failed. */
  cloudSynced?: boolean;
  /** Whether the "student finished" Telegram message was delivered to the parents. */
  parentNotified?: boolean;
}

/** One `lesson_history` row, shaped for the client's LessonAttempt (see src/types/progress.ts). */
export interface RehydratedAttempt {
  lessonId: string;
  dateISO: string;
  subject: Subject;
  topic: string;
  quiz: { correct: number; total: number } | null;
  flashcardsReviewed: number;
  durationMinutes: number;
  videoWatchPercent?: number;
  visualModelOpened?: boolean;
  simulatorEngaged?: boolean;
  onSchedule?: boolean;
  signedOff?: boolean;
  answers?: Record<string, string>;
  scratchpadDataUrl?: string;
}

export interface RehydrateProgressResponseBody {
  success: boolean;
  error?: string;
  attempts: RehydratedAttempt[];
}
