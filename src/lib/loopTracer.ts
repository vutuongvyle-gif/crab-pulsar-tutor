/**
 * Deterministic step generator for the "Loop Tracer" (visuals/LoopTracerSimulator.tsx).
 *
 * Nothing here runs Python or evaluates user text — each preset is a tiny data model (list,
 * loop variable, accumulator, update rule), and `buildTrace` walks it the way Python would,
 * producing one step per line executed. The only student input is a list of whole numbers,
 * parsed and validated by `parseNumberList`.
 */

export type LoopKind = "sum" | "count" | "max";
export type LoopValue = number | string;

export interface LoopProgram {
  id: "sum" | "count" | "biggest";
  kind: LoopKind;
  listName: string;
  itemName: string;
  accName: string;
  /** The accumulator's starting value (the `total = 0` line). */
  initValue: number;
  items: LoopValue[];
  /** True when students may replace `items` with their own whole numbers. */
  editable: boolean;
}

export type LineKey = "list" | "init" | "for" | "body" | "if" | "assign" | "print";

export interface CodeLine {
  key: LineKey;
  /** 1-based line number as shown in the editor. */
  number: number;
  indent: number;
  text: string;
}

/** One row of the running-total table — one per loop iteration. */
export interface TraceRow {
  iteration: number;
  item: LoopValue;
  before: number;
  after: number;
  /** The worked update, e.g. `0 + 3 = 3` or `2 > 9? No → stays 9`. */
  work: string;
}

export interface TraceStep {
  line: LineKey;
  /** 1-based iteration number while inside the loop; 0 before it starts / after it ends. */
  iteration: number;
  /** Index into `items` of the current item, or null outside the loop. */
  itemIndex: number | null;
  item: LoopValue | null;
  /** Accumulator value after this step; undefined while it does not exist yet. */
  acc: number | undefined;
  /** Completed table rows up to and including this step. */
  rows: TraceRow[];
  output?: string;
  /** Set on the step where Python stops with a NameError. */
  error?: { python: string; en: string; vi: string };
  en: string;
  vi: string;
}

export const PRESETS: LoopProgram[] = [
  { id: "sum", kind: "sum", listName: "numbers", itemName: "n", accName: "total", initValue: 0, items: [3, 5, 7], editable: true },
  { id: "count", kind: "count", listName: "words", itemName: "word", accName: "count", initValue: 0, items: ["cat", "dog", "ox"], editable: false },
  { id: "biggest", kind: "max", listName: "numbers", itemName: "n", accName: "biggest", initValue: 0, items: [4, 9, 2, 7], editable: true },
];

export const MAX_ITEMS = 8;
export const MAX_ABS_VALUE = 999;

export function formatValue(v: LoopValue): string {
  return typeof v === "string" ? `"${v}"` : String(v);
}

export function formatList(items: LoopValue[]): string {
  return `[${items.map(formatValue).join(", ")}]`;
}

/** The program's Python source, one entry per line. `skipInit` drops the accumulator's starting value. */
export function codeLines(p: LoopProgram, skipInit = false): CodeLine[] {
  const lines: Omit<CodeLine, "number">[] = [
    { key: "list", indent: 0, text: `${p.listName} = ${formatList(p.items)}` },
  ];
  if (!skipInit) lines.push({ key: "init", indent: 0, text: `${p.accName} = ${p.initValue}` });
  lines.push({ key: "for", indent: 0, text: `for ${p.itemName} in ${p.listName}:` });
  if (p.kind === "max") {
    lines.push({ key: "if", indent: 1, text: `if ${p.itemName} > ${p.accName}:` });
    lines.push({ key: "assign", indent: 2, text: `${p.accName} = ${p.itemName}` });
  } else {
    const addend = p.kind === "count" ? "1" : p.itemName;
    lines.push({ key: "body", indent: 1, text: `${p.accName} = ${p.accName} + ${addend}` });
  }
  lines.push({ key: "print", indent: 0, text: `print(${p.accName})` });
  return lines.map((l, i) => ({ ...l, number: i + 1 }));
}

