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
  badge?: string;
  strengths?: string;
  focusArea?: string;
  /** Best-effort — false just means Supabase isn't configured or the mirror write failed. */
  cloudSynced?: boolean;
}

export interface LessonChatHistoryResponseBody {
  success: boolean;
  error?: string;
  supabaseConfigured: boolean;
  sessions: ChatAuditSession[];
}
