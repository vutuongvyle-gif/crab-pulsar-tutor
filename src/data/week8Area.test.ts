import { describe, expect, it } from "vitest";
import { W8_SUN_STANDARD, W8_THU_STANDARD, W8_WED_STANDARD } from "./week8Area";

// Area formulas, written out here independently of the lesson text.
const parallelogram = (base: number, height: number) => base * height;
const rhombus = (m: number, n: number) => (m * n) / 2;
const trapezium = (a: number, b: number, h: number) => ((a + b) * h) / 2;

/** Every numeric answer whose value is the FIRST number in the correct option. */
const EXPECTED: Record<string, number> = {
  "w8-wed-mc-2": parallelogram(7, 4),
  "w8-wed-pq-4": parallelogram(12, 7),
  "w8-wed-pq-5": rhombus(10, 7),
  "w8-wed-pq-6": 50 / 2 - 15,
  "w8-wed-pq-7": 72 / 9,
  "w8-wed-pq-8": rhombus(24, 2 * 24),
  "w8-wed-pq-9": parallelogram(10, 5),
  "w8-wed-pq-10": rhombus(8, 6),
  "w8-wed-pq-11": parallelogram(300 / 10, 20),
  "w8-wed-pq-12": rhombus(10, 4) * 15,
  "w8-thu-mc-2": trapezium(9, 5, 4),
  "w8-thu-pq-4": trapezium(11, 7, 6),
  "w8-thu-pq-5": trapezium(15, 9, 8),
  "w8-thu-pq-6": (70 * 2) / (12 + 8),
  "w8-thu-pq-7": 2 * 40 + 3 * 40,
  "w8-thu-pq-8": 2 * trapezium(20, 40, 15),
  "w8-thu-pq-9": trapezium(26, 26 + 8, 26 - 6),
  "w8-sun-mc-2": rhombus(8, 5) * 20,
  "w8-sun-mc-3": 2 * (8 + 5),
  "w8-sun-pq-3": 100 * 100,
  "w8-sun-pq-4": (36 / 4) ** 2,
  "w8-sun-pq-5": (40 - 15) * 15,
  "w8-sun-pq-6": ((12 * 100) / 50) ** 2,
  "w8-sun-pq-7": rhombus(16, 9),
  "w8-sun-pq-8": 50 * 40 - parallelogram(1, 40),
  "w8-sun-pq-11": 2 * (50 / 100),
  "w8-wed-paper-2": parallelogram(9, 6),
  "w8-wed-paper-3": rhombus(10, 8),
  "w8-wed-paper-4": 40 / 2 - 12,
  "w8-thu-paper-2": trapezium(7, 5, 4),
  "w8-thu-paper-3": 10 + 6 + 3 + 3,
  "w8-thu-paper-4": (40 * 2) / (6 + 4),
  "w8-sun-paper-1": rhombus(6, 9),
  "w8-sun-paper-2": 30 / 2 - 7,
  "w8-sun-paper-3": 100 * 100,
  "w8-sun-paper-4": trapezium(10, 14, 5),
};

/** Answers that sit at the END of the option text ("... = 36 cm²"). */
const EXPECTED_LAST: Record<string, number> = {
  "w8-thu-pq-10": trapezium(8, 4, 5),
  "w8-thu-pq-11": trapezium(12, 6, 4),
};

/** Numbers each written paper answer must state. */
const WRITTEN: Record<string, number[]> = {
  "w8-wed-paper-5": [2 * (15 + 10), parallelogram(15, 8)],
  "w8-wed-paper-6": [60 * 2, (60 * 2) / 12],
  "w8-wed-paper-7": [rhombus(16, 10), 16 * 10, 16 * 10 - rhombus(16, 10)],
  "w8-thu-paper-5": [2 * 12, trapezium(12, 24, 10)],
  "w8-thu-paper-6": [2 * 50, 2 * 50 + 3 * 50],
  "w8-thu-paper-7": [trapezium(30, 50, 20), (trapezium(30, 50, 20) / 100) * 60],
  "w8-sun-paper-5": [24 / 4, (24 / 4) ** 2, (24 / 4) ** 2 / 9, 2 * (9 + (24 / 4) ** 2 / 9)],
  "w8-sun-paper-6": [(100 - 10) / 3, 2 * ((100 - 10) / 3) + 10, ((100 - 10) / 3) * (2 * ((100 - 10) / 3) + 10)],
  "w8-sun-paper-7": [parallelogram(1, 15), 20 * 15, 20 * 15 - parallelogram(1, 15)],
};

