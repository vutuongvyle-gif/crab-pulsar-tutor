import { describe, expect, it } from "vitest";
import { LESSONS, getLessonsForWeek } from "./curriculum";
import { getBankExercisesForLesson } from "@/lib/bankExercises";

const weeks = [...new Set(LESSONS.map((l) => l.week))];

describe("curriculum data integrity (Weeks 1–14)", () => {
  it("has 119 lessons, and Weeks 10–14 each have 7", () => {
    expect(LESSONS).toHaveLength(119);
    for (const w of [10, 11, 12, 13, 14]) {
      expect(getLessonsForWeek(w), `week ${w}`).toHaveLength(7);
    }
    expect(Math.max(...weeks)).toBe(14);
  });

  it("has unique lesson ids", () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has at most one lesson per week/day/session", () => {
    const keys = LESSONS.map((l) => `${l.week}-${l.day}-${l.session ?? 1}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("keeps each week in Monday–Sunday order", () => {
    const order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    for (const w of weeks) {
      const idx = getLessonsForWeek(w).map((l) => order.indexOf(l.day));
      expect(idx).toEqual([...idx].sort((a, b) => a - b));
    }
  });

  it("has 3–5 concept checks on every Modules 5–7 lesson", () => {
    for (const l of LESSONS.filter((x) => x.simulator)) {
      const n = l.conceptCheck.multipleChoice.length + (l.conceptCheck.openChecks?.length ?? 0);
      expect(n, l.id).toBeGreaterThanOrEqual(3);
      expect(n, l.id).toBeLessThanOrEqual(5);
    }
  });

  it("has valid multiple-choice answers everywhere", () => {
    for (const l of LESSONS) {
      const items = [
        ...l.conceptCheck.multipleChoice,
        ...(l.practice.kind === "textbook" ? l.practice.items.filter((i) => i.options) : []),
      ];
      for (const item of items) {
        const correct = item.correctIndex;
        expect(correct, `${l.id}/${item.id}`).toBeDefined();
        expect(Number.isInteger(correct) && correct! >= 0 && correct! < item.options!.length, `${l.id}/${item.id}`).toBe(true);
      }
    }
  });

  it("gives every Modules 5–7 lesson 10 practice items with 4 options", () => {
    for (const l of LESSONS.filter((x) => x.simulator)) {
      if (l.practice.kind !== "textbook") throw new Error(l.id);
      expect(l.practice.items, l.id).toHaveLength(10);
      for (const i of l.practice.items) expect(i.options, `${l.id}/${i.id}`).toHaveLength(4);
    }
  });

  it("only uses https:// for every non-null media, video and simulator URL", () => {
    for (const l of LESSONS) {
      const urls = [
        l.video.videoUrlEn,
        l.video.videoUrlVi,
        ...(l.media ?? []).map((m) => m.url),
        l.simulator?.url,
        l.simulator?.urlVi,
      ].filter((u): u is string => Boolean(u));
      // Older lessons store bare YouTube ids in `video`; only full URLs are checked there.
      for (const u of urls) if (u.includes("/") || u.includes(".")) expect(u, l.id).toMatch(/^https:\/\//);
    }
  });

  it("gives every online practice link an https URL, a task and a time estimate", () => {
    for (const l of LESSONS) {
      if (l.practice.kind !== "textbook") continue;
      for (const link of l.practice.onlineLinks ?? []) {
        expect(link.url, l.id).toMatch(/^https:\/\//);
        expect(link.task.length, `${l.id}/${link.name}`).toBeGreaterThan(0);
        expect(link.minutes, `${l.id}/${link.name}`).toBeGreaterThan(0);
      }
    }
  });

  it("does not look up a bank for second sessions", () => {
    for (const l of LESSONS.filter((x) => x.session === 2)) {
      expect(getBankExercisesForLesson(l.week, l.day, l.session)).toEqual([]);
    }
  });
});