function nameError(p: LoopProgram, where: string, whereVi: string): NonNullable<TraceStep["error"]> {
  return {
    python: `NameError: name '${p.accName}' is not defined`,
    en: `Python stops here! It was asked to use ${p.accName} ${where}, but ${p.accName} doesn't exist yet — nobody gave it a starting value. Put \`${p.accName} = ${p.initValue}\` BEFORE the loop to fix it.`,
    vi: `Python dừng lại ở đây! Nó được yêu cầu dùng ${p.accName} ${whereVi}, nhưng ${p.accName} chưa tồn tại — chưa ai khởi tạo giá trị ban đầu cho nó. Hãy viết \`${p.accName} = ${p.initValue}\` TRƯỚC vòng lặp để sửa lỗi.`,
  };
}

/** Walks the program line by line. With `skipInit`, the trace ends on the NameError step. */
export function buildTrace(p: LoopProgram, skipInit = false): TraceStep[] {
  const steps: TraceStep[] = [];
  const rows: TraceRow[] = [];
  let acc: number | undefined;
  const push = (s: Omit<TraceStep, "rows" | "acc"> & { acc?: number }) =>
    steps.push({ ...s, acc: s.acc ?? acc, rows: [...rows] });

  const listText = formatList(p.items);
  push({
    line: "list",
    iteration: 0,
    itemIndex: null,
    item: null,
    en: `Make a list called ${p.listName} holding ${listText} — ${p.items.length} item${p.items.length === 1 ? "" : "s"}.`,
    vi: `Tạo một danh sách tên ${p.listName} chứa ${listText} — ${p.items.length} phần tử.`,
  });

  if (!skipInit) {
    acc = p.initValue;
    push({
      line: "init",
      iteration: 0,
      itemIndex: null,
      item: null,
      en: `Initialise the accumulator: ${p.accName} starts at ${p.initValue}, BEFORE the loop begins.`,
      vi: `Khởi tạo biến tích lũy: ${p.accName} bắt đầu bằng ${p.initValue}, TRƯỚC khi vòng lặp bắt đầu.`,
    });
  }

  for (let i = 0; i < p.items.length; i++) {
    const item = p.items[i];
    const iteration = i + 1;
    const shown = formatValue(item);
    push({
      line: "for",
      iteration,
      itemIndex: i,
      item,
      en: `Loop round ${iteration}: ${p.itemName} takes the next item in ${p.listName}, so ${p.itemName} = ${shown}.`,
      vi: `Vòng lặp lần ${iteration}: ${p.itemName} nhận phần tử tiếp theo trong ${p.listName}, nên ${p.itemName} = ${shown}.`,
    });

    if (acc === undefined) {
      const line: LineKey = p.kind === "max" ? "if" : "body";
      const error = nameError(p, p.kind === "max" ? "in the comparison" : "to work out the new value", p.kind === "max" ? "trong phép so sánh" : "để tính giá trị mới");
      push({ line, iteration, itemIndex: i, item, error, en: error.en, vi: error.vi });
      return steps;
    }

    const before = acc;
    if (p.kind === "max") {
      const n = item as number;
      const bigger = n > before;
      // A "No" ends this round at the if-line, so its table row is filled in on that step.
      if (!bigger) rows.push({ iteration, item, before, after: before, work: `${n} > ${before}? No → stays ${before}` });
      push({
        line: "if",
        iteration,
        itemIndex: i,
        item,
        en: `Is ${n} > ${before}? ${bigger ? "Yes — so we go inside the if." : `No — so ${p.accName} stays ${before}.`}`,
        vi: `${n} > ${before} có đúng không? ${bigger ? "Đúng — nên ta đi vào bên trong if." : `Sai — nên ${p.accName} vẫn là ${before}.`}`,
      });
      if (bigger) {
        acc = n;
        rows.push({ iteration, item, before, after: acc, work: `${n} > ${before}? Yes → ${p.accName} = ${n}` });
        push({
          line: "assign",
          iteration,
          itemIndex: i,
          item,
          en: `${p.accName} = ${n}. The biggest number seen so far is now ${n}.`,
          vi: `${p.accName} = ${n}. Số lớn nhất đã gặp đến giờ là ${n}.`,
        });
      }
    } else {
      const addend = p.kind === "count" ? 1 : (item as number);
      acc = before + addend;
      const addText = p.kind === "count" ? "1" : `${p.itemName} (${addend})`;
      rows.push({ iteration, item, before, after: acc, work: `${before} + ${addend} = ${acc}` });
      push({
        line: "body",
        iteration,
        itemIndex: i,
        item,
        en: `${p.accName} = ${p.accName} + ${addText} → ${before} + ${addend} = ${acc}. The running total is now ${acc}.`,
        vi: `${p.accName} = ${p.accName} + ${addText} → ${before} + ${addend} = ${acc}. Tổng chạy bây giờ là ${acc}.`,
      });
    }
  }

  const empty = p.items.length === 0;
  push({
    line: "for",
    iteration: 0,
    itemIndex: null,
    item: null,
    en: empty
      ? `${p.listName} is empty, so the loop body never runs — not even once.`
      : `No items left in ${p.listName}, so the loop is finished.`,
    vi: empty
      ? `${p.listName} rỗng, nên thân vòng lặp không chạy lần nào.`
      : `Không còn phần tử nào trong ${p.listName}, nên vòng lặp kết thúc.`,
  });

  if (acc === undefined) {
    const error = nameError(p, "in print()", "trong print()");
    push({ line: "print", iteration: 0, itemIndex: null, item: null, error, en: error.en, vi: error.vi });
    return steps;
  }

  push({
    line: "print",
    iteration: 0,
    itemIndex: null,
    item: null,
    output: String(acc),
    en: `print(${p.accName}) shows the final answer: ${acc}.`,
    vi: `print(${p.accName}) hiển thị kết quả cuối cùng: ${acc}.`,
  });
  return steps;
}

