export interface VerifyPinRequestBody {
  pin: string;
}

export interface VerifyPinResponseBody {
  success: boolean;
  error?: string;
}

export interface DayActivity {
  dateISO: string;
  durationMinutes: number;
  completions: number;
  quizCorrect: number;
  quizTotal: number;
}

export interface ChatAuditTurn {
  role: "user" | "model";
  content: string;
  createdAt: string;
}

export interface ChatAuditSession {
  sessionId: string;
  lessonId: string | null;
  turns: ChatAuditTurn[];
}

export interface AnalyticsKpis {
  lastActiveISO: string | null;
  onSchedule: boolean | null;
  avgVideoWatchPercent: number | null;
  visualEngagementPercent: number | null;
  /** Share of simulator-gated lessons where the student engaged the simulator; null if none. */
  simulatorEngagementPercent: number | null;
  latestQuizAccuracyPercent: number | null;
}

export interface ParentAnalyticsRequestBody {
  pin: string;
  studentId: string;
  studentName: string;
}

export interface ParentAnalyticsResponseBody {
  success: boolean;
  error?: string;
  /** False when NEXT_PUBLIC_SUPABASE_URL/ANON_KEY aren't configured — cloud-only data is unavailable. */
  supabaseConfigured: boolean;
  kpis?: AnalyticsKpis;
  last7Days?: DayActivity[];
  chatSessions?: ChatAuditSession[];
  roadblockSummary?: string;
}

/** Manual parent/teacher override for one lesson's Done status (see Admin & Reset's lesson
 *  checklist and /api/parent/lesson-override) — "complete" writes a signed-off lesson_history row
 *  with no quiz/duration data (there was no real session), "undo" deletes it. */
export interface LessonOverrideRequestBody {
  pin: string;
  studentId: string;
  lessonId: string;
  subject: string;
  topic: string;
  action: "complete" | "undo";
}

export interface LessonOverrideResponseBody {
  success: boolean;
  error?: string;
}

export interface TestTelegramRequestBody {
  pin: string;
}

export interface TestTelegramResponseBody {
  success: boolean;
  error?: string;
}
