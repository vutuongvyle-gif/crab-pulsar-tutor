"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import MathText from "./MathText";
import { useT } from "@/lib/i18n";
import { answersMatch } from "@/lib/gradedAnswer";
import type { ExerciseItem } from "@/data/curriculum_exercises";

/** A bank exercise moved into the interactive Practice stage (see LessonSession.tsx) — same
 *  answer-box style as TextAnswerField, plus a Check Answer button that grades against the
 *  exercise's answerKey and reveals the explanation only when the answer is wrong. */
export default function GradedExerciseField({
  item,
  index,
  initial,
  onChange,
}: {
  item: ExerciseItem;
  index: number;
  /** Restored typed value / check result (resume after a disconnect). */
  initial?: { value: string; result: "correct" | "incorrect" | null };
  onChange?: (state: { value: string; result: "correct" | "incorrect" | null }) => void;
}) {
  const t = useT();
  const data = item.worksheetData!;
  const [value, setValue] = useState(initial?.value ?? "");
  const [result, setResult] = useState<"correct" | "incorrect" | null>(initial?.result ?? null);
  const inputId = `graded-answer-${item.id}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-slate-800">
        <span className="mr-1.5 text-slate-400">{index + 1}.</span>
        <MathText text={data.questionEn} />
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setResult(null);
            onChange?.({ value: e.target.value, result: null });
          }}
          placeholder={t("answerPlaceholder")}
          className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
        />
        <button
          type="button"
          onClick={() => {
            const next = answersMatch(data.answerKey, value) ? "correct" : "incorrect";
            setResult(next);
            onChange?.({ value, result: next });
          }}
          disabled={value.trim().length === 0}
          className="shrink-0 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-40"
        >
          {t("checkAnswer")}
        </button>
      </div>
      {result && (
        <div className={`mt-3 rounded-lg p-3 text-sm ${result === "correct" ? "bg-green-50 text-green-900" : "bg-sky-50 text-sky-900"}`}>
          <p className="mb-1 flex items-center gap-1.5 font-semibold">
            {result === "correct" ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> {t("quizCorrect")}
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" /> {t("quizIncorrect")}
              </>
            )}
          </p>
          {result === "incorrect" && <MathText text={data.explanationEn} />}
        </div>
      )}
    </div>
  );
}
