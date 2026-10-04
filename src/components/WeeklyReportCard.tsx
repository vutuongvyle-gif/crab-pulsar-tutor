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
      if (!res.ok || !data.success || !data.badge || !data.strengths || !data.focusArea) {
        setError(data.error ?? "Couldn't generate the report card right now.");
        return;
      }
      setCard(studentId, {
        week,
        badge: data.badge,
        strengths: data.strengths,
        focusArea: data.focusArea,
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
    <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5">
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-violet-600">
        <Sparkles className="h-3.5 w-3.5" /> Pulsar Weekly Report Card
      </p>

      {cached ? (
        <div className="mt-2 space-y-3">
          <div className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-amber-500" />
            <p className="text-lg font-bold text-slate-900">{cached.badge}</p>
          </div>
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Strengths:</span> {cached.strengths}
          </p>
          <p className="flex items-start gap-1.5 text-sm text-slate-700">
            <Target className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
            <span>
              <span className="font-semibold">Focus for next week:</span> {cached.focusArea}
            </span>
          </p>
          <button
            type="button"
            onClick={generate}
            disabled={generating}
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-800 disabled:opacity-50"
          >
            {generating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {generating ? "Regenerating..." : "Regenerate with latest progress"}
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-sm text-slate-600">Get an AI-generated evaluation of your week so far.</p>
          <button
            type="button"
            onClick={generate}
            disabled={generating}
            className="mt-3 flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {generating && <Loader2 className="h-4 w-4 animate-spin" />}
            Generate This Week&apos;s Report Card
          </button>
        </div>
      )}
      {error && <p className="mt-2 text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}
