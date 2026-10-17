"use client";

import { useMemo, useState } from "react";
import { Play, RotateCcw, SkipForward } from "lucide-react";
import { useLocale, useT } from "@/lib/i18n";

const KEYWORD = "font-bold text-purple-600";
const VAR = "font-semibold text-sky-700";
const NUM = "font-bold text-amber-600";
const STR = "font-semibold text-emerald-600";
const FN = "font-semibold text-rose-600";
const PLAIN = "text-slate-500";

interface Token {
  text: string;
  className: string;
}

/** The fixed grade ladder. Code never translates — only the surrounding chrome does. */
function codeLines(score: number): { line: number; indent: boolean; tokens: Token[] }[] {
  const assign = (grade: string): Token[] => [
    { text: "grade", className: VAR },
    { text: " = ", className: PLAIN },
    { text: `"${grade}"`, className: STR },
  ];
  const cond = (kw: string, n: number): Token[] => [
    { text: kw, className: KEYWORD },
    { text: " score", className: VAR },
    { text: " >= ", className: PLAIN },
    { text: String(n), className: NUM },
    { text: ":", className: PLAIN },
  ];
  return [
    { line: 1, indent: false, tokens: [{ text: "score", className: VAR }, { text: " = ", className: PLAIN }, { text: String(score), className: NUM }] },
    { line: 2, indent: false, tokens: [] },
    { line: 3, indent: false, tokens: cond("if", 90) },
    { line: 4, indent: true, tokens: assign("A") },
    { line: 5, indent: false, tokens: cond("elif", 75) },
    { line: 6, indent: true, tokens: assign("B") },
    { line: 7, indent: false, tokens: cond("elif", 60) },
    { line: 8, indent: true, tokens: assign("C") },
    { line: 9, indent: false, tokens: [{ text: "else", className: KEYWORD }, { text: ":", className: PLAIN }] },
    { line: 10, indent: true, tokens: assign("F") },
    { line: 11, indent: false, tokens: [] },
    {
      line: 12,
      indent: false,
      tokens: [
        { text: "print(", className: FN },
        { text: 'f"Grade: {grade}"', className: STR },
        { text: ")", className: PLAIN },
      ],
    },
  ];
}

interface TraceStep {
  line: number;
  grade: string | null;
  /** Which condition (0 = >=90, 1 = >=75, 2 = >=60) this step evaluates, and what it came out as. */
  check?: { index: 0 | 1 | 2; result: boolean };
  /** True on the step that falls through to the `else` block. */
  reachedElse?: boolean;
  output?: string;
  en: string;
  vi: string;
}

const THRESHOLDS = [90, 75, 60] as const;
const GRADES = ["A", "B", "C"] as const;
const BRANCH_LINES = [3, 5, 7] as const;
const ASSIGN_LINES = [4, 6, 8] as const;

function buildTrace(score: number): TraceStep[] {
  const steps: TraceStep[] = [
    {
      line: 1,
      grade: null,
      en: `Store the number ${score} in the variable score.`,
      vi: `Lưu số ${score} vào biến score.`,
    },
  ];

  let grade = "F";
  for (let i = 0; i < THRESHOLDS.length; i++) {
    const t = THRESHOLDS[i];
    const result = score >= t;
    const keyword = i === 0 ? "if" : "elif";
    steps.push({
      line: BRANCH_LINES[i],
      grade: null,
      check: { index: i as 0 | 1 | 2, result },
      en: `Check ${keyword} score >= ${t}: is ${score} >= ${t}? That is ${result ? "True" : "False"}.`,
      vi: `Kiểm tra ${keyword} score >= ${t}: ${score} >= ${t} có đúng không? Kết quả là ${result ? "True (đúng)" : "False (sai)"}.`,
    });
    if (result) {
      grade = GRADES[i];
      steps.push({
        line: ASSIGN_LINES[i],
        grade,
        en: `The condition is True, so Python runs this block and sets grade to "${grade}". Every branch below is skipped.`,
        vi: `Điều kiện đúng (True), nên Python chạy khối này và gán grade = "${grade}". Mọi nhánh bên dưới đều bị bỏ qua.`,
      });
      break;
    }
  }

  if (grade === "F") {
    steps.push({
      line: 9,
      grade: null,
      reachedElse: true,
      en: "Every condition above was False, so Python falls through to the else block.",
      vi: "Mọi điều kiện phía trên đều sai (False), nên Python chuyển xuống khối else.",
    });
    steps.push({
      line: 10,
      grade: "F",
      en: 'else has no condition — it always runs when nothing above did. grade is set to "F".',
      vi: 'else không có điều kiện — nó luôn chạy khi không nhánh nào phía trên chạy. grade được gán "F".',
    });
  }

  steps.push({
    line: 12,
    grade,
    output: `Grade: ${grade}`,
    en: `print shows the result on the screen: Grade: ${grade}`,
    vi: `print hiển thị kết quả lên màn hình: Grade: ${grade}`,
  });
  return steps;
}

