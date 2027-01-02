"use client";

import { useState } from "react";
import { Loader2, Medal, Sparkles, Target } from "lucide-react";
import { useProgressStore } from "@/store/progressStore";
import { attemptsInRange, computeWeeklyXP, getWeekDateRange } from "@/lib/weeks";
import type { Lesson } from "@/types/curriculum";
import type { LessonAttempt } from "@/types/progress";
import type { WeeklySummaryResponseBody } from "@/types/weekly";

export default function WeeklyReportCard({
  studentId,
  studentName,
  gradeLevel,
  week,
  weekTitle,
  weekTheme,
  lessons,
  attempts,
}: {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  week: number;
  weekTitle: string;
  weekTheme: string;
  lessons: Lesson[];
  attempts: LessonAttempt[];
}) {
  const cached = useProgressStore((s) => s.weeklyReportCardsByStudent[studentId]?.[week]);
  const setCard = useProgressStore((s) => s.setWeeklyReportCard);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const range = getWeekDateRange(lessons);
  const weekAttempts = attemptsInRange(attempts, range);
  const completedLessonIds = new Set(weekAttempts.map((a) => a.lessonId));
  const completedCount = lessons.filter((l) => completedLessonIds.has(l.id)).length;
  const totalXP = computeWeeklyXP(attempts, range);

  async function generate() {
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/weekly-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          studentName,
          gradeLevel,
          week,
          weekTitle,
          weekTheme,
          weekStartISO: range.startISO,
          completedCount,
          totalCount: lessons.length,
          totalXP,
          days: weekAttempts.map((a) => ({
            day: lessons.find((l) => l.id === a.lessonId)?.day ?? "",
            topic: a.topic,
            subject: a.subject,
            quiz: a.quiz,
            flashcardsReviewed: a.flashcardsReviewed,
            durationMinutes: a.durationMinutes,
          })),
        }),
      });
      const data: WeeklySummaryResponseBody = await res.json();
      if (!res.ok || !data.success || !data.pulsarBadge || !data.summaryEn || !data.summaryVi) {
        setError(data.error ?? "Couldn't generate the report card right now.");
        return;
      }
      setCard(studentId, {
        week,
        pulsarBadge: data.pulsarBadge,
        summaryEn: data.summaryEn,
        summaryVi: data.summaryVi,
        masteryScore: data.masteryScore ?? 0,
        generatedAtISO: new Date().toISOString(),
      });
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setGenerating(false);
    }
  }

  if (completedCount === 0) return null;

  return (
    <div className="surface-card rounded-2xl p-5">
      <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-violet-600 dark:text-violet-400">
        <Sparkles className="h-3.5 w-3.5" /> Pulsar Weekly Report Card
      </p>

      {cached ? (
        <div className="mt-2 space-y-3">
          <div className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-amber-500 dark:text-amber-400" />
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100">{cached.pulsarBadge}</p>
            <span className="ml-auto rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              Mastery {cached.masteryScore}%
            </span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300">{cached.summaryEn}</p>
          <details className="rounded-xl border border-slate-200/80 bg-white/60 p-3 dark:border-slate-800 dark:bg-slate-900/60">
            <summary className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400">
              <Target className="h-3.5 w-3.5" /> Đánh giá chi tiết (Tiếng Việt)
            </summary>
            <p className="mt-2 text-sm italic text-slate-700 dark:text-slate-300">{cached.summaryVi}</p>
          </details>
          <button
            type="button"
            onClick={generate}
            disabled={generating}
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-800 disabled:opacity-50 dark:text-violet-400 dark:hover:text-violet-300"
          >
            {generating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {generating ? "Regenerating..." : "Regenerate with latest progress"}
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">Get an AI-generated evaluation of your week so far.</p>
          <button
            type="button"
            onClick={generate}
            disabled={generating}
            className="mt-3 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {generating && <Loader2 className="h-4 w-4 animate-spin" />}
            Generate This Week&apos;s Report Card
          </button>
        </div>
      )}
      {error && <p className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}
