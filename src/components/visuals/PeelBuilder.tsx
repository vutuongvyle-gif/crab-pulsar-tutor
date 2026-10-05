"use client";

import { useRef, useState } from "react";
import { Hammer, Layers } from "lucide-react";
import { useT, type DictionaryKey } from "@/lib/i18n";

type PeelKey = "point" | "evidence" | "explanation" | "link";

const ORDER: PeelKey[] = ["point", "evidence", "explanation", "link"];

/**
 * UI chrome (labels, hints, placeholders) follows the global Language Switcher like every other
 * interactive visual in the app — but the English writing content itself (EXAMPLES below, the
 * sentence starters, and whatever the student types) intentionally stays English-only, since this
 * is an English-subject lesson and translating the actual writing samples/scaffolds would defeat
 * the point of the exercise.
 */
const PEEL_META: Record<
  PeelKey,
  {
    letter: string;
    labelKey: DictionaryKey;
    hintKey: DictionaryKey;
    placeholderKey: DictionaryKey;
    previewEmptyKey: DictionaryKey;
    bg: string;
    border: string;
    text: string;
    chip: string;
    starters: string[];
  }
> = {
  point: {
    letter: "P",
    labelKey: "peelLabelPoint",
    hintKey: "peelHintPoint",
    placeholderKey: "peelPlaceholderPoint",
    previewEmptyKey: "peelPreviewEmptyPoint",
    bg: "bg-emerald-50",
    border: "border-emerald-400",
    text: "text-emerald-900",
    chip: "bg-emerald-600",
    starters: [
      "I believe that...",
      "One of the most important ideas is...",
      "It is clear that...",
      "Many people argue that...",
    ],
  },
  evidence: {
    letter: "E",
    labelKey: "peelLabelEvidence",
    hintKey: "peelHintEvidence",
    placeholderKey: "peelPlaceholderEvidence",
    previewEmptyKey: "peelPreviewEmptyEvidence",
    bg: "bg-sky-50",
    border: "border-sky-400",
    text: "text-sky-900",
    chip: "bg-sky-600",
    starters: [
      "According to the text,...",
      "For instance, the author states...",
      "This is proven when...",
      "Research shows that...",
    ],
  },
  explanation: {
    letter: "E",
    labelKey: "peelLabelExplanation",
    hintKey: "peelHintExplanation",
    placeholderKey: "peelPlaceholderExplanation",
    previewEmptyKey: "peelPreviewEmptyExplanation",
    bg: "bg-amber-50",
    border: "border-amber-400",
    text: "text-amber-900",
    chip: "bg-amber-600",
    starters: [
      "This shows that...",
      "This means that...",
      "This proves the point because...",
      "In other words,...",
    ],
  },
  link: {
    letter: "L",
    labelKey: "peelLabelLink",
    hintKey: "peelHintLink",
    placeholderKey: "peelPlaceholderLink",
    previewEmptyKey: "peelPreviewEmptyLink",
    bg: "bg-purple-50",
    border: "border-purple-400",
    text: "text-purple-900",
    chip: "bg-purple-600",
    starters: ["Overall,...", "In conclusion,...", "This is why...", "Therefore,..."],
  },
};

const EXAMPLES = {
  camping: {
    labelKey: "peelExampleCampingLabel" as DictionaryKey,
    sublabelKey: "peelExampleCampingSublabel" as DictionaryKey,
    emoji: "🏕️",
    point: "Going camping with my family is my favourite way to spend a weekend.",
    evidence:
      "Last summer, we pitched our tent next to a lake and I caught my first fish within twenty minutes.",
    explanation:
      "This shows that camping lets you try exciting new things that you'd never get to do at home.",
    link: "That's why, whenever I have a free weekend, camping is always my first choice.",
  },
  mars: {
    labelKey: "peelExampleMarsLabel" as DictionaryKey,
    sublabelKey: "peelExampleMarsSublabel" as DictionaryKey,
    emoji: "🚀",
    point:
      "Sending humans to Mars would represent one of the greatest achievements in the history of space exploration.",
    evidence:
      "According to NASA, a crewed Mars mission could gather soil samples that may reveal whether microbial life once existed on the planet.",
    explanation:
      "This demonstrates that a human mission could answer scientific questions that robotic rovers alone cannot, because astronauts can adapt their research in real time.",
    link: "Therefore, despite the enormous cost and risk, a Mars expedition is a goal worth pursuing.",
  },
} as const;

type ExampleKey = keyof typeof EXAMPLES;

