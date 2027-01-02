import { describe, expect, it } from "vitest";
import { LESSONS } from "./curriculum";
import { getBankExercisesForLesson, splitBankExercises } from "@/lib/bankExercises";
import { extractYouTubeId } from "@/lib/youtube";

/**
 * Lessons brought up to the standard in CLAUDE.md / AGENTS.md (video check in both languages, simulator with
 * the unlock gate, video-based concept check, 10+ choice practice questions, one-page A4 Vietnam
 * paper for maths). Add a lesson id here when you finish migrating it. Older lessons are not held
 * to these rules until they are migrated.
 */
const MIGRATED = ["w2-wed-powers-of-ten", "w6-mon-verb-tense-consistency", "w6-tue-compare-contrast", "w6-sat-show-dont-tell", "w6-fri-nested-loops", "w6-sat-s2-closed-loop-lab", "w6-wed-regular-hexagon", "w6-thu-shape-properties", "w6-sun-review", "w7-mon-pronoun-agreement", "w7-tue-strong-conclusions", "w7-wed-parallelogram", "w7-thu-quadrilateral-compare", "w7-fri-string-methods", "w7-fri-s2-space-weather-intro", "w7-sat-dialogue-punctuation", "w7-sat-s2-space-weather-lab", "w7-sun-review", "w7-sun-s2-grid-satellite-protection", "w8-mon-parallel-structure", "w8-tue-introductions-hooks", "w8-wed-area-parallelogram-rhombus", "w8-thu-area-trapezoid", "w8-fri-debugging", "w8-fri-s2-magnetosphere", "w8-sat-cohesion-and-transitions", "w8-sat-s2-magnet-lab", "w8-sun-review", "w8-sun-s2-aurora-forecast", "w9-mon-capitalisation-review", "w9-tue-argument-essay-structure", "w9-wed-real-world", "w9-thu-nz-practice", "w9-fri-mini-project", "w9-fri-s2-atmosphere-layers", "w9-sat-portfolio-polishing", "w9-sat-s2-greenhouse-lab", "w9-sun-review", "w9-sun-s2-earth-observation", "w10-mon-renewables-intro", "w10-tue-energy-systems-lab", "w10-wed-microgrid-design", "w10-thu-space-solar-arrays", "w10-fri-rtg-deep-space", "w10-sat-power-budget-storm", "w10-sun-capstone-mission", "w11-mon-clauses-conjunctions", "w11-tue-inference-evidence", "w11-wed-integers-number-line", "w11-thu-adding-subtracting-integers", "w11-fri-states-of-matter", "w11-sat-persuasive-techniques", "w11-sun-integers-review", "w12-mon-narrative-structure", "w12-tue-character-voice-dialogue", "w12-wed-multiplying-integers", "w12-thu-dividing-integers", "w12-fri-mixtures-separation", "w12-sat-narrative-editing", "w12-sun-integer-operations-review", "w13-mon-figurative-language", "w13-tue-summarizing-nonfiction", "w13-wed-extending-fractions", "w13-thu-equivalent-fractions", "w13-fri-cells-life", "w13-sat-information-reports", "w13-sun-comparing-fractions", "w14-mon-prefixes-suffixes-roots", "w14-tue-speech-structure", "w14-wed-adding-subtracting-fractions", "w14-thu-multiplying-dividing-fractions", "w14-fri-classification-ecosystems", "w14-sat-term2-editing-workshop", "w14-sun-fraction-word-problems"];

const lessons = LESSONS.filter((l) => MIGRATED.includes(l.id));

