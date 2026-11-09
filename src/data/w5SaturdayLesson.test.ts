import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LESSONS } from "./curriculum";
import { localizeLesson } from "@/lib/localizeLesson";
import type { Lesson } from "@/types/curriculum";

const ROOT = process.cwd();
const lesson: Lesson | undefined = LESSONS.find((l) => l.id === "w5-sat-precision-and-voice");

describe("Week 5 Saturday — Precision, Voice & Conciseness", () => {
  it("(a) is a valid English-only lesson with no visual model", () => {
    if (!lesson) throw new Error("lesson missing");
    expect(lesson).toMatchObject({ week: 5, day: "Saturday", subject: "english", title: "Precision, Voice & Conciseness" });
    expect(lesson.learningIntentions).toEqual([
      "Distinguish active voice from passive voice.",
      "Rewrite wordy, passive sentences into punchy, active ones.",
      "Correct subject-verb agreement errors with collective and compound subjects.",
    ]);
    expect(lesson.visualModel).toBeUndefined();
    expect(lesson.titleVi).toBeUndefined();
    // Localising a lesson with no visual model must not throw or invent one.
    expect(localizeLesson(lesson, "vi").visualModel).toBeUndefined();
    expect(lesson.conceptCheck.multipleChoice).toHaveLength(4);
    if (lesson.practice.kind !== "textbook") throw new Error("expected textbook practice");
    expect(lesson.practice.textbookName).toBeUndefined();
    expect(lesson.practice.items).toEqual([]);
  });

  it("(b) both PDFs exist, unmodified PDFs, at the referenced paths with honest size hints", () => {
    if (lesson?.practice.kind !== "textbook") throw new Error("expected textbook practice");
    const printables = lesson.practice.printables ?? [];
    expect(printables.map((p) => p.audience)).toEqual(["student", "teacher"]);
    for (const p of printables) {
      const file = path.join(ROOT, "public", p.href);
      expect(existsSync(file), p.href).toBe(true);
      expect(readFileSync(file).subarray(0, 5).toString(), p.href).toBe("%PDF-");
      expect(p.fileSizeKb, p.href).toBe(Math.ceil(statSync(file).size / 1024));
    }
  });

  it("shows verification notes on every video and never an unverified timestamp", () => {
    for (const m of lesson?.media ?? []) {
      expect(m.url, m.title).toMatch(/^https:\/\//);
      expect(m.verification?.length, m.title).toBeGreaterThan(0);
      if (m.timestampRange) expect(m.timestampRange).toMatch(/^\d{2}:\d{2} - \d{2}:\d{2}$/);
    }
    expect(lesson?.media?.filter((m) => m.platform.startsWith("Khan Academy")).every((m) => m.url?.includes("youtube.com"))).toBe(true);
  });
});

describe("(c) the old Start Right practice block is gone", () => {
  // Built at runtime so this file doesn't match its own search.
  const needles = ["Exercise " + "7A", "Page " + "54", "pageNumber: " + "54"];
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (/\.(ts|tsx|json)$/.test(name)) files.push(full);
    }
  };
  walk(path.join(ROOT, "src"));

  it("has no reference in data, components or tests", () => {
    const hits = files.flatMap((f) => {
      const text = readFileSync(f, "utf-8");
      return needles.filter((n) => text.includes(n)).map((n) => `${path.relative(ROOT, f)}: ${n}`);
    });
    expect(hits).toEqual([]);
  });
});