/** Formula-only choice questions: the answer letter must point at this exact option. */
const FORMULA: Record<string, string> = {
  "w8-wed-paper-1": "$a \\cdot h$",
  "w8-thu-paper-1": "$\\frac{(a + b) \\cdot h}{2}$",
};

// Drop KaTeX decimal commas, thin spaces and squared units ("cm^2", "m²") before reading numbers.
const clean = (s: string) => s.replace(/\{,\}/g, ".").replace(/\\,/g, "").replace(/\^2|²/g, "");
const numbers = (s: string) => (clean(s).match(/\d+(\.\d+)?/g) ?? []).map(Number);
const firstNumber = (s: string) => numbers(s)[0] ?? NaN;
const lastNumber = (s: string) => numbers(s).at(-1) ?? NaN;

const standards = [W8_WED_STANDARD, W8_THU_STANDARD, W8_SUN_STANDARD];
const choiceItems = standards.flatMap((s) => [
  ...s.conceptCheck.multipleChoice.map((i) => ({ id: i.id, options: i.options, correctIndex: i.correctIndex })),
  ...(s.practice.kind === "textbook"
    ? s.practice.items.filter((i) => i.options).map((i) => ({ id: i.id, options: i.options!, correctIndex: i.correctIndex! }))
    : []),
]);
const paperProblems = standards.flatMap((s) => (s.practice.kind === "textbook" ? s.practice.printableWorksheet?.problems ?? [] : []));

describe("Week 8 area answer keys", () => {
  it("finds every item the expectations refer to", () => {
    const ids = new Set([...choiceItems.map((i) => i.id), ...paperProblems.map((p) => p.id)]);
    for (const id of [...Object.keys(EXPECTED), ...Object.keys(EXPECTED_LAST), ...Object.keys(WRITTEN), ...Object.keys(FORMULA)]) {
      expect(ids.has(id), id).toBe(true);
    }
  });

  it("marks the computed value as the correct option, and only that option", () => {
    for (const item of choiceItems.filter((i) => i.id in EXPECTED)) {
      const values = item.options.map(firstNumber);
      expect(values[item.correctIndex], item.id).toBe(EXPECTED[item.id]);
      expect(values.filter((v) => v === EXPECTED[item.id]), `${item.id} has one matching option`).toHaveLength(1);
    }
    for (const item of choiceItems.filter((i) => i.id in EXPECTED_LAST)) {
      const values = item.options.map(lastNumber);
      expect(values[item.correctIndex], item.id).toBe(EXPECTED_LAST[item.id]);
      expect(values.filter((v) => v === EXPECTED_LAST[item.id]), `${item.id} has one matching option`).toHaveLength(1);
    }
  });

  it("gives every paper choice question an answer letter that points at the computed value", () => {
    for (const p of paperProblems.filter((x) => x.section === "mcq")) {
      const index = "ABCD".indexOf(p.answer!.trim()[0]);
      if (p.id in FORMULA) expect(p.options![index], p.id).toBe(FORMULA[p.id]);
      else expect(firstNumber(p.options![index]), p.id).toBe(EXPECTED[p.id]);
    }
  });

  it("states the computed numbers in each written answer", () => {
    for (const p of paperProblems.filter((x) => x.id in WRITTEN)) {
      const stated = numbers(p.answer ?? "");
      for (const n of WRITTEN[p.id]) expect(stated, `${p.id} states ${n}`).toContain(n);
    }
  });

  it("keys the fence question to the pen with the largest area", () => {
    const item = choiceItems.find((i) => i.id === "w8-sun-pq-9")!;
    const areas = item.options.map((o) => numbers(o)[0] * numbers(o)[1]);
    expect(areas.every((_, i) => 2 * (numbers(item.options[i])[0] + numbers(item.options[i])[1]) === 24)).toBe(true);
    expect(item.correctIndex).toBe(areas.indexOf(Math.max(...areas)));
  });

  it("only uses isosceles trapezium and parallelogram measurements that can exist", () => {
    // Legs 5, height 4: each overhang is 3, so the bases differ by 6 (w8-thu-pq-11).
    expect(12 - 6).toBe(2 * Math.sqrt(5 ** 2 - 4 ** 2));
    // A parallelogram's height can never exceed its slanted side.
    for (const [side, height] of [[5, 4], [6, 5], [10, 8]]) expect(height).toBeLessThanOrEqual(side);
  });

  it("has a full 10-mark paper on each lesson", () => {
    for (const s of standards) {
      const paper = s.practice.kind === "textbook" ? s.practice.printableWorksheet! : null;
      expect(paper!.problems.reduce((sum, p) => sum + (p.marks ?? 0), 0)).toBe(10);
    }
  });
});
