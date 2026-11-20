import { describe, expect, it } from "vitest";
import { W6_SUN_STANDARD, W6_THU_STANDARD, W6_WED_STANDARD } from "./week6Geometry";

/** Each regular polygon's interior angle, from the angle-sum formula (not from the lesson text). */
const angle = (n: number) => ((n - 2) * 180) / n;

/** Every numeric answer in Week 6, computed independently of the lesson data. */
const EXPECTED: Record<string, number> = {
  "w6-wed-mc-2": 60 + 60,
  "w6-wed-pq-3": angle(6),
  "w6-wed-pq-4": 6 * 9,
  "w6-wed-pq-5": 16 / 2,
  "w6-wed-pq-6": 72 / 6,
  "w6-wed-pq-7": 3 * (2 * 5),
  "w6-wed-pq-8": 6 * 3,
  "w6-thu-mc-3": 6,
  "w6-thu-pq-4": angle(6) - angle(4),
  "w6-thu-pq-5": 40 / 4,
  "w6-thu-pq-6": (16 / 4) ** 2,
  "w6-thu-pq-7": 3 * 5 + 4 * 5 + 6 * 5,
  "w6-thu-pq-10": 360 / 6,
  "w6-sun-mc-2": 360 / 60,
  "w6-sun-mc-3": 6 * 7,
  "w6-sun-pq-3": 6 * angle(6),
  "w6-sun-pq-4": 27 / 3,
  "w6-sun-pq-5": 4 * Math.sqrt(64),
  "w6-sun-pq-6": 6 * 4,
  "w6-sun-pq-7": 36 / 4 - 36 / 6,
  "w6-sun-pq-8": (15 * 6 * 20) / 100,
  "w6-wed-paper-1": angle(6),
  "w6-wed-paper-2": 6 * 8,
  "w6-wed-paper-3": 3,
  "w6-thu-paper-2": 3,
  "w6-thu-paper-3": 36 / 4,
  "w6-thu-paper-4": angle(3),
  "w6-sun-paper-1": angle(4),
  "w6-sun-paper-2": 6 * angle(6),
  "w6-sun-paper-3": 21 / 3,
};

/** Numbers each written answer must state, again computed independently. */
const WRITTEN: Record<string, number[]> = {
  "w6-wed-paper-5": [12 / 2, 6 * (12 / 2)],
  "w6-wed-paper-7": [6 * 15, 6 * 15 * 20, (6 * 15 * 20) / 100],
  "w6-thu-paper-6": [24 / 3, 24 / 4, 24 / 6],
  "w6-sun-paper-5": [48 / 3, 48 / 4, 48 / 6],
  "w6-sun-paper-6": [10 / 2, 3 * (10 / 2), 6 * (10 / 2)],
  "w6-sun-paper-7": [Math.sqrt(144), 4 * Math.sqrt(144), 4 * Math.sqrt(144) - 2],
};

const firstNumber = (s: string) => Number((s.replace(/\{,\}/g, ".").match(/\d+(\.\d+)?/) ?? ["NaN"])[0]);
const tiles = (n: number) => Number.isInteger(360 / angle(n));

const standards = [W6_WED_STANDARD, W6_THU_STANDARD, W6_SUN_STANDARD];
const choiceItems = standards.flatMap((s) => [
  ...s.conceptCheck.multipleChoice.map((i) => ({ id: i.id, options: i.options, correctIndex: i.correctIndex })),
  ...(s.practice.kind === "textbook"
    ? s.practice.items.filter((i) => i.options).map((i) => ({ id: i.id, options: i.options!, correctIndex: i.correctIndex! }))
    : []),
]);
const paperProblems = standards.flatMap((s) => (s.practice.kind === "textbook" ? s.practice.printableWorksheet?.problems ?? [] : []));

describe("Week 6 geometry answer keys", () => {
  it("finds every item the expectations refer to", () => {
    const ids = new Set([...choiceItems.map((i) => i.id), ...paperProblems.map((p) => p.id)]);
    for (const id of [...Object.keys(EXPECTED), ...Object.keys(WRITTEN)]) expect(ids.has(id), id).toBe(true);
  });

  it("marks the computed value as the correct option, and only that option", () => {
    for (const item of choiceItems.filter((i) => i.id in EXPECTED)) {
      const values = item.options.map(firstNumber);
      expect(values[item.correctIndex], item.id).toBe(EXPECTED[item.id]);
      expect(values.filter((v) => v === EXPECTED[item.id]), `${item.id} has one matching option`).toHaveLength(1);
    }
  });

  it("gives every paper choice question an answer letter that points at the computed value", () => {
    for (const p of paperProblems.filter((x) => x.section === "mcq" && x.id in EXPECTED)) {
      const letter = p.answer!.trim()[0];
      const index = "ABCD".indexOf(letter);
      expect(firstNumber(p.options![index]), p.id).toBe(EXPECTED[p.id]);
    }
  });

  it("states the computed numbers in each written answer", () => {
    for (const p of paperProblems.filter((x) => x.id in WRITTEN)) {
      const stated = (p.answer ?? "").replace(/\{,\}/g, "").match(/\d+/g)!.map(Number);
      for (const n of WRITTEN[p.id]) expect(stated, `${p.id} states ${n}`).toContain(n);
    }
  });

  it("keys the tiling questions to the only shapes whose angle divides 360°", () => {
    expect([3, 4, 5, 6, 8, 10].filter(tiles)).toEqual([3, 4, 6]);
    const sunTiling = paperProblems.find((p) => p.id === "w6-sun-paper-4")!;
    expect(sunTiling.answer!.startsWith("B")).toBe(true);
    expect(sunTiling.options![1]).toMatch(/hexagon/);
  });
});
