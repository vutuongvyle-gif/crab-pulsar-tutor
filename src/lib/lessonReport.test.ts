import { describe, expect, it } from "vitest";
import { formatParentReport, overallVerdict, summariseReport, type LessonReport } from "./lessonReport";

const base: LessonReport = {
  weekLabel: "Week 4 · Term 4",
  day: "Friday",
  durationMinutes: 28,
  videoPercent: 92,
  flashcards: { reviewed: 3, total: 3 },
  quiz: {
    correct: 2,
    answered: 4,
    total: 4,
    items: [
      { n: 1, prompt: "q1", status: "correct" },
      { n: 2, prompt: "q2", status: "correct" },
      { n: 3, prompt: "q3", status: "incorrect" },
      { n: 4, prompt: "q4", status: "incorrect" },
    ],
  },
  resources: null,
  practice: { done: 0, correct: 0, gradable: 0, total: 3, items: [{ n: 1, prompt: "p1", status: "skipped" }] },
};

describe("lessonReport", () => {
  it("averages applicable steps and lists what is missing", () => {
    const s = summariseReport(base);
    // video 0.92, flashcards 1, quiz 1, practice 0 → 73%
    expect(s.overallPercent).toBe(73);
    expect(s.missing).toEqual(["video watched 92%", "practice answered 0/3"]);
  });

  it("is 100% with nothing missing when every step is done", () => {
    const s = summariseReport({ ...base, videoPercent: 100, practice: { done: 3, correct: 0, gradable: 0, total: 3, items: [] } });
    expect(s).toEqual({ overallPercent: 100, missing: [] });
    expect(overallVerdict("Steve", s)).toContain("100%");
  });

  it("skips steps that do not apply (no video, no practice)", () => {
    const s = summariseReport({ ...base, videoPercent: null, practice: null });
    expect(s.overallPercent).toBe(100);
  });

  it("uses the 'lax' wording under 50% and formats the one-line summary", () => {
    const r: LessonReport = { ...base, videoPercent: 10, flashcards: { reviewed: 0, total: 3 }, quiz: null };
    expect(overallVerdict("Steve", summariseReport(r))).toMatch(/still being lax, having completed only \d+%/);
    const lines = formatParentReport("Steve", "Topic", base);
    expect(lines.join("\n")).toContain("Finished in 28 min | Video: 92% | Flashcards: Yes (3/3) | Quiz: 2/4 | Practice: 0/3");
  });
});
