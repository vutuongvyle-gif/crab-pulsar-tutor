"use client";

import { useState } from "react";
import { BookOpen, Lightbulb } from "lucide-react";
import MathText from "@/components/MathText";
import type { ExerciseItem } from "@/data/curriculum_exercises";
import { useT } from "@/lib/i18n";

export interface CoreExerciseCardProps {
  variant: "core";
  item: ExerciseItem;
}

export interface ExtraPracticeExerciseCardProps {
  variant: "extra-practice";
  item: ExerciseItem;
  onAskAboutTopic: (prompt: string) => void;
}

export type ExerciseCardProps = CoreExerciseCardProps | ExtraPracticeExerciseCardProps;

/**
 * Builds the client-exercises fallback prompt sent to /api/tutor-chat for an Extra Practice item
 * — these items have no digitized question/answerKey, so this is a topic reference, never a
 * specific question the tutor could check an answer against. Matches the design spec's example:
 * "Help me with Unit 68: Equivalent fractions (1) (Excel Advanced Skills Start Up Maths, p.52)."
 */
function buildExtraPracticePrompt(item: ExerciseItem): string {
  const bookRef = item.bookRef;
  if (!bookRef) return "Help me with this topic.";
  if (!bookRef.unitTitle) {
    // No unit numbering (e.g. "St Math Start Right"): describe the raw exercises label as what
    // it is — a page/exercise-range reference — rather than echoing it as if it were a topic name.
    const pageLabel = bookRef.page != null ? ` on page ${bookRef.page}` : "";
    return `Help me with exercises ${bookRef.exercises}${pageLabel} of ${bookRef.bookTitle}.`;
  }
  const unitLabel =
    bookRef.unitNumber != null ? `Unit ${bookRef.unitNumber}: ${bookRef.unitTitle}` : bookRef.unitTitle;
  const pageLabel = bookRef.page != null ? `, p.${bookRef.page}` : "";
  return `Help me with ${unitLabel} (${bookRef.bookTitle}${pageLabel}).`;
}

export default function ExerciseCard(props: ExerciseCardProps) {
  const t = useT();
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const { item } = props;
  const bookRef = item.bookRef;

  if (props.variant === "extra-practice") {
    // When there's no unitTitle (e.g. "St Math Start Right", which has no unit numbering), show
    // the raw exercises label as what it is — "Exercises N to M" — not a bare string standing in
    // for a topic name. The page number is rendered on its own line below, so it isn't repeated here.
    const unitLabel = bookRef?.unitTitle
      ? bookRef.unitNumber != null
        ? `Unit ${bookRef.unitNumber}: ${bookRef.unitTitle}`
        : bookRef.unitTitle
      : bookRef?.exercises
        ? `Exercises ${bookRef.exercises}`
        : "";

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <BookOpen className="h-3.5 w-3.5" /> {bookRef?.bookTitle ?? t("tutorExtraPracticeReference")}
        </p>
        <p className="mt-2 font-semibold text-slate-800">{unitLabel}</p>
        {bookRef?.page != null && (
          <p className="mt-1 text-sm text-slate-500">
            {t("tutorExtraPracticePage")} {bookRef.page}
          </p>
        )}
        {bookRef?.exercises && bookRef.unitTitle && (
          <p className="mt-0.5 text-sm text-slate-500">{bookRef.exercises}</p>
        )}
        <button
          type="button"
          onClick={() => props.onAskAboutTopic(buildExtraPracticePrompt(item))}
          className="mt-4 flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
        >
          <Lightbulb className="h-4 w-4" /> {t("tutorAskAboutTopic")}
        </button>
      </div>
    );
  }

  const worksheetData = item.worksheetData;
  if (!worksheetData) return null;
  const hints = worksheetData.hints;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      {bookRef && (
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          <BookOpen className="h-3.5 w-3.5" />
          {bookRef.bookTitle}
          {bookRef.unitTitle ? ` · ${bookRef.unitTitle}` : ""}
          {bookRef.page != null ? ` · p.${bookRef.page}` : ""}
        </p>
      )}
      <div className="text-base leading-relaxed text-slate-800">
        <MathText text={worksheetData.questionEn} />
      </div>

      {hints.length > 0 && (
        <div className="mt-4 space-y-2">
          {hints.slice(0, hintsRevealed).map((hint, i) => (
            <div key={i} className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              <span className="mr-1.5 font-semibold">
                {t("tutorHintLabel")} {i + 1}:
              </span>
              <MathText text={hint} />
            </div>
          ))}
          {hintsRevealed < hints.length && (
            <button
              type="button"
              onClick={() => setHintsRevealed((n) => n + 1)}
              className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
            >
              <Lightbulb className="h-3.5 w-3.5" /> {t("tutorHintLabel")} {hintsRevealed + 1}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