type CheckState = "pending" | "true" | "false" | "skipped";

function conditionStates(trace: TraceStep[], stepIndex: number): { checks: CheckState[]; elseState: CheckState } {
  const seen = trace.slice(0, stepIndex + 1);
  const checks: CheckState[] = ["pending", "pending", "pending"];
  let matched = false;
  for (let i = 0; i < 3; i++) {
    const hit = seen.find((s) => s.check?.index === i);
    if (hit) {
      checks[i] = hit.check!.result ? "true" : "false";
      if (hit.check!.result) matched = true;
    } else if (matched) {
      checks[i] = "skipped";
    }
  }
  const elseReached = seen.some((s) => s.reachedElse);
  const elseState: CheckState = elseReached ? "true" : matched ? "skipped" : "pending";
  return { checks, elseState };
}

const PRESETS = [95, 80, 65, 40];

function clampScore(raw: string): number {
  const n = parseInt(raw, 10);
  if (Number.isNaN(n)) return 0;
  return Math.min(100, Math.max(0, n));
}

const STATE_STYLE: Record<CheckState, string> = {
  pending: "border-slate-200 bg-white text-slate-400",
  true: "border-emerald-400 bg-emerald-50 text-emerald-800",
  false: "border-rose-300 bg-rose-50 text-rose-700",
  skipped: "border-slate-200 bg-slate-50 text-slate-300 line-through",
};

