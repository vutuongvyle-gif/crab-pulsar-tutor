export interface SessionSummary {
  dateISO: string;
  durationMinutes: number;
  subject: string;
  topic: string;
  quiz: { correct: number; total: number } | null;
  flashcardsReviewed: number;
  videoWatchPercent?: number;
  visualModelOpened?: boolean;
  simulatorEngaged?: boolean;
  onSchedule?: boolean;
  answers?: Record<string, string>;
  scratchpadDataUrl?: string;
}

export interface ProgressSnapshot {
  xp: number;
  streak: number;
  badges: string[];
  weakTopics: string[];
  performanceNotes: string[];
}

export interface NotifyRequestBody {
  pin: string;
  studentId: string;
  summary: SessionSummary;
  lessonId?: string;
  progress?: ProgressSnapshot;
}

export interface NotifyResponseBody {
  success: boolean;
  error?: string;
  /** Best-effort — false just means Supabase isn't configured or the mirror write failed. */
  cloudSynced?: boolean;
}