export type ParseResult = { ok: true; values: number[] } | { ok: false; en: string; vi: string };

/** Parses "3, 5, 7" (brackets optional) into whole numbers. An empty input is a valid empty list. */
export function parseNumberList(raw: string): ParseResult {
  const inner = raw.trim().replace(/^\[/, "").replace(/\]$/, "").trim();
  if (inner === "") return { ok: true, values: [] };
  const parts = inner.split(",").map((s) => s.trim());
  if (parts.some((s) => s === "")) {
    return { ok: false, en: "There's an extra comma — put one number between each comma.", vi: "Có dấu phẩy thừa — hãy đặt một số giữa mỗi dấu phẩy." };
  }
  if (parts.length > MAX_ITEMS) {
    return { ok: false, en: `Use at most ${MAX_ITEMS} numbers.`, vi: `Chỉ dùng tối đa ${MAX_ITEMS} số.` };
  }
  const values: number[] = [];
  for (const s of parts) {
    if (!/^-?\d+$/.test(s)) {
      return { ok: false, en: `"${s}" isn't a whole number. Use numbers like 3, 5, 7.`, vi: `"${s}" không phải số nguyên. Hãy dùng các số như 3, 5, 7.` };
    }
    const n = Number(s);
    if (Math.abs(n) > MAX_ABS_VALUE) {
      return { ok: false, en: `Keep numbers between -${MAX_ABS_VALUE} and ${MAX_ABS_VALUE}.`, vi: `Giữ các số trong khoảng -${MAX_ABS_VALUE} đến ${MAX_ABS_VALUE}.` };
    }
    values.push(n);
  }
  return { ok: true, values };
}
