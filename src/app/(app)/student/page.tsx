"use client";

import { useMemo, useState } from "react";
import { getLessonsForWeek, MODULES, WEEK_META } from "@/data/curriculum";
import { getWeekDateRange, resolveCurrentWeek } from "@/lib/weeks";
import { useProgressStore } from "@/store/progressStore";
import { useEffectiveParentSettings } from "@/lib/useParentSettings";
import WeekSelector from "@/components/WeekSelector";
import WeeklyProgressHub from "@/components/WeeklyProgressHub";
import WeeklyReportCard from "@/components/WeeklyReportCard";
import LessonReviewModal from "@/components/LessonReviewModal";

export default function StudentDashboard() {
  const attempts = useProgressStore((s) => s.attempts);
  const { lessonLockOverride } = useEffectiveParentSettings();

  const weekRanges = useMemo(
    () => WEEK_META.map((w) => ({ week: w.week, range: getWeekDateRange(getLessonsForWeek(w.week)) })),
    []
  );
  const currentWeek = useMemo(() => resolveCurrentWeek(weekRanges), [weekRanges]);
  const minWeek = WEEK_META[0]?.week ?? 1;

  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const [reviewLessonId, setReviewLessonId] = useState<string | null>(null);

  const weekMeta = WEEK_META.find((w) => w.week === selectedWeek);
  const lessons = getLessonsForWeek(selectedWeek);

  function changeWeek(week: number) {
    setSelectedWeek(Math.min(currentWeek, Math.max(minWeek, week)));
  }

  const reviewAttempt = reviewLessonId ? attempts.find((a) => a.lessonId === reviewLessonId) : undefined;

  return (
    <div className="mx-auto max-w-5xl">
      <section className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">Crab Pulsar Tutor</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Kia ora, Steve! 👋</h1>
        <p className="mt-1 text-sm font-medium italic text-slate-500">
          Auckland Mind, Global Edge — Year 7 Dual-Curriculum Quest
        </p>
      </section>

      <section className="mb-6">
        <WeekSelector weeks={WEEK_META} selectedWeek={selectedWeek} currentWeek={currentWeek} onChange={changeWeek} />
      </section>

      {lessons.length === 0 || !weekMeta ? (
        <section className="mb-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          Week {selectedWeek}&apos;s content hasn&apos;t been written yet — check back soon!
        </section>
      ) : (
        <>
          <section className="mb-6">
            <WeeklyProgressHub
              weekTitle={weekMeta.title}
              weekTheme={weekMeta.theme}
              lessons={lessons}
              attempts={attempts}
              isCurrentWeek={selectedWeek === currentWeek}
              lockOverride={lessonLockOverride}
              onReview={setReviewLessonId}
            />
          </section>

          <section className="mb-10">
            <WeeklyReportCard
              week={selectedWeek}
              weekTitle={weekMeta.title}
              weekTheme={weekMeta.theme}
              lessons={lessons}
              attempts={attempts}
            />
          </section>
        </>
      )}

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">Maths Modules (Vietnam Grade 6 + NZ pacing)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => (
            <div key={module.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold text-slate-400">Module {module.order}</span>
              <p className="mt-1 font-semibold text-slate-800">{module.name}</p>
              <p className="text-xs text-slate-400">{module.vietnameseName}</p>
              <p className="mt-2 text-sm text-slate-600">{module.description}</p>
              <p className="mt-2 text-[11px] font-medium text-sky-600">{module.nzLevel}</p>
            </div>
          ))}
        </div>
      </section>

      {reviewLessonId && (
        <LessonReviewModal lessonId={reviewLessonId} attempt={reviewAttempt} onClose={() => setReviewLessonId(null)} />
      )}
    </div>
  );
}
