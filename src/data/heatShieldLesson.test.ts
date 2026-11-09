import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { sourceLessonErrors, sourcePairErrors, validateSourceLesson } from "@/lib/sourceLesson";
import { localizeLesson } from "@/lib/localizeLesson";
import { HEAT_SHIELD_LESSON } from "./heatShieldLesson";
import { LESSONS } from "./curriculum";
import type { SourceLesson } from "@/types/sourceLesson";

const ROOT = process.cwd();
const read = (lang: "en" | "vi"): unknown =>
  JSON.parse(readFileSync(path.join(ROOT, `src/data/lessons/week5_friday2_heat_shields.${lang}.json`), "utf-8"));
const en = validateSourceLesson(read("en"), "en");
const vi = validateSourceLesson(read("vi"), "vi");

const imagesOf = (l: SourceLesson) => [
  ...l.visual_model.images,
  ...l.concept_checks.map((c) => c.image),
  ...l.practice_questions.map((q) => q.image),
];

describe("Week 5 Friday Lesson 2 — heat shield JSON", () => {
  it("(a) both files are strict JSON that validate against the source lesson types", () => {
    expect(sourceLessonErrors(read("en"))).toEqual([]);
    expect(sourceLessonErrors(read("vi"))).toEqual([]);
    expect(en.language).toBe("en");
    expect(vi.language).toBe("vi");
  });

  it("(b) EN and VI have the same ids, counts (3 + 10) and correct option per question", () => {
    expect(en.concept_checks).toHaveLength(3);
    expect(en.practice_questions).toHaveLength(10);
    expect(vi.concept_checks.map((c) => c.id)).toEqual(en.concept_checks.map((c) => c.id));
    expect(vi.practice_questions.map((q) => q.id)).toEqual(en.practice_questions.map((q) => q.id));
    expect(sourcePairErrors(en, vi)).toEqual([]);
  });

  it("(c) every referenced image exists on disk, in the matching language folder", () => {
    for (const [lang, lesson] of [["en", en], ["vi", vi]] as const) {
      const files = imagesOf(lesson).map((img) => img.file);
      expect(files).toHaveLength(4 + 3 + 10);
      for (const file of files) {
        expect(file, file).toMatch(new RegExp(`^/images/week5-friday2/${lang}/[a-z_]+\\.svg$`));
        expect(existsSync(path.join(ROOT, "public", file)), file).toBe(true);
      }
      for (const img of imagesOf(lesson)) expect(img.alt.trim().length, img.file).toBeGreaterThan(0);
    }
  });

  it("(d) every correct_answer exactly matches one of its options", () => {
    for (const lesson of [en, vi]) {
      for (const q of [...lesson.concept_checks, ...lesson.practice_questions]) {
        if (!("options" in q)) continue;
        expect(q.options.filter((o) => o === q.correct_answer), `${lesson.language}/${q.id}`).toHaveLength(1);
      }
      for (const q of lesson.practice_questions) expect(q.options, q.id).toHaveLength(4);
    }
  });

  it("rejects a file whose correct answer is not one of the options", () => {
    const broken = structuredClone(read("en")) as SourceLesson;
    broken.practice_questions[0].correct_answer = "Z) not an option";
    expect(sourceLessonErrors(broken).join()).toContain("practice_questions[0].correct_answer");
  });
});

describe("Week 5 Friday Lesson 2 — app lesson", () => {
  it("fills the Week 5 Friday session-2 slot exactly once", () => {
    const slot = LESSONS.filter((l) => l.week === 5 && l.day === "Friday" && l.session === 2);
    expect(slot.map((l) => l.id)).toEqual([HEAT_SHIELD_LESSON.id]);
  });

  it("maps checks and practice without shuffling and keeps PQ_06's line breaks", () => {
    const { conceptCheck, practice } = HEAT_SHIELD_LESSON;
    expect(conceptCheck.multipleChoice.map((q) => q.id)).toEqual(["CC_1", "CC_2"]);
    expect(conceptCheck.openChecks?.map((q) => q.id)).toEqual(["CC_3"]);
    if (practice.kind !== "textbook") throw new Error("expected textbook practice");
    expect(practice.items.map((i) => i.correctIndex)).toEqual(
      en.practice_questions.map((q) => q.options.indexOf(q.correct_answer))
    );
    expect(practice.items[5].prompt.split("\n")).toHaveLength(5);
    expect(practice.showScore).toBe(true);
  });

  it("swaps every text and image to Vietnamese, keeping the same ids", () => {
    const viLesson = localizeLesson(HEAT_SHIELD_LESSON, "vi");
    expect(viLesson.title).toBe(vi.topic_name);
    expect(viLesson.visualModel?.images?.every((img) => img.src.includes("/vi/"))).toBe(true);
    expect(viLesson.conceptCheck.multipleChoice[0].image?.alt).toBe(vi.concept_checks[0].image.alt);
    expect(viLesson.conceptCheck.openChecks?.[0].answer).toBe(vi.concept_checks[2].correct_answer);
    expect(viLesson.visualModel?.glossary[0].note).toBe(vi.visual_model.bilingual_glossary[0].definition);
    if (viLesson.practice.kind !== "textbook") throw new Error("expected textbook practice");
    expect(viLesson.practice.items.map((i) => i.id)).toEqual(en.practice_questions.map((q) => q.id));
    expect(viLesson.practice.items[0].options).toEqual(vi.practice_questions[0].options);
  });

  it("never invents timestamps: null in the JSON stays hidden", () => {
    const esa = HEAT_SHIELD_LESSON.media?.find((m) => m.platform.startsWith("ESA"));
    expect(esa?.timestampRange).toBeUndefined();
  });
});