function PeelStack({
  values,
  assembled,
  emptyText,
}: {
  values: Record<PeelKey, string>;
  assembled: boolean;
  emptyText?: (key: PeelKey) => string;
}) {
  return (
    <div className={assembled ? "overflow-hidden rounded-2xl" : "space-y-1.5"}>
      {ORDER.map((key) => {
        const meta = PEEL_META[key];
        const text = values[key];
        const isEmpty = text.trim().length === 0;
        return (
          <div
            key={key}
            className={`border-2 ${meta.border} ${meta.bg} px-4 py-3 transition-all duration-500 ease-out ${
              assembled ? "rounded-none border-x-0 border-t-0 first:rounded-t-2xl first:border-t-2 last:rounded-b-2xl" : "rounded-2xl"
            }`}
          >
            <span
              className={`mr-2 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full align-middle text-[10px] font-bold text-white ${meta.chip}`}
            >
              {meta.letter}
            </span>
            <span className={`text-sm leading-relaxed ${isEmpty ? "italic text-slate-400" : meta.text}`}>
              {isEmpty ? emptyText?.(key) ?? "" : text}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ExampleBreakdown() {
  const t = useT();
  const [exampleKey, setExampleKey] = useState<ExampleKey>("camping");
  const [assembled, setAssembled] = useState(false);
  const example = EXAMPLES[exampleKey];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(EXAMPLES) as ExampleKey[]).map((key) => {
          const ex = EXAMPLES[key];
          const active = exampleKey === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setExampleKey(key)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active ? "border-slate-800 bg-slate-800 text-white" : "border-slate-200 text-slate-600 hover:border-slate-400"
              }`}
            >
              {ex.emoji} {t(ex.labelKey)} <span className="font-normal opacity-70">· {t(ex.sublabelKey)}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setAssembled((a) => !a)}
          className="ml-auto flex items-center gap-1.5 rounded-full border border-sky-400 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100"
        >
          {assembled ? <Layers className="h-3.5 w-3.5" /> : <Hammer className="h-3.5 w-3.5" />}
          {assembled ? t("peelDeconstruct") : t("peelAssemble")}
        </button>
      </div>

      <PeelStack
        values={{
          point: example.point,
          evidence: example.evidence,
          explanation: example.explanation,
          link: example.link,
        }}
        assembled={assembled}
      />

      <p className="text-xs text-slate-400">{assembled ? t("peelAssembledHint") : t("peelDeconstructedHint")}</p>
    </div>
  );
}

function SandboxBuilder() {
  const t = useT();
  const [draft, setDraft] = useState<Record<PeelKey, string>>({
    point: "",
    evidence: "",
    explanation: "",
    link: "",
  });
  const textareaRefs = useRef<Record<PeelKey, HTMLTextAreaElement | null>>({
    point: null,
    evidence: null,
    explanation: null,
    link: null,
  });

  function insertStarter(key: PeelKey, starter: string) {
    const el = textareaRefs.current[key];
    const current = draft[key];

    if (!el) {
      setDraft((d) => ({ ...d, [key]: current ? `${current} ${starter} ` : `${starter} ` }));
      return;
    }

    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const next = `${current.slice(0, start)}${starter} ${current.slice(end)}`;
    setDraft((d) => ({ ...d, [key]: next }));

    requestAnimationFrame(() => {
      el.focus();
      const pos = start + starter.length + 1;
      el.setSelectionRange(pos, pos);
    });
  }

  const paragraph = ORDER.map((key) => draft[key].trim())
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3">
        {ORDER.map((key) => {
          const meta = PEEL_META[key];
          return (
            <div key={key} className={`rounded-xl border-2 ${meta.border} ${meta.bg} p-3`}>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label htmlFor={`peel-${key}`} className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
                  <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white ${meta.chip}`}>
                    {meta.letter}
                  </span>
                  {t(meta.labelKey)}
                </label>
                <select
                  aria-label={t("peelInsertStarterAria")}
                  className="rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[11px] text-slate-500 outline-none focus:border-slate-400"
                  value=""
                  onChange={(e) => {
                    if (e.target.value) insertStarter(key, e.target.value);
                    e.target.value = "";
                  }}
                >
                  <option value="">{t("peelSentenceStarterLabel")}</option>
                  {meta.starters.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <p className="mb-1.5 text-[11px] italic text-slate-500">{t(meta.hintKey)}</p>
              <textarea
                id={`peel-${key}`}
                ref={(el) => {
                  textareaRefs.current[key] = el;
                }}
                value={draft[key]}
                onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
                rows={3}
                placeholder={t(meta.placeholderKey)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-800 outline-none transition focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
              />
            </div>
          );
        })}
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t("peelLivePreview")}</p>
        <PeelStack values={draft} assembled={false} emptyText={(key) => t(PEEL_META[key].previewEmptyKey)} />

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{t("peelAssembledParagraph")}</p>
          <p className="text-sm leading-relaxed text-slate-700">
            {paragraph || <span className="italic text-slate-400">{t("peelStartWritingHint")}</span>}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Interactive PEEL (Point / Evidence / Explain / Link) paragraph builder — see PeelBuilderVisual. */
export default function PeelBuilder() {
  const t = useT();
  const [mode, setMode] = useState<"explore" | "build">("explore");

  return (
    <div className="space-y-4">
      <div className="flex gap-2 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setMode("explore")}
          className={`flex-1 rounded-lg px-3 py-2 transition ${
            mode === "explore" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
          }`}
        >
          {t("peelTabExplore")}
        </button>
        <button
          type="button"
          onClick={() => setMode("build")}
          className={`flex-1 rounded-lg px-3 py-2 transition ${
            mode === "build" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
          }`}
        >
          {t("peelTabBuild")}
        </button>
      </div>

      {mode === "explore" ? <ExampleBreakdown /> : <SandboxBuilder />}
    </div>
  );
}
