import { describe, expect, it } from "vitest";
import { W7_SUN_STANDARD, W7_THU_STANDARD, W7_WED_STANDARD } from "./week7Quadrilaterals";

/** Perimeters from the shapes' definitions (not from the lesson text). */
const pRect = (a: number, b: number) => 2 * (a + b);
const pRhombus = (s: number) => 4 * s;

/** Every numeric answer in Week 7, computed independently of the lesson data. */
const EXPECTED: Record<string, number> = {
  "w7-wed-pq-4": 15, // CD is opposite AB = 15
  "w7-wed-pq-5": 2 * 16, // O is the midpoint of AC
  "w7-wed-pq-6": pRect(8, 5),
  "w7-wed-pq-7": 40 / 2 - 12,
  "w7-wed-pq-8": pRect(6, 4) - 1,
  "w7-wed-pq-9": (4 * pRect(30, 20)) / 100,
  "w7-thu-pq-4": 10,
  "w7-thu-pq-5": 10 / 4,
  "w7-thu-pq-7": 20,
  "w7-thu-pq-8": 2 * 4, // short base: two downward triangles
  "w7-sun-mc-2": 2 * 180,
  "w7-sun-mc-3": pRect(7, 5),
  "w7-sun-pq-3": 2 * 180,
  "w7-sun-pq-4": 36 / 2 - 11,
  "w7-sun-pq-5": 52 / 4,
  "w7-sun-pq-6": 70,
  "w7-sun-pq-7": (360 - 2 * 70) / 2,
  "w7-sun-pq-8": (2 * pRect(30, 20)) / 100,
  "w7-wed-paper-2": pRect(6, 9),
  "w7-wed-paper-3": 2 * 5,
  "w7-wed-paper-4": 65,
  "w7-thu-paper-2": 12,
  "w7-thu-paper-3": 36 / 4,
  "w7-sun-paper-1": 2 * 180,
  "w7-sun-paper-2": pRect(8, 3),
  "w7-sun-paper-3": (360 - 2 * 80) / 2,
};

/** Numbers each written answer must state, again computed independently. */
const WRITTEN: Record<string, number[]> = {
  "w7-wed-paper-5": [46 / 2, 46 / 2 - 15, 15],
  "w7-wed-paper-7": [pRect(8, 5), pRect(8, 5) * 4],
  "w7-thu-paper-6": [pRect(9, 5), pRect(9, 5) / 4],
  "w7-sun-paper-5": [48 / 2 - 15, 48 / 4],
  "w7-sun-paper-6": [pRhombus(6)],
  "w7-sun-paper-7": [pRect(120, 80), pRect(120, 80) * 3],
};

const firstNumber = (s: string) => Number((s.replace(/\{,\}/g, ".").match(/\d+(\.\d+)?/) ?? ["NaN"])[0]);

const standards = [W7_WED_STANDARD, W7_THU_STANDARD, W7_SUN_STANDARD];
const practiceItems = standards.flatMap((s) => (s.practice.kind === "textbook" ? s.practice.items : []));
const choiceItems = standards.flatMap((s) => [
  ...s.conceptCheck.multipleChoice.map((i) => ({ id: i.id, options: i.options, correctIndex: i.correctIndex })),
  ...practiceItems.filter((i) => i.options).map((i) => ({ id: i.id, options: i.options!, correctIndex: i.correctIndex! })),
]);
const paperProblems = standards.flatMap((s) => (s.practice.kind === "textbook" ? s.practice.printableWorksheet?.problems ?? [] : []));
const byId = (id: string) => choiceItems.find((i) => i.id === id)!;

describe("Week 7 quadrilateral answer keys", () => {
  it("finds every item the expectations refer to", () => {
    const ids = new Set([...choiceItems.map((i) => i.id), ...paperProblems.map((p) => p.id)]);
    for (const id of [...Object.keys(EXPECTED), ...Object.keys(WRITTEN), "w7-thu-pq-6", "w7-sun-pq-9", "w7-thu-paper-7"]) {
      expect(ids.has(id), id).toBe(true);
    }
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
      const index = "ABCD".indexOf(p.answer!.trim()[0]);
      expect(firstNumber(p.options![index]), p.id).toBe(EXPECTED[p.id]);
    }
  });

  it("states the computed numbers in each written answer", () => {
    for (const p of paperProblems.filter((x) => x.id in WRITTEN)) {
      const stated = (p.answer ?? "").replace(/\{,\}/g, "").match(/\d+/g)!.map(Number);
      for (const n of WRITTEN[p.id]) expect(stated, `${p.id} states ${n}`).toContain(n);
    }
  });

  it("checks the comparison and construction answers", () => {
    // Rectangle 9 x 4 against rhombus side 6: the rectangle wins by 2 cm.
    expect(pRect(9, 4) - pRhombus(6)).toBe(2);
    expect(byId("w7-thu-pq-6").options[byId("w7-thu-pq-6").correctIndex]).toMatch(/rectangle, by \$2/);
    // Only the 7 x 5 rectangle uses exactly 24 m of fence.
    const fences = [pRect(7, 5), pRhombus(8), pRhombus(5), pRect(6, 5)];
    expect(fences.map((f, i) => (f === 24 ? i : -1)).filter((i) => i >= 0)).toEqual([byId("w7-sun-pq-9").correctIndex]);
    // Rhombus with side 5 and diagonal 7: the other diagonal is 2 * sqrt(5^2 - 3.5^2), about 7.1 cm.
    const bd = 2 * Math.sqrt(5 ** 2 - 3.5 ** 2);
    expect(bd.toFixed(1)).toBe("7.1");
    expect(paperProblems.find((p) => p.id === "w7-thu-paper-7")!.answer).toContain("7.1");
    // The simulator mission's rhombus (diagonals 8 and 6) has side 5 and perimeter 20.
    expect(Math.hypot(8 / 2, 6 / 2)).toBe(5);
    expect(pRhombus(Math.hypot(8 / 2, 6 / 2))).toBe(20);
  });

  it("uses only four-option choice questions, ten or more per lesson", () => {
    for (const s of standards) {
      if (s.practice.kind !== "textbook") throw new Error("textbook practice expected");
      const own = s.practice.items.filter((i) => i.options);
      expect(own.length).toBeGreaterThanOrEqual(10);
      for (const i of own) expect(i.options, i.id).toHaveLength(4);
    }
  });
});
