"use client";

import { useMemo, useState } from "react";
import { useLocale, useT } from "@/lib/i18n";

type Tab = "sets" | "classifier" | "place-value";

const TAB_META: Record<Tab, { labelKey: "spvTabSets" | "spvTabClassifier" | "spvTabPlaceValue" }> = {
  sets: { labelKey: "spvTabSets" },
  classifier: { labelKey: "spvTabClassifier" },
  "place-value": { labelKey: "spvTabPlaceValue" },
};

/* ----------------------------------------------------------------------- */
/* Module 1 — Set Notation Visualizer                                       */
/* ----------------------------------------------------------------------- */

const SET_EXAMPLES = [
  {
    wordsEn: "Set of the first four even natural numbers",
    wordsVi: "Tập hợp bốn số tự nhiên chẵn đầu tiên",
    elements: ["2", "4", "6", "8"],
  },
  {
    wordsEn: "Set of single-digit natural numbers",
    wordsVi: "Tập hợp các số tự nhiên có một chữ số",
    elements: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  },
];

function SetChips({ elements }: { elements: string[] }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-2">
      <span className="shrink-0 text-5xl font-light text-emerald-600">{"{"}</span>
      <div className="flex flex-wrap gap-2">
        {elements.map((el, i) => (
          <span
            key={`${el}-${i}`}
            className="animate-pop-in rounded-lg border-2 border-emerald-400 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-800"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {el}
          </span>
        ))}
        {elements.length === 0 && <span className="py-1.5 text-sm italic text-slate-400" />}
      </div>
      <span className="shrink-0 text-5xl font-light text-emerald-600">{"}"}</span>
    </div>
  );
}