/** Interactive "Conditionals Simulator" — see ConditionalsSimulatorVisual. */
export default function ConditionalsSimulator() {
  const t = useT();
  const locale = useLocale();
  const [input, setInput] = useState("75");
  const [stepIndex, setStepIndex] = useState(-1);

  const score = clampScore(input);
  const trace = useMemo(() => buildTrace(score), [score]);
  const lines = useMemo(() => codeLines(score), [score]);
  const lastStep = trace.length - 1;
  const started = stepIndex >= 0;
  const done = stepIndex === lastStep;
  const current = started ? trace[stepIndex] : null;
  const { checks, elseState } = conditionStates(trace, stepIndex);

  function changeScore(value: string) {
    setInput(value);
    setStepIndex(-1);
  }

  const conditionLabels = ["score >= 90", "score >= 75", "score >= 60"];
  const stateWord: Record<CheckState, string> = {
    pending: t("condSimStatePending"),
    true: "True",
    false: "False",
    skipped: t("condSimStateSkipped"),
  };

  return (
    <div className="space-y-4 rounded-3xl bg-gradient-to-b from-sky-50 to-white p-1">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border-4 border-sky-200 bg-white p-4">
        <label htmlFor="cond-sim-score" className="text-base font-black text-sky-800">
          {t("condSimScoreLabel")}
        </label>
        <input
          id="cond-sim-score"
          type="number"
          min={0}
          max={100}
          value={input}
          onChange={(e) => changeScore(e.target.value)}
          className="w-24 rounded-xl border-2 border-slate-300 px-3 py-2 text-lg font-bold text-slate-800 outline-none focus:border-sky-400"
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-semibold text-slate-400">{t("condSimTryLabel")}</span>
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => changeScore(String(p))}
              className={`rounded-full border-2 px-3 py-1 text-sm font-bold transition ${
                score === p ? "border-sky-500 bg-sky-100 text-sky-800" : "border-slate-200 bg-white text-slate-600 hover:border-sky-300"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border-4 border-emerald-300 bg-emerald-50/40 p-4">
          <p className="mb-3 text-lg font-black text-emerald-800">🐍 {t("condSimCodeTitle")}</p>
          <div className="rounded-xl bg-white p-3 font-mono text-base leading-relaxed shadow-inner">
            {lines.map(({ line, indent, tokens }) => (
              <div
                key={line}
                className={`flex gap-3 rounded-lg px-2 py-1 transition-colors duration-300 ${
                  current?.line === line ? "bg-yellow-200 shadow-[0_0_0_3px_rgba(250,204,21,0.6)]" : ""
                }`}
              >
                <span className="w-5 shrink-0 select-none text-right text-slate-300">{line}</span>
                <span className="whitespace-pre">
                  {indent ? "    " : ""}
                  {tokens.length === 0 ? " " : tokens.map((tok, i) => <span key={i} className={tok.className}>{tok.text}</span>)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIndex(lastStep)}
              className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2.5 text-base font-bold text-white transition hover:bg-emerald-700"
            >
              <Play className="h-4 w-4" /> {t("condSimRunFull")}
            </button>
            <button
              type="button"
              disabled={done}
              onClick={() => setStepIndex((i) => Math.min(i + 1, lastStep))}
              className="flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2.5 text-base font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("condSimStepNext")} <SkipForward className="h-4 w-4" />
            </button>
            {started && (
              <button
                type="button"
                onClick={() => setStepIndex(-1)}
                className="flex items-center gap-1.5 rounded-full border-2 border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {t("condSimReset")}
              </button>
            )}
            <span className="ml-auto text-sm font-bold text-slate-400">
              {started ? `${t("condSimStep")} ${stepIndex + 1} ${t("condSimOf")} ${trace.length}` : t("condSimNotStarted")}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border-4 border-sky-300 bg-sky-50/40 p-4">
            <p className="mb-2 text-lg font-black text-sky-800">📦 {t("condSimVariablesTitle")}</p>
            <div className="grid grid-cols-2 gap-3 font-mono text-lg">
              <div className="rounded-xl bg-white px-3 py-2 shadow-inner">
                <span className="text-sky-700">score</span> = <span className="font-bold text-amber-600">{started ? score : "—"}</span>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 shadow-inner">
                <span className="text-sky-700">grade</span> ={" "}
                <span className="font-bold text-emerald-600">{current?.grade ? `"${current.grade}"` : "—"}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border-4 border-purple-200 bg-purple-50/40 p-4">
            <p className="mb-2 text-lg font-black text-purple-800">🪜 {t("condSimChecksTitle")}</p>
            <ol className="space-y-1.5 font-mono text-sm font-semibold">
              {conditionLabels.map((label, i) => (
                <li key={label} className={`flex items-center justify-between rounded-lg border-2 px-3 py-1.5 ${STATE_STYLE[checks[i]]}`}>
                  <span>
                    <span className="text-purple-600">{i === 0 ? "if" : "elif"}</span> {label}
                  </span>
                  <span>{stateWord[checks[i]]}</span>
                </li>
              ))}
              <li className={`flex items-center justify-between rounded-lg border-2 px-3 py-1.5 ${STATE_STYLE[elseState]}`}>
                <span className="text-purple-600">else</span>
                <span>{elseState === "true" ? t("condSimStateRan") : stateWord[elseState]}</span>
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border-4 border-slate-300 bg-white p-4">
            <p className="mb-2 text-lg font-black text-slate-700">🖥️ {t("condSimConsoleTitle")}</p>
            <div className="min-h-14 rounded-xl bg-slate-900 p-3 font-mono text-sm text-emerald-400">
              {current?.output ? (
                <>
                  <span className="text-slate-400">{">_ "}</span>
                  {current.output}
                </>
              ) : (
                <span className="text-slate-500">{">_ "}{t("condSimConsoleReady")}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {current && (
        <div className="animate-pop-in flex items-start gap-2 rounded-2xl border-4 border-sky-300 bg-sky-50 p-4">
          <span className="text-2xl">🤖</span>
          <p className="text-base font-semibold text-sky-900">{locale === "vi" ? current.vi : current.en}</p>
        </div>
      )}
      {done && <p className="px-2 text-base font-black text-emerald-700">{t("condSimAllDone")}</p>}
    </div>
  );
}
