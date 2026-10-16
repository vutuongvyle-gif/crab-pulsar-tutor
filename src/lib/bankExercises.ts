import { DUAL_CURRICULUM_BANK, type ExerciseItem } from "@/data/curriculum_exercises";
import type { DayOfWeek } from "@/types/curriculum";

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
export function getBankExercisesForLesson(week: number, day: DayOfWeek): ExerciseItem[] {
  const dayIndex = DAY_TO_BANK_INDEX[day];
  if (dayIndex == null) return [];
  return (DUAL_CURRICULUM_BANK[`week-${week}-day-${dayIndex}`] ?? []).filter(
    (item) => item.worksheetData != null
  );
}
