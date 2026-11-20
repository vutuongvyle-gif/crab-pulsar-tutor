import type { Subject } from "./curriculum";

/** One recorded completion of a lesson's practice (persisted to localStorage). */
export interface LessonAttempt {
  lessonId: string;
  dateISO: string;
  subject: Subject;
  topic: string;
  moduleId?: string;
  quiz: { correct: number; total: number } | null;
  flashcardsReviewed: number;
  durationMinutes: number;
  /** Furthest point reached in either video language, as a 0-100 percentage. */
  videoWatchPercent?: number;
  /** Whether the lesson's interactive visual model was viewed this session. */
  visualModelOpened?: boolean;
  /** Whether the student engaged with the lesson's simulator (only set for lessons that require it). */
  simulatorEngaged?: boolean;
  /** True when the lesson's scheduled day matches the real-world weekday it was completed on. */
  onSchedule?: boolean;
  /** Set once a parent has confirmed this attempt via PIN (session or dashboard sign-off). */
  signedOff?: boolean;
  /** The student's submitted free-text practice answers, keyed by TextAnswerItem id — for the Weekly Archive review. */
  answers?: Record<string, string>;
  /** A PNG snapshot (data URL) of the Scratchpad canvas at Finish Session, if anything was drawn. */
  scratchpadDataUrl?: string;
}

/** One AI-generated weekly report card (see /api/weekly-summary), persisted alongside attempts. */
export interface WeeklyReportCard {
  week: number;
  /** The week's "Pulsar Badge" name. */
  pulsarBadge: string;
  /** Concise, professional English evaluation (parent-facing). */
  summaryEn: string;
  /** In-depth pedagogical Vietnamese evaluation (parent-facing, for the Vietnamese curriculum side). */
  summaryVi: string;
  /** 0-100 — derived from the week's quiz accuracy; 0 when no quizzes were taken. */
  masteryScore: number;
  generatedAtISO: string;
}

export interface WeakTopic {
  topic: string;
  subject: Subject;
  accuracyPercent: number;
  dateISO: string;
}

export interface Badge {
  id: string;
  label: string;
  description: string;
}
