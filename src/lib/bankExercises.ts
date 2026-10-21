import { DUAL_CURRICULUM_BANK, type ExerciseItem } from "@/data/curriculum_exercises";
import type { DayOfWeek } from "@/types/curriculum";
import { isAutoGradable } from "@/lib/gradedAnswer";

/** Monday-Friday → the 1-5 day index DUAL_CURRICULUM_BANK's `week-N-day-M` keys use. Weekend
 *  lessons have no bank entry, which resolves to `undefined` here and an empty exercise list in
 *  getBankExercisesForLesson below. Shared by LessonSession (student view) and CurriculumExplorer
 *  (parent view) so both stay in sync about which exercises belong to a given lesson. */
export const DAY_TO_BANK_INDEX: Partial<Record<DayOfWeek, number>> = {
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
};

/** This lesson's digitized bank exercises (see src/data/curriculum_exercises.ts) — these carry
 *  real hints/answerKey, unlike a lesson's own hand-authored practice items. */
export function getBankExercisesForLesson(week: number, day: DayOfWeek, session: 1 | 2 = 1): ExerciseItem[] {
  // A day's second session (Modules 5–7) is a different lesson and has no bank of its own.
  if (session === 2) return [];
  const dayIndex = DAY_TO_BANK_INDEX[day];
  if (dayIndex == null) return [];
  return (DUAL_CURRICULUM_BANK[`week-${week}-day-${dayIndex}`] ?? []).filter(
    (item) => item.worksheetData != null
  );
}

/** The interactive practice stage tops up a lesson's own authored items with auto-gradable bank
 *  exercises until it reaches this many questions (see splitBankExercises below). Shared so the
 *  parent dashboard's lesson preview shows the same split the student actually works through. */
export const MIN_PRACTICE_QUESTIONS = 10;

/** Splits a lesson's bank exercises into the ones that get pulled into the interactive, graded
 *  Practice stage (enough auto-gradable ones to reach MIN_PRACTICE_QUESTIONS total, combined with
 *  `existingPracticeCount`) and the rest, which stay in the print-only "More practice" sheet. */
export function splitBankExercises(
  bankExercises: ExerciseItem[],
  existingPracticeCount: number
): { practiceBankExercises: ExerciseItem[]; printBankExercises: ExerciseItem[] } {
  const neededForMinimum = Math.max(0, MIN_PRACTICE_QUESTIONS - existingPracticeCount);
  const gradableBankExercises = bankExercises.filter((item) => isAutoGradable(item.worksheetData!.answerKey));
  const practiceBankExercises = gradableBankExercises.slice(0, neededForMinimum);
  const printBankExercises = bankExercises.filter((item) => !practiceBankExercises.includes(item));
  return { practiceBankExercises, printBankExercises };
}
