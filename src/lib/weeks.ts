import type { DayOfWeek, Lesson } from "@/types/curriculum";
import type { LessonAttempt } from "@/types/progress";
import { computeXP } from "@/lib/progress";

export const DAY_ORDER: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function dayIndex(day: DayOfWeek): number {
  return DAY_ORDER.indexOf(day);
}

/**
 * Stable per-day key for a lesson: "friday" for a normal lesson, "friday-s2" for a day's second
 * session. Used by the parent portal's day selection so both sessions stay individually reachable.
 */
export function lessonDayKey(lesson: Lesson): string {
  const day = lesson.day.toLowerCase();
  return (lesson.session ?? 1) === 2 ? `${day}-s2` : day;
}

/** Today's DayOfWeek name, e.g. "Monday" — used to line up "today" against a lesson's `day`. */
export function todayDayName(today = new Date()): DayOfWeek {
  return DAY_ORDER[(today.getDay() + 6) % 7];
}

export interface WeekDateRange {
  startISO: string;
  endISO: string;
}

/** The [Monday, Sunday] calendar date range spanned by a week's 7 lessons. */
export function getWeekDateRange(weekLessons: Lesson[]): WeekDateRange {
  const dates = weekLessons.map((l) => l.date).sort();
  return { startISO: dates[0], endISO: dates[dates.length - 1] };
}

function isDateWithinRange(dateISO: string, range: WeekDateRange): boolean {
  const day = dateISO.slice(0, 10);
  return day >= range.startISO && day <= range.endISO;
}

/**
 * Which week counts as "current": the earliest seeded week whose date range hasn't fully elapsed
 * yet, falling back to the latest seeded week once every week's range is in the past (so the
 * dashboard always has something to show instead of going blank once a term's seeded content runs
 * out), and to the earliest week if `today` is before every week's range (e.g. the day before
 * term starts).
 */
export function resolveCurrentWeek(weekRanges: { week: number; range: WeekDateRange }[], today = new Date()): number {
  if (weekRanges.length === 0) return 1;
  const todayISO = today.toISOString().slice(0, 10);
  const sorted = [...weekRanges].sort((a, b) => a.week - b.week);
  const notYetOver = sorted.find((w) => todayISO <= w.range.endISO);
  return (notYetOver ?? sorted[sorted.length - 1]).week;
}

export type WeekStatus = "completed" | "in-progress" | "not-started" | "current" | "locked";

export function computeWeekStatus(
  week: number,
  currentWeek: number,
  progress?: { completedCount: number; totalCount: number }
): WeekStatus {
  if (progress) {
    if (progress.totalCount > 0 && progress.completedCount >= progress.totalCount) return "completed";
    if (progress.completedCount > 0) return "in-progress";
  }
  if (week === currentWeek) return "current";
  if (week < currentWeek) return "not-started";
  return "locked";
}

/**
 * Picks the newest week a student needs to complete or currently has in progress:
 * 1. If any week up to `currentWeek` is in progress (some lessons done, not all), return the newest one.
 * 2. Else if the student has fully completed at least one week, return the next incomplete week after
 *    their latest completed week (up to `currentWeek`).
 * 3. Else (no lessons completed yet, or everything up to `currentWeek` is complete), return `currentWeek`.
 */
export function resolveActiveStudentWeek(
  weeks: number[],
  getLessons: (week: number) => Lesson[],
  completedLessonIds: Set<string>,
  currentWeek: number
): number {
  const eligible = [...weeks].filter((w) => w <= currentWeek).sort((a, b) => a - b);
  if (eligible.length === 0) return currentWeek;

  const stats = eligible.map((week) => {
    const lessons = getLessons(week);
    const total = lessons.length;
    const done = lessons.filter((l) => completedLessonIds.has(l.id)).length;
    return { week, done, total };
  });

  // 1. Newest week currently in progress.
  const inProgress = [...stats].reverse().find((s) => s.total > 0 && s.done > 0 && s.done < s.total);
  if (inProgress) return inProgress.week;

  // 2. Student finished one or more weeks -> advance to the next incomplete week after their latest completed week.
  const latestCompleted = [...stats].reverse().find((s) => s.total > 0 && s.done >= s.total);
  if (latestCompleted) {
    const nextIncomplete = stats.find((s) => s.week > latestCompleted.week && s.total > 0 && s.done < s.total);
    if (nextIncomplete) return nextIncomplete.week;
  }

  // 3. No lessons completed anywhere (or all weeks up to currentWeek are done) -> show newest active week.
  return currentWeek;
}

export type DayStatus = "completed" | "today" | "catch-up" | "upcoming" | "not-completed" | "early-access";

/**
 * A day's card status. Within the current week: completed / today / catch-up (past, not done
 * yet — still clickable) / upcoming (future, locked) / early-access (future, but a parent has
 * enabled the Lesson Lock Override — see Admin Controls). Within a past week, anything not
 * completed is permanently "not-completed" (the week is over — no catch-up, nothing to unlock).
 */
export function computeDayStatus(params: {
  lesson: Lesson;
  completed: boolean;
  isCurrentWeek: boolean;
  lockOverride?: boolean;
  today?: Date;
}): DayStatus {
  const { lesson, completed, isCurrentWeek, lockOverride } = params;
  if (completed) return "completed";
  if (!isCurrentWeek) return "not-completed";

  const today = params.today ?? new Date();
  const todayIdx = dayIndex(todayDayName(today));
  const lessonIdx = dayIndex(lesson.day);

  if (lessonIdx === todayIdx) return "today";
  if (lessonIdx < todayIdx) return "catch-up";
  if (lockOverride) return "early-access";
  return "upcoming";
}

/** XP earned from attempts whose date falls inside this week's calendar range. */
export function computeWeeklyXP(attempts: LessonAttempt[], range: WeekDateRange): number {
  return computeXP(attempts.filter((a) => isDateWithinRange(a.dateISO, range)));
}

export function attemptsInRange(attempts: LessonAttempt[], range: WeekDateRange): LessonAttempt[] {
  return attempts.filter((a) => isDateWithinRange(a.dateISO, range));
}
