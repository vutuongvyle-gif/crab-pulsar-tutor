"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { computeWeekStatus } from "@/lib/weeks";
import { localizeWeekMeta } from "@/lib/localizeLesson";
import { useLocale, useT, type DictionaryKey } from "@/lib/i18n";
import type { WeekMeta } from "@/types/curriculum";

const STATUS_LABEL_KEY: Record<"completed" | "in-progress" | "not-started" | "current" | "locked" | "preview", DictionaryKey> = {
  completed: "weekCompleted",
  "in-progress": "weekInProgress",
  "not-started": "weekNotStarted",
  current: "weekCurrent",
  locked: "weekLocked",
  preview: "weekPreview",
};
const STATUS_CLASS = {
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "in-progress": "bg-amber-50 text-amber-700 border-amber-200",
  "not-started": "bg-slate-100 text-slate-600 border-slate-200",
  current: "bg-sky-50 text-sky-700 border-sky-200",
  locked: "bg-slate-100 text-slate-400 border-slate-200",
  preview: "bg-violet-50 text-violet-700 border-violet-200",
} as const;

export default function WeekSelector({
  weeks,
  selectedWeek,
  currentWeek,
  onChange,
  maxWeek,
  previewMode,
  completedCount,
  totalLessons,
}: {
  weeks: WeekMeta[];
  selectedWeek: number;
  currentWeek: number;
  onChange: (week: number) => void;
  /**
   * Optional upper bound for navigation. Defaults to `currentWeek` (the student-facing lock).
   * The parent/teacher portal passes the last seeded week so every seeded week can be inspected.
   */
  maxWeek?: number;
  /**
   * When true, the status badge always reads "Preview" instead of Completed/Current/Locked.
   * Used by the parent portal's Admin View, where no student progression applies.
   */
  previewMode?: boolean;
  /** Actual number of lessons completed by the active student in `selectedWeek`. */
  completedCount?: number;
  /** Total lessons in `selectedWeek`. */
  totalLessons?: number;
}) {
  const locale = useLocale();
  const t = useT();
  const minWeek = weeks[0]?.week ?? 1;
  const upperBound = maxWeek ?? currentWeek;
  const meta = weeks.find((w) => w.week === selectedWeek);
  const progress =
    completedCount !== undefined && totalLessons !== undefined
      ? { completedCount, totalCount: totalLessons }
      : undefined;
  const status = previewMode ? "preview" : computeWeekStatus(selectedWeek, currentWeek, progress);

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3">
      <button
        type="button"
        onClick={() => onChange(selectedWeek - 1)}
        disabled={selectedWeek <= minWeek}
        aria-label="Previous week"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="text-center">
        <p className="text-sm font-bold text-slate-800">
          {t("weekWord")} {selectedWeek}
          {meta ? ` — ${localizeWeekMeta(meta, locale).title}` : ""}
        </p>
        <span
          className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${STATUS_CLASS[status]}`}
        >
          {t(STATUS_LABEL_KEY[status])}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onChange(selectedWeek + 1)}
        disabled={selectedWeek >= upperBound}
        aria-label="Next week"
        title={selectedWeek >= upperBound ? "Next week unlocks once this week is underway" : undefined}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
