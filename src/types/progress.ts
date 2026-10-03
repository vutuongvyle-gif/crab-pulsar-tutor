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
  /** True when the lesson's scheduled day matches the real-world weekday it was completed on. */
  onSchedule?: boolean;
  /** Set once a parent has confirmed this attempt via PIN (session or dashboard sign-off). */
  signedOff?: boolean;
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
