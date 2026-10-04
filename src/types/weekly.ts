import type { ChatAuditSession } from "./parent";

export interface WeeklySummaryDayInput {
  day: string;
  topic: string;
  subject: string;
  quiz: { correct: number; total: number } | null;
  flashcardsReviewed: number;
  durationMinutes: number;
}

export interface WeeklySummaryRequestBody {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  week: number;
  weekTitle: string;
  weekTheme: string;
  weekStartISO: string;
  completedCount: number;
  totalCount: number;
  totalXP: number;
  days: WeeklySummaryDayInput[];
}

export interface WeeklySummaryResponseBody {
  success: boolean;
  error?: string;
  /** The week's "Pulsar Badge" name. */
  pulsarBadge?: string;
  /** Concise, professional English evaluation (parent-facing). */
  summaryEn?: string;
  /** 1 short English sentence naming one focus area for next week. */
  focusArea?: string;
  /** In-depth pedagogical Vietnamese evaluation (parent-facing, for the Vietnamese curriculum side). */
  summaryVi?: string;
  /** 1-2 sentences in Vietnamese naming the focus area for next week. */
  focusAreaVi?: string;
  /** 0-100 — derived from the week's quiz accuracy; 0 when no quizzes were taken. */
  masteryScore?: number;
  /** Best-effort — false just means Supabase isn't configured or the mirror write failed. */
  cloudSynced?: boolean;
}

export interface LessonChatHistoryResponseBody {
  success: boolean;
  error?: string;
  supabaseConfigured: boolean;
  sessions: ChatAuditSession[];
}
