import { describe, expect, it } from "vitest";
import { PRESETS, buildTrace, codeLines, parseNumberList, type LoopProgram } from "./loopTracer";

const preset = (id: LoopProgram["id"], items?: LoopProgram["items"]): LoopProgram => {
  const p = PRESETS.find((x) => x.id === id)!;
  return items ? { ...p, items } : p;
};
const last = <T>(xs: T[]) => xs[xs.length - 1];

describe("loopTracer — sum of [3, 5, 7]", () => {
  const trace = buildTrace(preset("sum"));

  it("visits each line in Python's order", () => {
    expect(trace.map((s) => s.line)).toEqual(["list", "init", "for", "body", "for", "body", "for", "body", "for", "print"]);
  });

  it("builds one running-total row per iteration", () => {
    expect(last(trace).rows.map((r) => r.work)).toEqual(["0 + 3 = 3", "3 + 5 = 8", "8 + 7 = 15"]);
    expect(last(trace).rows.map((r) => r.item)).toEqual([3, 5, 7]);
  });

  it("tracks the current item and accumulator at each step", () => {
    expect(trace[1].acc).toBe(0);
    expect(trace[2]).toMatchObject({ iteration: 1, itemIndex: 0, item: 3, acc: 0 });
    expect(trace[3]).toMatchObject({ iteration: 1, item: 3, acc: 3 });
    expect(trace[0].acc).toBeUndefined();
  });

  it("prints 15", () => {
    expect(last(trace).output).toBe("15");
    expect(trace.some((s) => s.error)).toBe(false);
  });

  it("fails with a NameError on the first update when not initialised", () => {
    const bad = buildTrace(preset("sum"), true);
    expect(bad.map((s) => s.line)).toEqual(["list", "for", "body"]);
    expect(last(bad).error?.python).toBe("NameError: name 'total' is not defined");
    expect(last(bad).acc).toBeUndefined();
    expect(codeLines(preset("sum"), true).map((l) => l.key)).toEqual(["list", "for", "body", "print"]);
  });
});

describe("loopTracer — counting words", () => {
  const trace = buildTrace(preset("count"));

  it("adds 1 per word and prints 3", () => {
    expect(last(trace).rows.map((r) => r.work)).toEqual(["0 + 1 = 1", "1 + 1 = 2", "2 + 1 = 3"]);
    expect(last(trace).rows.map((r) => r.item)).toEqual(["cat", "dog", "ox"]);
    expect(last(trace).output).toBe("3");
  });

  it("shows the string items quoted in the code", () => {
    expect(codeLines(preset("count"))[0].text).toBe('words = ["cat", "dog", "ox"]');
    expect(codeLines(preset("count"))[3].text).toBe("count = count + 1");
  });

  it("explains why count = 0 must come before the loop", () => {
    const bad = buildTrace(preset("count"), true);
    expect(last(bad).error?.python).toBe("NameError: name 'count' is not defined");
    expect(last(bad).en).toContain("BEFORE the loop");
  });
});

describe("loopTracer — biggest in [4, 9, 2, 7]", () => {
  const trace = buildTrace(preset("biggest"));

  it("only runs the assignment when the comparison is True", () => {
    expect(trace.map((s) => s.line)).toEqual([
      "list", "init",
      "for", "if", "assign",
      "for", "if", "assign",
      "for", "if",
      "for", "if",
      "for", "print",
    ]);
  });

  it("records a row for every iteration, including 'No' rounds", () => {
    expect(last(trace).rows.map((r) => r.after)).toEqual([4, 9, 9, 9]);
    expect(last(trace).rows[2].work).toBe("2 > 9? No → stays 9");
    // The 'No' row is already visible on the if-step that decided it.
    expect(trace[9].rows).toHaveLength(3);
    expect(last(trace).output).toBe("9");
  });

  it("fails at the comparison when not initialised", () => {
    const bad = buildTrace(preset("biggest"), true);
    expect(last(bad).line).toBe("if");
    expect(last(bad).error?.python).toBe("NameError: name 'biggest' is not defined");
  });
});

describe("loopTracer — edge cases", () => {
  it("empty list: body never runs, prints the starting value", () => {
    const trace = buildTrace(preset("sum", []));
    expect(trace.map((s) => s.line)).toEqual(["list", "init", "for", "print"]);
    expect(last(trace).rows).toEqual([]);
    expect(last(trace).output).toBe("0");
    expect(trace[2].en).toContain("never runs");
  });

  it("empty list without initialising: the NameError happens at print", () => {
    const trace = buildTrace(preset("sum", []), true);
    expect(last(trace).line).toBe("print");
    expect(last(trace).error).toBeDefined();
  });

  it("single element", () => {
    const sum = buildTrace(preset("sum", [42]));
    expect(last(sum).rows.map((r) => r.work)).toEqual(["0 + 42 = 42"]);
    expect(last(sum).output).toBe("42");
    const big = buildTrace(preset("biggest", [6]));
    expect(last(big).output).toBe("6");
  });

  it("biggest = 0 really does stay 0 for all-negative lists (true to Python)", () => {
    expect(last(buildTrace(preset("biggest", [-3, -1]))).output).toBe("0");
  });

  it("is deterministic", () => {
    expect(buildTrace(preset("biggest"))).toEqual(buildTrace(preset("biggest")));
  });
});

describe("parseNumberList", () => {
  it("accepts whole numbers with or without brackets", () => {
    expect(parseNumberList("3, 5, 7")).toEqual({ ok: true, values: [3, 5, 7] });
    expect(parseNumberList("[ -2,10 ]")).toEqual({ ok: true, values: [-2, 10] });
    expect(parseNumberList("  ")).toEqual({ ok: true, values: [] });
  });

  it("rejects anything that isn't a short list of whole numbers", () => {
    for (const bad of ["3, x", "1.5", "3,,4", "1,2,3,4,5,6,7,8,9", "1000", "print(1)", "__import__('os')"]) {
      expect(parseNumberList(bad).ok, bad).toBe(false);
    }
  });
});
