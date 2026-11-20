import { describe, expect, it } from "vitest";
import { W9_SUN_STANDARD, W9_THU_STANDARD, W9_WED_STANDARD } from "./week9Synthesis";

/** Every numeric answer in Week 9, computed independently of the lesson data. */
const EXPECTED: Record<string, number> = {
  "w9-wed-mc-2": (40 - 12 - 12) / 2,
  "w9-wed-mc-3": 2 * (10 + 7) - 2,
  "w9-wed-pq-4": 30 / 2 - 7,
  "w9-wed-pq-5": 9 * 7 * 15,
  "w9-wed-pq-6": (15 - 1) * (7 - 1),
  "w9-wed-pq-7": (24 / 6) * 5,
  "w9-wed-pq-9": 12,
  "w9-wed-pq-10": (300 / 10) * 20,
  "w9-wed-pq-11": 2 * (12 + 8),
  "w9-wed-paper-1": 2 * (9 + 6),
  "w9-wed-paper-2": 7 * 7,
  "w9-wed-paper-3": 45,
  "w9-wed-paper-4": 2 + 3 * 4 ** 2,
  "w9-thu-mc-3": (12 * 5) / 2,
  "w9-thu-pq-1": 5 + 3 * 4,
  "w9-thu-pq-2": 252,
  "w9-thu-pq-4": (48 / (2 + 6)) * 3,
  "w9-thu-pq-5": 9 * 6,
  "w9-thu-pq-6": (2 * 100) / 25,
  "w9-thu-pq-7": ((100 - 10) / 3) * (2 * ((100 - 10) / 3) + 10),
  "w9-thu-pq-8": 3 * 2 * (120 + 80),
  "w9-thu-pq-9": (200 + 85) / 3,
  "w9-thu-pq-10": 10 * 5,
  "w9-thu-pq-11": 6 * 4,
  "w9-thu-paper-1": 20 - 2 * 3 ** 2,
  "w9-thu-paper-2": 60,
  "w9-thu-paper-3": (10 * 8) / 2,
  "w9-thu-paper-4": 12 * 5,
  "w9-sun-mc-2": 5 + 8 + 5 + 14,
  "w9-sun-mc-3": ((6 + 10) * 4) / 2,
  "w9-sun-mc-4": (30 - 9 - 9) / 2,
  "w9-sun-pq-4": 2 ** 4 * 5 - 30 / 3,
  "w9-sun-pq-5": ((26 + (26 + 8)) * (26 + 6)) / 2,
  "w9-sun-pq-6": (960 * 70.5) / 100,
  "w9-sun-pq-7": 12 + 6 + 5 + 5,
  "w9-sun-pq-8": 2 * (((20 + 40) * 15) / 2),
  "w9-sun-pq-9": ((4 + 6) * 3) / 2 / 5,
  "w9-sun-pq-10": ((6 + 10) * 4) / 2,
  "w9-sun-pq-11": 2 * 60,
  "w9-sun-paper-1": 2 ** 3 * 3 ** 2,
  "w9-sun-paper-2": ((7 + 13) * 6) / 2,
  "w9-sun-paper-3": 342,
  "w9-sun-paper-4": 2 * (8 + 5),
};

/** Items whose computed value is the last number in the correct option (e.g. "... = $64"). */
const EXPECTED_LAST: Record<string, number> = {
  "w9-wed-pq-8": 3 * 12 + 4 * 7,
};

/** Divisibility questions: exactly one option may pass the test. */
const DIVISIBLE: Record<string, (n: number) => boolean> = {
  "w9-wed-pq-9": (n) => 96 % n === 0,
  "w9-wed-paper-3": (n) => n % 3 === 0 && n % 5 === 0,
  "w9-thu-pq-2": (n) => n % 9 === 0,
  "w9-thu-paper-2": (n) => n % 2 === 0 && n % 3 === 0 && n % 5 === 0,
  "w9-sun-paper-3": (n) => n % 9 === 0,
};

