"use client";

import { Trophy } from "lucide-react";
import { useT } from "@/lib/i18n";

/** Progress bar + running score over a lesson's multiple-choice practice items. */
export default function PracticeScore({
  items,
  selected,
}: {
  items: { id: string; correctIndex?: number }[];
  /** Chosen option index per item id. */
  selected: Record<string, number>;
}) {
  const t = useT();
  const total = items.length;
  const answered = items.filter((i) => selected[i.id] !== undefined).length;
  const correct = items.filter((i) => selected[i.id] !== undefined && selected[i.id] === i.correctIndex).length;
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;
  const finished = total > 0 && answered === total;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-700">
        <span>
          {answered}/{total} {t("practiceScoreProgress")}
        </span>
        <span>
          {correct} {t("practiceScoreCorrect")}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answered}
        aria-label={t("practiceScoreProgress")}
        className="h-3 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div className="h-full rounded-full bg-sky-600 transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
      <div aria-live="polite">
        {finished && (
          <p className="mt-3 flex items-center gap-2 text-base font-bold text-emerald-800">
            <Trophy className="h-5 w-5" aria-hidden /> {t("practiceScoreFinal")}: {correct}/{total}
          </p>
        )}
      </div>
    </div>
  );
}
