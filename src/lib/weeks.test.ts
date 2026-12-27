import { describe, expect, it } from "vitest";
import { computeWeekStatus, resolveActiveStudentWeek } from "./weeks";
import type { Lesson } from "@/types/curriculum";

function fakeLessons(week: number, count: number): Lesson[] {
  return Array.from({ length: count }, (_, i) => ({ id: `w${week}-l${i + 1}`, week }) as Lesson);
}

describe("computeWeekStatus", () => {
  it("marks a past week with 0 completed lessons as not-started, never completed", () => {
    expect(computeWeekStatus(8, 10, { completedCount: 0, totalCount: 10 })).toBe("not-started");
  });

  it("marks a week with partial completion as in-progress", () => {
    expect(computeWeekStatus(8, 10, { completedCount: 3, totalCount: 10 })).toBe("in-progress");
    expect(computeWeekStatus(10, 10, { completedCount: 1, totalCount: 7 })).toBe("in-progress");
  });

  it("marks a week as completed only when all lessons are finished", () => {
    expect(computeWeekStatus(8, 10, { completedCount: 10, totalCount: 10 })).toBe("completed");
    expect(computeWeekStatus(10, 10, { completedCount: 7, totalCount: 7 })).toBe("completed");
  });

  it("marks the current week with 0 progress as current and future weeks as locked", () => {
    expect(computeWeekStatus(10, 10, { completedCount: 0, totalCount: 7 })).toBe("current");
    expect(computeWeekStatus(11, 10, { completedCount: 0, totalCount: 7 })).toBe("locked");
  });
});

describe("resolveActiveStudentWeek", () => {
  const weeks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const byWeek = new Map<number, Lesson[]>(weeks.map((w) => [w, fakeLessons(w, 2)]));
  const getLessons = (w: number) => byWeek.get(w) ?? [];

  it("defaults to currentWeek when no lessons have been completed yet", () => {
    expect(resolveActiveStudentWeek(weeks, getLessons, new Set(), 10)).toBe(10);
  });

  it("picks the newest in-progress week when one or more weeks are partially done", () => {
    const done = new Set(["w3-l1", "w8-l1"]);
    expect(resolveActiveStudentWeek(weeks, getLessons, done, 10)).toBe(8);
  });

  it("advances to the next incomplete week after the latest completed week", () => {
    const done = new Set(["w7-l1", "w7-l2"]);
    expect(resolveActiveStudentWeek(weeks, getLessons, done, 10)).toBe(8);
  });

  it("falls back to currentWeek when all weeks up to currentWeek are completed", () => {
    const done = new Set(weeks.flatMap((w) => [`w${w}-l1`, `w${w}-l2`]));
    expect(resolveActiveStudentWeek(weeks, getLessons, done, 10)).toBe(10);
  });
});
