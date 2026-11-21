import { describe, expect, it } from "vitest";
import { W6_FRI_NESTED_LOOPS } from "./week6NestedLoops";

/**
 * JavaScript replays of the Python snippets in week6NestedLoops.ts (range(a, b) = a..b-1), so the
 * answer keys are re-checked without Python at test time. The snippets were also run in Python 3 on
 * 2026-11-21 and gave the same results.
 */
const range = (a: number, b?: number) => (b === undefined ? [...Array(a).keys()] : [...Array(Math.max(0, b - a)).keys()].map((x) => x + a));

/** Prints a star pattern: rows from range(rows), stars per row from inner(row). Returns the lines. */
function pattern(rows: number, inner: (row: number) => number[], ch = "*"): string[] {
  return range(rows).map((row) => inner(row).map(() => ch).join(""));
}

const practice = W6_FRI_NESTED_LOOPS.practice.kind === "textbook" ? W6_FRI_NESTED_LOOPS.practice.items : [];
const items = [...W6_FRI_NESTED_LOOPS.conceptCheck.multipleChoice, ...practice.filter((i) => i.options)];
const byId = (id: string) => {
  const item = items.find((i) => i.id === id);
  if (!item) throw new Error(`missing ${id}`);
  return item;
};
const keyed = (id: string) => {
  const item = byId(id);
  return item.options![item.correctIndex!];
};
const num = (s: string) => Number(s.replace(/[^0-9]/g, ""));

describe("w6-fri-nested-loops answer keys", () => {
  it("counts stars, lines and loop-body runs correctly", () => {
    expect(num(keyed("w6-fri-mc-4"))).toBe(range(4).length * range(6).length);
    expect(num(keyed("w6-fri-pq-3"))).toBe(pattern(4, () => range(5)).join("").length);
    expect(num(keyed("w6-fri-pq-5"))).toBe(pattern(3, (row) => range(row + 1)).join("").length);
    expect(num(keyed("w6-fri-pq-9"))).toBe(range(2, 10).length * range(1, 11).length);
    expect(num(keyed("w6-fri-pq-10"))).toBe(range(5).length); // print() runs once per outer turn
    expect(num(keyed("w6-fri-pq-11"))).toBe(6 * 10);
    let total = 0;
    for (const a of range(1, 4)) for (const b of range(1, 3)) total += a * b;
    expect(num(keyed("w6-fri-pq-12"))).toBe(total);
  });

  it("traces the order of printed pairs", () => {
    const pairs = (outer: number[], inner: number[]) => outer.flatMap((i) => inner.map((j) => `${i} ${j}`));
    expect(keyed("w6-fri-mc-2")).toBe(pairs([1, 2], [4, 5]).join(", "));
    expect(keyed("w6-fri-pq-4")).toBe(pairs(range(1, 3), range(1, 4)).slice(0, 4).join(", "));
  });

  it("shows where print() belongs by its indentation", () => {
    // mc-3: print() at one level of indentation runs once per outer turn.
    expect(keyed("w6-fri-mc-3").startsWith(String(range(3).length))).toBe(true);
    // pq-6: 2 rows of 3 hashes.
    expect(pattern(2, () => range(3), "#")).toEqual(["###", "###"]);
    expect(keyed("w6-fri-pq-6")).toContain("2 lines");
    // pq-7: print() inside the inner loop gives one star per line (12 lines) instead of 3 rows of 4.
    const buggy = range(3).flatMap(() => range(4).map(() => "*"));
    expect(buggy).toHaveLength(12);
    expect(keyed("w6-fri-pq-7")).toMatch(/indented inside the inner loop/);
  });

  it("picks the only range that draws the 4-row triangle", () => {
    const target = ["*", "**", "***", "****"];
    const candidates: Record<string, (row: number) => number[]> = {
      "`range(row + 1)`": (row) => range(row + 1),
      "`range(4)`": () => range(4),
      "`range(row)`": (row) => range(row),
      "`range(row - 1)`": (row) => range(Math.max(0, row - 1)),
    };
    const correct = Object.entries(candidates).filter(([, f]) => JSON.stringify(pattern(4, f)) === JSON.stringify(target));
    expect(correct.map(([k]) => k)).toEqual([keyed("w6-fri-pq-8")]);
  });

  it("gives every choice question four options and a Vietnamese version", () => {
    for (const i of items) {
      expect(i.options, i.id).toHaveLength(4);
      expect(i.promptVi, i.id).toBeTruthy();
      expect(i.explanationVi, i.id).toBeTruthy();
    }
    expect(practice.filter((i) => i.options).length).toBeGreaterThanOrEqual(10);
  });
});
