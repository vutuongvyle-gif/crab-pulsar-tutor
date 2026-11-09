"use client";

import { useState } from "react";
import { CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import MathText from "./MathText";
import LessonFigure from "./lesson/LessonFigure";
import { useT } from "@/lib/i18n";
import type { MultipleChoiceItem } from "@/types/curriculum";

export default function MultipleChoiceCard({
  item,
  index,
  total,
  onAnswered,
  initialSelected,
  solution,
  wrongAnswerNote,
}: {
  item: MultipleChoiceItem;
  index: number;
  total: number;
  onAnswered: (correct: boolean, optionIndex: number) => void;
  /** Restores a previously chosen answer (resume after a disconnect) — shown revealed, without re-firing onAnswered. */
  initialSelected?: number;
  /** Worked solution, offered behind a button once the student has answered. */
  solution?: string;
  /** Why the wrong options fail — shown only after a wrong answer. */
  wrongAnswerNote?: string;
}) {
  const [selected, setSelected] = useState<number | null>(initialSelected ?? null);
  const [hintShown, setHintShown] = useState(false);
  const [solutionShown, setSolutionShown] = useState(false);
  const t = useT();

  function choose(optionIndex: number) {
    if (selected !== null) return;
    setSelected(optionIndex);
    onAnswered(optionIndex === item.correctIndex, optionIndex);
  }

  const revealed = selected !== null;
  const isRight = selected === item.correctIndex;
  // Multi-line prompts (e.g. a list of options to compare) keep their line breaks; code blocks
  // are left to MathText, which already lays them out.
  const promptLines = item.prompt.includes("\n") && !item.prompt.includes("```") ? item.prompt.split("\n") : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-sky-600">
        {t("quizQuestionOf")} {index + 1} {t("quizOf")} {total}
      </p>
      <div className="mb-4 text-base font-medium text-slate-800">
        {promptLines ? (
          promptLines.map((line, i) => (
            <span key={i} className="block">
              <MathText text={line} />
            </span>
          ))
        ) : (
          <MathText text={item.prompt} />
        )}
      </div>
      {item.image && <LessonFigure image={item.image} className="mb-4 max-w-xl" />}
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
              className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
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
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium text-slate-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${style}`}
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
      {/* Always mounted so screen readers announce the feedback the moment it appears. */}
      <div aria-live="polite">
        {revealed && (
          <div className="mt-4 rounded-xl bg-sky-50 p-4 text-sm text-sky-900">
            <p className={item.explanation ? "mb-1 font-semibold" : "font-semibold"}>
              {isRight ? t("quizCorrect") : t("quizIncorrect")}
            </p>
            {item.explanation && <MathText text={item.explanation} />}
            {!isRight && wrongAnswerNote && (
              <div className="mt-3 rounded-lg bg-white/70 p-3 text-slate-800">
                <p className="mb-1 font-semibold">{t("mcWhyOthersWrong")}</p>
                <MathText text={wrongAnswerNote} />
              </div>
            )}
          </div>
        )}
      </div>
      {revealed && solution && (
        <div className="mt-3">
          <button
            type="button"
            aria-expanded={solutionShown}
            onClick={() => setSolutionShown((v) => !v)}
            className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            {solutionShown ? t("mcHideSolution") : t("mcShowSolution")}
          </button>
          {solutionShown && (
            <div className="mt-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
              <p className="mb-1 font-semibold">{t("mcSolutionLabel")}</p>
              <MathText text={solution} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
