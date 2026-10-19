"use client";

import { useState } from "react";
import { CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import MathText from "./MathText";
import { useT } from "@/lib/i18n";
import type { MultipleChoiceItem } from "@/types/curriculum";

export default function MultipleChoiceCard({
  item,
  index,
  total,
  onAnswered,
  initialSelected,
}: {
  item: MultipleChoiceItem;
  index: number;
  total: number;
  onAnswered: (correct: boolean, optionIndex: number) => void;
  /** Restores a previously chosen answer (resume after a disconnect) — shown revealed, without re-firing onAnswered. */
  initialSelected?: number;
}) {
  const [selected, setSelected] = useState<number | null>(initialSelected ?? null);
  const [hintShown, setHintShown] = useState(false);
  const t = useT();

  function choose(optionIndex: number) {
    if (selected !== null) return;
    setSelected(optionIndex);
    onAnswered(optionIndex === item.correctIndex, optionIndex);
  }

  const revealed = selected !== null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-sky-600">
        {t("quizQuestionOf")} {index + 1} {t("quizOf")} {total}
      </p>
      <div className="mb-4 text-base font-medium text-slate-800">
        <MathText text={item.prompt} />
      </div>
      {item.hint && !revealed && (
        <div className="mb-4">
          {hintShown ? (
            <div className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              <span className="mr-1.5 font-semibold">{t("tutorHintLabel")}:</span>
              <MathText text={item.hint} />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setHintShown(true)}
              className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
            >
              <Lightbulb className="h-3.5 w-3.5" /> {t("tutorHintLabel")}
            </button>
          )}
        </div>
      )}
      <div className="grid gap-2">
        {item.options.map((option, i) => {
          const isCorrect = i === item.correctIndex;
          const isSelected = i === selected;
          let style = "border-slate-200 bg-slate-50 hover:border-sky-300 hover:bg-sky-50";
          if (revealed && isCorrect) {
            style = "border-green-400 bg-green-50";
          } else if (revealed && isSelected && !isCorrect) {
            style = "border-red-400 bg-red-50";
          } else if (revealed) {
            style = "border-slate-200 bg-slate-50 opacity-60";
          }
          return (
            <button
              key={i}
              type="button"
              disabled={revealed}
              onClick={() => choose(i)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium text-slate-700 transition ${style}`}
            >
              <span>
                <MathText text={option} />
              </span>
              {revealed && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />}
              {revealed && isSelected && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-red-500" />}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="mt-4 rounded-xl bg-sky-50 p-4 text-sm text-sky-900">
          <p className="mb-1 font-semibold">
            {selected === item.correctIndex ? t("quizCorrect") : t("quizIncorrect")}
          </p>
          <MathText text={item.explanation} />
        </div>
      )}
    </div>
  );
}