/** Numbers each written answer (paper) or open check must state, again computed independently. */
const WRITTEN: Record<string, number[]> = {
  "w9-wed-paper-5": [2 * (25 + 16), 2 * (25 + 16) - 3, (2 * (25 + 16) - 3) * 50000],
  "w9-wed-paper-6": [50 * 40, 1 * 40, 50 * 40 - 40],
  "w9-wed-paper-7": [3 * 45000, 2 * 120000, 3 * 45000 + 2 * 120000, 500000 - (3 * 45000 + 2 * 120000)],
  "w9-thu-paper-5": [40 - 15, 2 * 40, (40 - 15) * 15],
  "w9-thu-paper-6": [24 * 15, 24 * 15 * 8],
  "w9-thu-paper-7": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => (4 + x + 5) % 3 === 0),
  "w9-sun-paper-5": [5 * 2 ** 3 - 36 / 3 ** 2 + 1],
  "w9-sun-paper-6": [300 / 10, (300 / 10) * 20, (300 / 10) * 20 * 100],
  "w9-sun-paper-7": [26 + 8, 26 + 6, ((26 + 34) * 32) / 2],
  "w9-wed-open-1": [(50 - 15 - 15) / 2],
  "w9-thu-open-1": [(10 * 6) / 2, ((10 * 6) / 2) * 15],
  "w9-sun-open-1": [2 * 40, 3 * 40 + 2 * 40],
};

const numbers = (s: string) => (s.replace(/\{,\}/g, ".").match(/\d+(\.\d+)?/g) ?? []).map(Number);
const firstNumber = (s: string) => numbers(s)[0] ?? NaN;
const lastNumber = (s: string) => numbers(s).at(-1) ?? NaN;

const standards = [W9_WED_STANDARD, W9_THU_STANDARD, W9_SUN_STANDARD];
const choiceItems = standards.flatMap((s) => [
  ...s.conceptCheck.multipleChoice.map((i) => ({ id: i.id, options: i.options, correctIndex: i.correctIndex })),
  ...(s.practice.kind === "textbook"
    ? s.practice.items.filter((i) => i.options).map((i) => ({ id: i.id, options: i.options!, correctIndex: i.correctIndex! }))
    : []),
]);
const paperProblems = standards.flatMap((s) => (s.practice.kind === "textbook" ? s.practice.printableWorksheet?.problems ?? [] : []));
const openChecks = standards.flatMap((s) => s.conceptCheck.openChecks ?? []);
const paperOptions = (id: string) => paperProblems.find((p) => p.id === id)?.options;

describe("Week 9 synthesis answer keys", () => {
  it("finds every item the expectations refer to", () => {
    const ids = new Set([...choiceItems.map((i) => i.id), ...paperProblems.map((p) => p.id), ...openChecks.map((o) => o.id)]);
    for (const id of [...Object.keys(EXPECTED), ...Object.keys(EXPECTED_LAST), ...Object.keys(DIVISIBLE), ...Object.keys(WRITTEN)]) {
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
      expect(p.id in EXPECTED, `${p.id} is compute-checked`).toBe(true);
      const index = "ABCD".indexOf(p.answer!.trim()[0]);
      expect(firstNumber(p.options![index]), p.id).toBe(EXPECTED[p.id]);
    }
  });

  it("has exactly one option passing each divisibility test", () => {
    for (const [id, test] of Object.entries(DIVISIBLE)) {
      const options = choiceItems.find((i) => i.id === id)?.options ?? paperOptions(id)!;
      expect(options.map(firstNumber).filter(test), id).toHaveLength(1);
    }
  });

  it("states the computed numbers in each written answer and open check", () => {
    const texts: Record<string, string> = Object.fromEntries([
      ...paperProblems.map((p) => [p.id, p.answer ?? ""]),
      ...openChecks.map((o) => [o.id, o.answer]),
    ]);
    for (const [id, expected] of Object.entries(WRITTEN)) {
      const stated = (texts[id] ?? "").replace(/\{,\}/g, "").match(/\d+/g)!.map(Number);
      for (const n of expected) expect(stated, `${id} states ${n}`).toContain(n);
    }
  });
});