describe("lessons migrated to the curriculum-rules standard", () => {
  it("finds every migrated lesson", () => {
    expect(lessons.map((l) => l.id).sort()).toEqual([...MIGRATED].sort());
  });

  it("has a playable video in English, and in Vietnamese unless it is an English/literacy lesson", () => {
    for (const l of lessons) {
      expect(extractYouTubeId(l.video.videoUrlEn), `${l.id} EN video`).toBeTruthy();
      if (l.subject === "english") {
        expect(l.video.videoUrlVi, `${l.id} must not have a Vietnamese video`).toBeFalsy();
      } else {
        expect(extractYouTubeId(l.video.videoUrlVi), `${l.id} VI video`).toBeTruthy();
      }
    }
  });

  it("has no Vietnamese fields on English/literacy lessons", () => {
    for (const l of lessons.filter((x) => x.subject === "english")) {
      // videoUrlVi is a required string on every lesson; CLAUDE.md says to leave it empty, so only
      // a non-empty Vietnamese field counts.
      expect(JSON.stringify(l), l.id).not.toMatch(/"\w+Vi":(?!"")/);
    }
  });

  it("gates maths and science lessons on a simulator the student can really use", () => {
    for (const l of lessons.filter((x) => x.subject === "maths" || x.subject === "stem")) {
      expect(l.requireSimulator, `${l.id} requireSimulator`).toBe(true);
      const usable = Boolean(l.virtualLab) || Boolean(l.simulator?.kind === "external" && l.simulator.url);
      expect(usable, `${l.id} simulator`).toBe(true);
      const missions = l.virtualLab?.missions.length ?? l.simulator?.tasks.length ?? 0;
      expect(missions, `${l.id} simulator tasks`).toBeGreaterThanOrEqual(2);
    }
  });

  it("has 3-5 concept checks", () => {
    for (const l of lessons) {
      const n = l.conceptCheck.multipleChoice.length + (l.conceptCheck.openChecks?.length ?? 0);
      expect(n, l.id).toBeGreaterThanOrEqual(3);
      expect(n, l.id).toBeLessThanOrEqual(5);
    }
  });

  it("gives every maths lesson at least 10 graded choice questions with 4 options", () => {
    for (const l of lessons.filter((x) => x.subject === "maths")) {
      if (l.practice.kind !== "textbook") throw new Error(`${l.id} must use textbook practice`);
      const own = l.practice.items.filter((i) => i.options);
      // A bank item with a bare letter key ("A"-"D") has no options for the student to pick from
      // (CLAUDE.md section 6, known bank defect), so it does not count as a choice question.
      const bank = splitBankExercises(getBankExercisesForLesson(l.week, l.day, l.session), l.practice.items.length)
        .practiceBankExercises.filter((e) => !/^[A-D]$/.test(e.worksheetData!.answerKey.trim())).length;
      expect(own.length + bank, l.id).toBeGreaterThanOrEqual(10);
      for (const i of own) {
        expect(i.options, `${l.id}/${i.id}`).toHaveLength(4);
        expect(i.correctIndex, `${l.id}/${i.id}`).toBeDefined();
        expect(i.explanation, `${l.id}/${i.id}`).toBeTruthy();
      }
    }
  });

  it("gives every English lesson at least 10 four-option choice questions, each with a hint and a wrong-answer note", () => {
    for (const l of lessons.filter((x) => x.subject === "english")) {
      if (l.practice.kind !== "textbook") throw new Error(`${l.id} must use textbook practice`);
      const own = l.practice.items.filter((i) => i.options);
      expect(own.length, l.id).toBeGreaterThanOrEqual(10);
      for (const i of own) {
        expect(i.options, `${l.id}/${i.id}`).toHaveLength(4);
        expect(i.correctIndex, `${l.id}/${i.id}`).toBeDefined();
        expect(i.explanation, `${l.id}/${i.id}`).toBeTruthy();
        expect(i.hint, `${l.id}/${i.id} hint`).toBeTruthy();
        expect(i.wrongAnswerNote, `${l.id}/${i.id} wrongAnswerNote`).toBeTruthy();
      }
    }
  });

  it("gives every maths lesson a one-page A4 Vietnam paper with answers and Vietnamese wording", () => {
    for (const l of lessons.filter((x) => x.subject === "maths")) {
      if (l.practice.kind !== "textbook") throw new Error(l.id);
      const paper = l.practice.printableWorksheet;
      expect(paper, `${l.id} printableWorksheet`).toBeDefined();
      const problems = paper!.problems;
      expect(problems.some((p) => p.section === "mcq"), l.id).toBe(true);
      expect(problems.some((p) => p.section === "written"), l.id).toBe(true);
      const total = problems.reduce((sum, p) => sum + (p.marks ?? 0), 0);
      expect(total, `${l.id} marks add up to totalMarks`).toBe(paper!.totalMarks);
      for (const p of problems) {
        expect(p.promptVi, `${l.id}/${p.id} promptVi`).toBeTruthy();
        expect(p.answer, `${l.id}/${p.id} teacher answer`).toBeTruthy();
        if (p.section === "mcq") expect(p.options, `${l.id}/${p.id}`).toHaveLength(4);
      }
      // One page: stay well inside what fits at the paper's 11px type (see VietnamPaper).
      const lines = problems.reduce((sum, p) => sum + (p.workingLines ?? 0) + (p.section === "mcq" ? 3 : 2), 0);
      expect(lines, `${l.id} paper length`).toBeLessThanOrEqual(60);
    }
  });

  it("only uses https:// URLs in teacher resources", () => {
    for (const l of lessons) for (const r of l.teacherResources ?? []) expect(r.url, l.id).toMatch(/^https:\/\//);
  });
});
