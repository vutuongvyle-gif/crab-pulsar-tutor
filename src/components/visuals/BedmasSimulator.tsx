"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronRight, RotateCcw } from "lucide-react";
import { useLocale, useT, type DictionaryKey } from "@/lib/i18n";

type RuleKey = "brackets" | "exponents" | "divmul" | "addsub";

const RULE_KEYS: RuleKey[] = ["brackets", "exponents", "divmul", "addsub"];
const RULE_LABEL_KEY: Record<RuleKey, DictionaryKey> = {
  brackets: "bedmasSimRuleBrackets",
  exponents: "bedmasSimRuleExponents",
  divmul: "bedmasSimRuleDivMul",
  addsub: "bedmasSimRuleAddSub",
};

interface StepSegment {
  text: string;
  highlight?: boolean;
}

interface BedmasStep {
  segments: StepSegment[];
  resultLine: string;
  rules: RuleKey[];
}

type VerificationBlock = { kind: "value"; text: string } | { kind: "op"; text: string } | { kind: "input" };

interface Scenario {
  id: "shopping" | "split";
  shortLabelKey: DictionaryKey;
  wordEn: string;
  wordVi: string;
  expressionTokens: string[];
  steps: BedmasStep[];
  finalAnswer: number;
  verification: {
    blocks: VerificationBlock[];
    correctAnswer: number;
    labelEn: string;
    labelVi: string;
    hintEn: string;
    hintVi: string;
  };
}

const SCENARIOS: Scenario[] = [
  {
    id: "shopping",
    shortLabelKey: "bedmasSimScenarioAShort",
    wordEn: "You buy 3 pies for $6 each and 1 drink for $4. You pay with a $50 note. How much change?",
    wordVi: "Bạn mua 3 chiếc bánh giá 6$ mỗi chiếc và 1 chai nước giá 4$. Bạn trả tờ tiền 50$. Bạn nhận lại bao nhiêu tiền thừa?",
    expressionTokens: ["50", "−", "(", "3", "×", "6", "+", "4", ")"],
    steps: [
      {
        segments: [{ text: "50" }, { text: "−" }, { text: "(" }, { text: "3 × 6", highlight: true }, { text: "+" }, { text: "4" }, { text: ")" }],
        resultLine: "50 − (18 + 4)",
        rules: ["brackets", "divmul"],
      },
      {
        segments: [{ text: "50" }, { text: "−" }, { text: "(" }, { text: "18 + 4", highlight: true }, { text: ")" }],
        resultLine: "50 − 22",
        rules: ["brackets", "addsub"],
      },
      {
        segments: [{ text: "50 − 22", highlight: true }],
        resultLine: "28",
        rules: ["addsub"],
      },
    ],
    finalAnswer: 28,
    verification: {
      blocks: [
        { kind: "value", text: "22" },
        { kind: "op", text: "+" },
        { kind: "input" },
        { kind: "op", text: "=" },
        { kind: "value", text: "50" },
      ],
      correctAnswer: 28,
      labelEn: "Total Cost + Change Received = Amount Paid",
      labelVi: "Tổng Tiền Hàng + Tiền Thừa = Số Tiền Đã Trả",
      hintEn: "Try again — remember, Total Cost + Change should equal the $50 you paid.",
      hintVi: "Thử lại nhé — Tổng tiền hàng + Tiền thừa phải bằng 50$ bạn đã trả.",
    },
  },
  {
    id: "split",
    shortLabelKey: "bedmasSimScenarioBShort",
    wordEn: "A group dinner costs $120. A coupon subtracts $20. The remaining bill is split evenly among 5 friends. How much does each pay?",
    wordVi: "Bữa tối nhóm hết 120$. Có phiếu giảm giá 20$. Số tiền còn lại chia đều cho 5 người. Mỗi người phải trả bao nhiêu?",
    expressionTokens: ["(", "120", "−", "20", ")", "÷", "5"],
    steps: [
      {
        segments: [{ text: "(" }, { text: "120 − 20", highlight: true }, { text: ")" }, { text: "÷" }, { text: "5" }],
        resultLine: "100 ÷ 5",
        rules: ["brackets", "addsub"],
      },
      {
        segments: [{ text: "100 ÷ 5", highlight: true }],
        resultLine: "20",
        rules: ["divmul"],
      },
    ],
    finalAnswer: 20,
    verification: {
      blocks: [
        { kind: "input" },
        { kind: "op", text: "×" },
        { kind: "value", text: "5" },
        { kind: "op", text: "+" },
        { kind: "value", text: "20" },
        { kind: "op", text: "=" },
        { kind: "value", text: "120" },
      ],
      correctAnswer: 20,
      labelEn: "Each Share × Friends + Coupon = Total Bill",
      labelVi: "Phần Mỗi Người × Số Bạn + Phiếu Giảm Giá = Tổng Hóa Đơn",
      hintEn: "Try again — remember, (Each Share × 5) + 20 should equal the $120 total.",
      hintVi: "Thử lại nhé — (Phần mỗi người × 5) + 20 phải bằng tổng hóa đơn 120$.",
    },
  },
];

