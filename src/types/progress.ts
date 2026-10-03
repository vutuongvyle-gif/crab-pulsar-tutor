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