function SetNotationVisualizer() {
  const t = useT();
  const locale = useLocale();
  const [exampleIndex, setExampleIndex] = useState(0);
  const [showNotation, setShowNotation] = useState(false);
  const [sandbox, setSandbox] = useState("");

  const example = SET_EXAMPLES[exampleIndex];
  const sandboxElements = useMemo(
    () =>
      sandbox
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0),
    [sandbox]
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {SET_EXAMPLES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setExampleIndex(i)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                exampleIndex === i
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-emerald-300 bg-white text-emerald-700 hover:border-emerald-500"
              }`}
            >
              {locale === "vi" ? `Ví dụ ${i + 1}` : `Example ${i + 1}`}
            </button>
          ))}
          <div className="ml-auto flex gap-1 rounded-full bg-white p-1 text-xs font-semibold shadow-sm">
            <button
              type="button"
              onClick={() => setShowNotation(false)}
              className={`rounded-full px-3 py-1.5 transition ${
                !showNotation ? "bg-emerald-600 text-white" : "text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              {t("spvSetsWordsLabel")}
            </button>
            <button
              type="button"
              onClick={() => setShowNotation(true)}
              className={`rounded-full px-3 py-1.5 transition ${
                showNotation ? "bg-emerald-600 text-white" : "text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              {t("spvSetsNotationLabel")}
            </button>
          </div>
        </div>

        {!showNotation ? (
          <p className="min-h-[3.5rem] text-base font-medium text-emerald-900">
            {locale === "vi" ? example.wordsVi : example.wordsEn}
          </p>
        ) : (
          <div key={`${exampleIndex}-notation`}>
            <SetChips elements={example.elements} />
          </div>
        )}
        <p className="mt-1 text-xs text-emerald-700/70">{t("spvSetsExampleHint")}</p>
      </div>

      <div className="rounded-2xl border-2 border-emerald-200 bg-white p-4">
        <p className="mb-1 text-sm font-bold uppercase tracking-wide text-emerald-700">{t("spvSetsSandboxTitle")}</p>
        <p className="mb-2 text-xs text-slate-500">{t("spvSetsSandboxHint")}</p>
        <input
          type="text"
          value={sandbox}
          onChange={(e) => setSandbox(e.target.value)}
          placeholder={t("spvSetsSandboxPlaceholder")}
          className="mb-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
        />
        {sandboxElements.length > 0 ? (
          <SetChips key={sandbox} elements={sandboxElements} />
        ) : (
          <p className="py-3 text-sm italic text-slate-400">{t("spvSetsSandboxEmpty")}</p>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Module 2 — Natural Number Classifier Sorter                              */
/* ----------------------------------------------------------------------- */

interface ClassifierItem {
  id: string;
  display: string;
  isNatural: boolean;
  reasonEn: string;
  reasonVi: string;
}

const CLASSIFIER_ITEMS: ClassifierItem[] = [
  { id: "n5", display: "5", isNatural: true, reasonEn: "5 is a positive whole counting number.", reasonVi: "5 là một số nguyên dương dùng để đếm." },
  { id: "n42", display: "42", isNatural: true, reasonEn: "42 is a positive whole counting number.", reasonVi: "42 là một số nguyên dương dùng để đếm." },
  { id: "n1000", display: "1000", isNatural: true, reasonEn: "1000 is a positive whole counting number.", reasonVi: "1000 là một số nguyên dương dùng để đếm." },
  { id: "n7", display: "7", isNatural: true, reasonEn: "7 is a positive whole counting number.", reasonVi: "7 là một số nguyên dương dùng để đếm." },
  { id: "n0", display: "0", isNatural: false, reasonEn: "Zero is not included in the natural numbers — ℕ starts at 1.", reasonVi: "Số 0 không thuộc tập hợp số tự nhiên — ℕ bắt đầu từ 1." },
  { id: "nFrac", display: "¾", isNatural: false, reasonEn: "Fractions are not natural numbers.", reasonVi: "Phân số không phải là số tự nhiên." },
  { id: "nDec", display: "5.2", isNatural: false, reasonEn: "Decimals do not belong to natural numbers.", reasonVi: "Số thập phân không thuộc tập hợp số tự nhiên." },
  { id: "nNeg", display: "-12", isNatural: false, reasonEn: "Negative numbers are not natural numbers.", reasonVi: "Số âm không phải là số tự nhiên." },
];

type BucketKind = "natural" | "not-natural";

function NumberClassifier() {
  const t = useT();
  const locale = useLocale();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, BucketKind>>({});
  const [feedback, setFeedback] = useState<{ correct: boolean; item: ClassifierItem } | null>(null);

  const pool = CLASSIFIER_ITEMS.filter((item) => !(item.id in placed));
  const naturalBucket = CLASSIFIER_ITEMS.filter((item) => placed[item.id] === "natural");
  const notNaturalBucket = CLASSIFIER_ITEMS.filter((item) => placed[item.id] === "not-natural");
  const allSorted = pool.length === 0;

  function handleBucketClick(bucket: BucketKind) {
    if (!selectedId) return;
    const item = CLASSIFIER_ITEMS.find((i) => i.id === selectedId);
    if (!item) return;

    const correct = (bucket === "natural") === item.isNatural;
    setFeedback({ correct, item });
    setSelectedId(null);
    if (correct) {
      setPlaced((p) => ({ ...p, [item.id]: bucket }));
    }
  }

  function reset() {
    setPlaced({});
    setSelectedId(null);
    setFeedback(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3 rounded-2xl border-2 border-sky-200 bg-sky-50/50 p-4">
        <p className="text-sm font-medium text-sky-900">{t("spvClassifierInstructions")}</p>
        <button
          type="button"
          onClick={reset}
          className="shrink-0 rounded-full border border-sky-300 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
        >
          {t("spvClassifierReset")}
        </button>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border-2 border-dashed border-slate-200 p-4">
        {pool.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId((cur) => (cur === item.id ? null : item.id))}
            aria-pressed={selectedId === item.id}
            className={`rounded-xl border-2 px-4 py-2.5 text-lg font-bold transition ${
              selectedId === item.id
                ? "scale-110 border-sky-600 bg-sky-600 text-white shadow-md"
                : "border-slate-300 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-700"
            }`}
          >
            {item.display}
          </button>
        ))}
        {allSorted && <p className="w-full py-2 text-center text-sm font-semibold text-emerald-700">{t("spvClassifierAllSorted")}</p>}
      </div>

      {feedback && (
        <div
          className={`rounded-xl border-2 p-3 text-sm font-medium transition ${
            feedback.correct ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-rose-300 bg-rose-50 text-rose-800"
          }`}
        >
          <p className="font-bold">{feedback.correct ? t("spvClassifierCorrect") : t("spvClassifierIncorrect")}</p>
          <p className="mt-0.5">{locale === "vi" ? feedback.item.reasonVi : feedback.item.reasonEn}</p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => handleBucketClick("natural")}
          disabled={!selectedId}
          className="min-h-[7rem] rounded-2xl border-2 border-sky-400 bg-sky-50 p-3 text-left transition enabled:hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-sky-700">{t("spvClassifierBucketNatural")}</p>
          <div className="flex flex-wrap gap-1.5">
            {naturalBucket.map((item) => (
              <span key={item.id} className="animate-pop-in rounded-lg bg-sky-600 px-2.5 py-1 text-sm font-bold text-white">
                {item.display}
              </span>
            ))}
          </div>
        </button>
        <button
          type="button"
          onClick={() => handleBucketClick("not-natural")}
          disabled={!selectedId}
          className="min-h-[7rem] rounded-2xl border-2 border-slate-400 bg-slate-50 p-3 text-left transition enabled:hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">{t("spvClassifierBucketNotNatural")}</p>
          <div className="flex flex-wrap gap-1.5">
            {notNaturalBucket.map((item) => (
              <span key={item.id} className="animate-pop-in rounded-lg bg-slate-600 px-2.5 py-1 text-sm font-bold text-white">
                {item.display}
              </span>
            ))}
          </div>
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Module 3 — Draggable Place Value Comparison Matrix                       */
/* ----------------------------------------------------------------------- */

const PLACE_COLUMNS = ["spvPlaceValueThousands", "spvPlaceValueHundreds", "spvPlaceValueTens", "spvPlaceValueOnes"] as const;

/** Right-aligns a (possibly shorter than 4-digit) number string into 4 place-value slots. */
function toDigitSlots(value: string): (string | null)[] {
  const digits = value.replace(/\D/g, "").slice(0, 4).split("");
  const padding: null[] = new Array(4 - digits.length).fill(null);
  return [...padding, ...digits];
}

function PlaceValueRow({
  label,
  digits,
  highlightIndex,
}: {
  label?: string;
  digits: (string | null)[];
  highlightIndex: number | null;
}) {
  return (
    <div className="flex items-center gap-2">
      {label && <span className="w-16 shrink-0 text-xs font-semibold text-slate-500">{label}</span>}
      <div className="grid flex-1 grid-cols-4 gap-2">
        {digits.map((digit, i) => (
          <div
            key={i}
            className={`flex h-14 items-center justify-center rounded-xl border-2 text-2xl font-bold transition-all duration-300 ${
              digit === null
                ? "border-dashed border-slate-200 text-slate-300"
                : i === highlightIndex
                  ? "border-violet-600 bg-violet-100 text-violet-900 ring-2 ring-violet-400"
                  : "border-violet-300 bg-violet-50 text-violet-800"
            }`}
          >
            {digit !== null && (
              <span key={digit + i} className="animate-pop-in">
                {digit}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PlaceValueMatrix() {
  const t = useT();
  const [compareMode, setCompareMode] = useState(false);
  const [numberA, setNumberA] = useState("4738");
  const [numberB, setNumberB] = useState("4192");

  const digitsA = useMemo(() => toDigitSlots(numberA), [numberA]);
  const digitsB = useMemo(() => toDigitSlots(numberB), [numberB]);

  const { diffIndex, comparison } = useMemo(() => {
    if (!compareMode || numberA === "" || numberB === "") return { diffIndex: null as number | null, comparison: null as "gt" | "lt" | "eq" | null };
    let firstDiff: number | null = null;
    for (let i = 0; i < 4; i++) {
      const a = Number(digitsA[i] ?? "0");
      const b = Number(digitsB[i] ?? "0");
      if (a !== b) {
        firstDiff = i;
        break;
      }
    }
    const valA = Number(numberA || "0");
    const valB = Number(numberB || "0");
    const comp = valA === valB ? "eq" : valA > valB ? "gt" : "lt";
    return { diffIndex: firstDiff, comparison: comp };
  }, [compareMode, numberA, numberB, digitsA, digitsB]);

  function handleNumberChange(setter: (v: string) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value.replace(/\D/g, "").slice(0, 4));
    };
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-2 rounded-xl bg-violet-50 px-2 py-2 text-center">
        {PLACE_COLUMNS.map((key) => (
          <p key={key} className="text-[11px] font-bold uppercase tracking-wide text-violet-700 sm:text-xs">
            {t(key)}
          </p>
        ))}
      </div>

      <div className="rounded-2xl border-2 border-violet-200 bg-white p-4">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-violet-800">{compareMode ? t("spvPlaceValueFirstNumber") : t("spvPlaceValueEnterNumber")}</span>
            <input
              type="text"
              inputMode="numeric"
              value={numberA}
              onChange={handleNumberChange(setNumberA)}
              className="w-24 rounded-lg border border-violet-300 px-2 py-1.5 text-center font-mono text-lg outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
            />
          </label>

          <button
            type="button"
            onClick={() => setCompareMode((c) => !c)}
            className={`ml-auto rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              compareMode ? "border-violet-700 bg-violet-700 text-white" : "border-violet-300 bg-white text-violet-700 hover:border-violet-500"
            }`}
          >
            {t("spvPlaceValueCompareToggle")}
          </button>
        </div>

        <PlaceValueRow digits={digitsA} highlightIndex={diffIndex} />

        {compareMode && (
          <>
            <label className="mt-4 mb-3 flex items-center gap-2 text-sm">
              <span className="font-semibold text-violet-800">{t("spvPlaceValueSecondNumber")}</span>
              <input
                type="text"
                inputMode="numeric"
                value={numberB}
                onChange={handleNumberChange(setNumberB)}
                className="w-24 rounded-lg border border-violet-300 px-2 py-1.5 text-center font-mono text-lg outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
              />
            </label>
            <PlaceValueRow digits={digitsB} highlightIndex={diffIndex} />

            {comparison && (
              <div className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-violet-50 p-3">
                <span className="font-mono text-xl font-bold text-violet-900">{numberA || "0"}</span>
                <span className="text-2xl font-black text-violet-700">{comparison === "eq" ? "=" : comparison === "gt" ? ">" : "<"}</span>
                <span className="font-mono text-xl font-bold text-violet-900">{numberB || "0"}</span>
              </div>
            )}
            <p className="mt-2 text-xs text-violet-700/80">{comparison === "eq" ? t("spvPlaceValueEqual") : t("spvPlaceValueCompareHint")}</p>
          </>
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Shell                                                                    */
/* ----------------------------------------------------------------------- */

const TAB_ORDER: Tab[] = ["sets", "classifier", "place-value"];

/** Interactive Sets / Natural Numbers / Place Value builder — see SetsPlaceValueVisual. */
export default function SetsPlaceValueBuilder() {
  const t = useT();
  const [tab, setTab] = useState<Tab>("sets");

  return (
    <div className="space-y-4">
      <div className="flex gap-2 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
        {TAB_ORDER.map((key) => {
          const meta = TAB_META[key];
          const active = tab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`flex-1 rounded-lg px-2 py-2 text-xs transition sm:text-sm ${
                active ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {t(meta.labelKey)}
            </button>
          );
        })}
      </div>

      {/* All three stay mounted (CSS-hidden, not unmounted) so switching tabs never loses a
          student's in-progress input (sandbox text, sorted items, entered numbers). */}
      <div className={tab === "sets" ? "" : "hidden"}>
        <SetNotationVisualizer />
      </div>
      <div className={tab === "classifier" ? "" : "hidden"}>
        <NumberClassifier />
      </div>
      <div className={tab === "place-value" ? "" : "hidden"}>
        <PlaceValueMatrix />
      </div>
    </div>
  );
}