type SubTab = "problem" | "engine" | "verify";

/* ----------------------------------------------------------------------- */
/* Step 1 — Word Problem Translator                                        */
/* ----------------------------------------------------------------------- */

function WordProblemTranslator({ scenario }: { scenario: Scenario }) {
  const t = useT();
  const locale = useLocale();

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
        <p className="text-base font-medium text-amber-900">{locale === "vi" ? scenario.wordVi : scenario.wordEn}</p>
      </div>

      <div className="rounded-2xl border-2 border-amber-200 bg-white p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-amber-700">{t("bedmasSimBuildEquation")}</p>
        <div key={scenario.id} className="flex flex-wrap items-center gap-2">
          {scenario.expressionTokens.map((token, i) => (
            <span
              key={`${scenario.id}-${i}`}
              className="animate-pop-in rounded-lg border-2 border-amber-400 bg-amber-100 px-3 py-2 font-mono text-lg font-bold text-amber-900"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {token}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-amber-700/80">{t("bedmasSimBuildHint")}</p>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Step 2 — Step-by-Step BEDMAS Engine                                     */
/* ----------------------------------------------------------------------- */

function StepByStepEngine({ scenario }: { scenario: Scenario }) {
  const t = useT();
  const [stepIndex, setStepIndex] = useState(0);

  const originalText = scenario.steps[0].segments.map((s) => s.text).join(" ");
  const lines = [originalText, ...scenario.steps.map((s) => s.resultLine)];
  const revealedCount = stepIndex + 1;
  const isDone = stepIndex >= scenario.steps.length;

  // Only steps that have actually been solved count toward the checklist — the currently-active,
  // not-yet-solved step's rules don't tick until "Next Step" is clicked.
  const appliedRules = useMemo(() => {
    const applied = new Set<RuleKey>();
    const solvedCount = isDone ? scenario.steps.length : stepIndex;
    for (let i = 0; i < solvedCount; i++) {
      for (const r of scenario.steps[i].rules) applied.add(r);
    }
    return applied;
  }, [stepIndex, isDone, scenario]);

  function nextStep() {
    setStepIndex((i) => Math.min(i + 1, scenario.steps.length));
  }

  function reset() {
    setStepIndex(0);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-indigo-300 bg-indigo-50/50 p-4">
        <div className="space-y-2">
          {lines.slice(0, revealedCount).map((line, idx) => {
            const isActiveStep = idx === stepIndex && !isDone;
            return (
              <div
                key={idx}
                className={`animate-pop-in rounded-xl px-4 py-2.5 font-mono text-lg font-bold ${
                  isActiveStep ? "bg-white" : "bg-transparent text-indigo-700"
                }`}
              >
                {isActiveStep ? (
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    {scenario.steps[stepIndex].segments.map((seg, segIdx) => (
                      <span
                        key={segIdx}
                        className={
                          seg.highlight
                            ? "rounded-lg bg-indigo-600 px-2 py-1 text-white shadow-[0_0_0_4px_rgba(79,70,229,0.25)]"
                            : "px-1 text-slate-700"
                        }
                      >
                        {seg.text}
                      </span>
                    ))}
                  </span>
                ) : (
                  line
                )}
              </div>
            );
          })}

          {isDone && (
            <div className="animate-pop-in flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-mono text-xl font-black text-white">
              <CheckCircle2 className="h-5 w-5" />
              {t("bedmasSimFinalAnswer")} = {scenario.finalAnswer}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          {!isDone ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              {t("bedmasSimNextStep")} <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1.5 rounded-full border border-indigo-300 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> {t("bedmasSimReset")}
            </button>
          )}
        </div>
        <p className="mt-2 text-xs text-indigo-700/80">{isDone ? t("bedmasSimAllDoneHint") : t("bedmasSimClickNextHint")}</p>
      </div>

      <div className="rounded-2xl border-2 border-indigo-200 bg-white p-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-indigo-700">{t("bedmasSimRulesChecklist")}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {RULE_KEYS.map((rule) => {
            const done = appliedRules.has(rule);
            return (
              <div
                key={rule}
                className={`flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
                  done ? "border-indigo-400 bg-indigo-50 text-indigo-800" : "border-slate-200 text-slate-400"
                }`}
              >
                <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${done ? "text-indigo-600" : "text-slate-300"}`} />
                {t(RULE_LABEL_KEY[rule])}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Step 3 — Substitution Verification Tool                                 */
/* ----------------------------------------------------------------------- */

function VerificationTool({ scenario }: { scenario: Scenario }) {
  const t = useT();
  const locale = useLocale();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "incorrect">("idle");

  function check() {
    const parsed = Number(value);
    if (!value.trim() || Number.isNaN(parsed)) {
      setStatus("incorrect");
      return;
    }
    setStatus(parsed === scenario.verification.correctAnswer ? "correct" : "incorrect");
  }

  return (
    <div className="space-y-4">
      <div
        className={`rounded-2xl border-2 p-5 transition ${
          status === "correct" ? "border-emerald-400 bg-emerald-50" : "border-emerald-200 bg-emerald-50/40"
        } ${status === "incorrect" ? "animate-shake" : ""}`}
      >
        <div key={scenario.id} className="flex flex-wrap items-center justify-center gap-2">
          {scenario.verification.blocks.map((block, i) =>
            block.kind === "input" ? (
              <input
                key={i}
                type="text"
                inputMode="numeric"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value.replace(/[^0-9.-]/g, ""));
                  setStatus("idle");
                }}
                placeholder="?"
                className={`w-20 rounded-lg border-2 px-2 py-2 text-center font-mono text-xl font-bold outline-none transition ${
                  status === "correct"
                    ? "border-emerald-500 bg-emerald-100 text-emerald-900"
                    : "border-emerald-400 bg-white text-emerald-900 focus:ring-2 focus:ring-emerald-400"
                }`}
              />
            ) : (
              <span
                key={i}
                className={`rounded-lg px-3 py-2 font-mono text-xl font-bold ${
                  block.kind === "value" ? "bg-emerald-100 text-emerald-900" : "text-emerald-700"
                }`}
              >
                {block.text}
              </span>
            )
          )}
        </div>
        <p className="mt-3 text-center text-xs font-semibold text-emerald-700">
          {locale === "vi" ? scenario.verification.labelVi : scenario.verification.labelEn}
        </p>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={check}
            className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            {t("bedmasSimVerifyCheck")}
          </button>
        </div>

        {status === "correct" && (
          <p className="animate-pop-in mt-3 flex items-center justify-center gap-1.5 text-center text-sm font-bold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> {t("bedmasSimVerifyCorrect")}
          </p>
        )}
        {status === "incorrect" && (
          <div className="mt-3 text-center">
            <p className="text-sm font-bold text-rose-600">{t("bedmasSimVerifyIncorrect")}</p>
            <p className="mt-1 text-xs text-rose-500">{locale === "vi" ? scenario.verification.hintVi : scenario.verification.hintEn}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Shell                                                                    */
/* ----------------------------------------------------------------------- */

const SUB_TABS: { key: SubTab; labelKey: DictionaryKey }[] = [
  { key: "problem", labelKey: "bedmasSimTabProblem" },
  { key: "engine", labelKey: "bedmasSimTabEngine" },
  { key: "verify", labelKey: "bedmasSimTabVerify" },
];

/** Interactive Real-World BEDMAS Simulator — see BedmasSimulatorVisual. */
export default function BedmasSimulator() {
  const t = useT();
  const [scenarioId, setScenarioId] = useState<Scenario["id"]>("shopping");
  const [tab, setTab] = useState<SubTab>("problem");
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((s) => {
          const active = s.id === scenarioId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setScenarioId(s.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active ? "border-slate-800 bg-slate-800 text-white" : "border-slate-200 text-slate-600 hover:border-slate-400"
              }`}
            >
              {t(s.shortLabelKey)}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold sm:text-sm">
        {SUB_TABS.map(({ key, labelKey }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 rounded-lg px-2 py-2 transition ${
              tab === key ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {t(labelKey)}
          </button>
        ))}
      </div>

      {/* All three stay mounted (CSS-hidden, not unmounted) so switching tabs never loses a
          student's in-progress input — only changing scenario resets them, via the `key` below. */}
      <div className={tab === "problem" ? "" : "hidden"}>
        <WordProblemTranslator key={`${scenarioId}-problem`} scenario={scenario} />
      </div>
      <div className={tab === "engine" ? "" : "hidden"}>
        <StepByStepEngine key={`${scenarioId}-engine`} scenario={scenario} />
      </div>
      <div className={tab === "verify" ? "" : "hidden"}>
        <VerificationTool key={`${scenarioId}-verify`} scenario={scenario} />
      </div>
    </div>
  );
}
