/** In-progress lesson state, saved to localStorage so a dropped connection / closed tab / refresh
 *  resumes exactly where the student left off. Keyed per student + lesson and cleared the moment
 *  the lesson is finished (the completed attempt lives in progressStore from then on). */

export type DraftStage = "intro" | "concept-check" | "break" | "practice";

export interface LessonDraft {
  stage: DraftStage;
  /** Option index the student picked, per multiple-choice item id (concept check + practice). */
  mcSelected: Record<string, number>;
  mcCorrect: Record<string, boolean>;
  reviewedCards: string[];
  flashcardIndex: number;
  /** Text / MCQ answers keyed by practice item id (same shape as LessonSession's `answers`). */
  answers: Record<string, string>;
  /** Extra-practice bank exercises: typed value + last check result. */
  graded: Record<string, { value: string; result: "correct" | "incorrect" | null }>;
  /** URLs of "Go further" resources the student has ticked off (lessons with requireResources). */
  resourcesDone?: string[];
  videoWatched: boolean;
  /** The student engaged with the lesson's simulator (see src/lib/unlockGate.ts). */
  simulatorEngaged?: boolean;
  videoPercent: number;
  /** Furthest second reached per language, and whether each language counted as "watched". */
  videoMax: { en: number; vi: number };
  videoWatchedByLang: { en: boolean; vi: boolean };
  elapsedMs: number;
  savedAt: number;
}

const PREFIX = "steve-tutor:lesson-draft:v1";
const keyFor = (studentId: string, lessonId: string) => `${PREFIX}:${studentId}:${lessonId}`;

export function loadLessonDraft(studentId: string, lessonId: string): LessonDraft | null {
  try {
    const raw = window.localStorage.getItem(keyFor(studentId, lessonId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LessonDraft;
    return parsed && typeof parsed === "object" && parsed.stage ? parsed : null;
  } catch {
    return null;
  }
}

export function saveLessonDraft(studentId: string, lessonId: string, draft: LessonDraft): void {
  try {
    window.localStorage.setItem(keyFor(studentId, lessonId), JSON.stringify(draft));
  } catch {
    // Storage full / unavailable (private mode) — resuming is a nicety, never block the lesson.
  }
}

export function clearLessonDraft(studentId: string, lessonId: string): void {
  try {
    window.localStorage.removeItem(keyFor(studentId, lessonId));
  } catch {
    // ignore
  }
}
