import { describe, expect, it } from "vitest";
import {
  formatGradeLevel,
  getCurriculumForYear,
  parseYearLevel,
  stripTeacherSecrets,
} from "./curriculumService";
import { getLessonById } from "@/data/curriculum";

describe("parseYearLevel & formatGradeLevel", () => {
  it("parses NZ year labels and Vietnam Lớp labels accurately", () => {
    expect(parseYearLevel("Year 4")).toBe(4);
    expect(parseYearLevel("Year 5")).toBe(5);
    expect(parseYearLevel("Year 6")).toBe(6);
    expect(parseYearLevel("Year 7")).toBe(7);
    expect(parseYearLevel("Lớp 3")).toBe(4);
    expect(parseYearLevel("Lớp 5")).toBe(6);
    expect(parseYearLevel("Lớp 6")).toBe(7);
    expect(parseYearLevel(5)).toBe(5);
    expect(parseYearLevel(undefined)).toBe(7);
    expect(formatGradeLevel(4)).toBe("Year 4");
  });
});

describe("stripTeacherSecrets", () => {
  it("removes teacherNote, virtualLab expected, worksheet answers, and teacherResources", () => {
    const sample = getLessonById("w8-wed-area-parallelogram-rhombus");
    expect(sample).toBeDefined();
    const cleaned = stripTeacherSecrets(sample!);

    expect(cleaned.teacherResources).toBeUndefined();
    for (const mc of cleaned.conceptCheck.multipleChoice) {
      expect(mc.teacherNote).toBeUndefined();
    }
    for (const oc of cleaned.conceptCheck.openChecks ?? []) {
      expect(oc.teacherNote).toBeUndefined();
    }
    for (const m of cleaned.virtualLab?.missions ?? []) {
      expect(m.expected).toBe("");
    }
    if (cleaned.practice.kind === "textbook" && cleaned.practice.printableWorksheet) {
      for (const p of cleaned.practice.printableWorksheet.problems) {
        expect(p.answer).toBeUndefined();
        expect(p.answerVi).toBeUndefined();
      }
    }
  });
});

describe("getCurriculumForYear (offline / no Supabase service key)", () => {
  it("falls back to local Year 7 data and strips teacher secrets for students", async () => {
    const res = await getCurriculumForYear(7, { role: "student" });
    expect(res.source).toBe("local-fallback");
    expect(res.lessons.length).toBeGreaterThan(0);
    expect(res.lessons.every((l) => l.teacherResources === undefined)).toBe(true);
  });

  it("never leaks Year 7 lessons to Years 4, 5, or 6 when not published", async () => {
    for (const y of [4, 5, 6] as const) {
      const res = await getCurriculumForYear(y, { role: "student" });
      expect(res.source).toBe("empty");
      expect(res.lessons).toEqual([]);
      expect(res.weeks).toEqual([]);
    }
  });
});
