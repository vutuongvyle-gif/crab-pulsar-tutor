"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Users } from "lucide-react";
import { getLessonsForWeek, LESSONS, MODULES, WEEK_META } from "@/data/curriculum";
import { getWeekDateRange, resolveCurrentWeek } from "@/lib/weeks";
import { useProgressStore } from "@/store/progressStore";
import { useWeekStore } from "@/store/weekStore";
import { useEffectiveParentSettings } from "@/lib/useParentSettings";
import { useRequireActiveStudent } from "@/lib/useActiveStudent";
import { localizeLesson, localizeWeekMeta } from "@/lib/localizeLesson";
import { useLocale, useT } from "@/lib/i18n";
import WeekSelector from "@/components/WeekSelector";
import WeeklyProgressHub from "@/components/WeeklyProgressHub";
import WeeklyReportCard from "@/components/WeeklyReportCard";
import LessonReviewModal from "@/components/LessonReviewModal";

export default function StudentDashboard() {
  const activeStudent = useRequireActiveStudent();
  const attemptsByStudent = useProgressStore((s) => s.attemptsByStudent);
  const { lessonLockOverride } = useEffectiveParentSettings(activeStudent?.id ?? null);
  const locale = useLocale();
  const t = useT();

  const weekRanges = useMemo(
    () => WEEK_META.map((w) => ({ week: w.week, range: getWeekDateRange(getLessonsForWeek(w.week)) })),
    []
  );
  const currentWeek = useMemo(() => resolveCurrentWeek(weekRanges), [weekRanges]);
  const minWeek = WEEK_META[0]?.week ?? 1;

  // Share selectedWeek with Sidebar so both panes stay in sync when browsing weeks.
  const storeSelectedWeek = useWeekStore((s) => s.selectedWeek);
  const setStoreSelectedWeek = useWeekStore((s) => s.setSelectedWeek);
  const selectedWeek = Math.min(currentWeek, Math.max(minWeek, storeSelectedWeek));
  const [reviewLessonId, setReviewLessonId] = useState<string | null>(null);

  const weekMeta = WEEK_META.find((w) => w.week === selectedWeek);
  const lessons = getLessonsForWeek(selectedWeek);
  const localizedLessons = useMemo(() => lessons.map((l) => localizeLesson(l, locale)), [lessons, locale]);
  const localizedWeekMeta = weekMeta ? localizeWeekMeta(weekMeta, locale) : undefined;

  function changeWeek(week: number) {
    setStoreSelectedWeek(Math.min(currentWeek, Math.max(minWeek, week)));
  }

  // One ready lesson per Maths module (see data/curriculum.ts's Lesson.moduleId) — modules without
  // a written lesson yet render as a locked "Coming soon" card instead of a dead link.
  const moduleLessonById = useMemo(() => {
    const map = new Map<string, (typeof LESSONS)[number]>();
    for (const lesson of LESSONS) {
      if (lesson.moduleId) map.set(lesson.moduleId, lesson);
    }
    return map;
  }, []);

  if (!activeStudent) return null;

  const attempts = attemptsByStudent[activeStudent.id] ?? [];
  const completedIds = new Set(attempts.map((a) => a.lessonId));
  const completedCount = lessons.filter((l) => completedIds.has(l.id)).length;
  const reviewAttempt = reviewLessonId ? attempts.find((a) => a.lessonId === reviewLessonId) : undefined;

  return (
    <div className="mx-auto max-w-5xl">
      <section className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">Crab Pulsar Tutor</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            {locale === "vi" ? "Xin chào" : "Kia ora"}, {activeStudent.name}! {activeStudent.avatar}
          </h1>
          <p className="mt-1 text-sm font-medium italic text-slate-500">
            Auckland Mind, Global Edge — {activeStudent.gradeLevel} {t("studentSlogan")}
          </p>
        </div>
        <Link
          href="/"
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50"
        >
          <Users className="h-3.5 w-3.5" /> {t("studentSwitchStudent")}
        </Link>
      </section>

      <section className="mb-6">
        <WeekSelector
          weeks={WEEK_META}
          selectedWeek={selectedWeek}
          currentWeek={currentWeek}
          onChange={changeWeek}
          completedCount={completedCount}
          totalLessons={lessons.length}
        />
      </section>

      {lessons.length === 0 || !weekMeta || !localizedWeekMeta ? (
        <section className="mb-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          {t("weekWord")} {selectedWeek} {t("studentWeekContentMissing")}
        </section>
      ) : (
        <>
          <section className="mb-6">
            <WeeklyProgressHub
              weekTitle={localizedWeekMeta.title}
              weekTheme={localizedWeekMeta.theme}
              lessons={localizedLessons}
              attempts={attempts}
              isCurrentWeek={selectedWeek === currentWeek}
              lockOverride={lessonLockOverride}
              onReview={setReviewLessonId}
            />
          </section>

          <section className="mb-10">
            <WeeklyReportCard
              studentId={activeStudent.id}
              studentName={activeStudent.name}
              gradeLevel={activeStudent.gradeLevel}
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
        <h2 className="mb-3 text-lg font-bold text-slate-800">{t("studentMathsModules")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => {
            const lesson = moduleLessonById.get(module.id);
            const clickable = Boolean(lesson && lesson.status === "ready");

            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Module {module.order}</span>
                  {!clickable && <Lock className="h-3.5 w-3.5 text-slate-300" />}
                </div>
                <p className="mt-1 font-semibold text-slate-800">{module.name}</p>
                <p className="text-xs text-slate-400">{module.vietnameseName}</p>
                <p className="mt-2 text-sm text-slate-600">{module.description}</p>
                <p className="mt-2 text-[11px] font-medium text-sky-600">{module.nzLevel}</p>
                {clickable ? (
                  <span className="mt-3 flex items-center gap-1 text-sm font-semibold text-cyan-600 group-hover:text-cyan-700">
                    {t("modulesOpenLesson")} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  <span className="mt-3 inline-block text-[11px] font-medium text-slate-400">{t("hubComingSoon")}</span>
                )}
              </>
            );

            if (!clickable || !lesson) {
              return (
                <div key={module.id} className="rounded-2xl border border-slate-200 bg-white p-4 opacity-70 shadow-sm">
                  {body}
                </div>
              );
            }

            return (
              <Link
                key={module.id}
                href={`/lesson/${lesson.id}`}
                onClick={() => changeWeek(lesson.week)}
                className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md"
              >
                {body}
              </Link>
            );
          })}
        </div>
      </section>

      {reviewLessonId && (
        <LessonReviewModal
          studentId={activeStudent.id}
          lessonId={reviewLessonId}
          attempt={reviewAttempt}
          onClose={() => setReviewLessonId(null)}
        />
      )}
    </div>
  );
}
