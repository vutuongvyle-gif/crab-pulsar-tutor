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

  const progressPercent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-5xl">
      {/* Compact Mission Status Bar */}
      <div className="surface-card mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-700 dark:text-sky-300">
            {t("weekWord")} {selectedWeek}
          </span>
          {localizedWeekMeta && (
            <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
              · {localizedWeekMeta.title}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-500 dark:bg-sky-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            {completedCount}/{lessons.length}
          </span>
        </div>
      </div>

      <section className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Crab Pulsar Tutor
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-slate-950 dark:text-slate-50 sm:text-3xl">
            {locale === "vi" ? "Xin chào" : "Kia ora"}, {activeStudent.name} {activeStudent.avatar}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {activeStudent.gradeLevel} · {t("studentSlogan")}
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-xs font-medium text-slate-700 backdrop-blur-md transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-900"
        >
          <Users className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" /> {t("studentSwitchStudent")}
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
        <section className="surface-card mb-10 rounded-2xl border-dashed p-6 text-center text-sm text-slate-500 dark:text-slate-400">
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
        <h2 className="mb-3 text-base font-semibold tracking-tight text-slate-950 dark:text-slate-100">
          {t("studentMathsModules")}
        </h2>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => {
            const lesson = moduleLessonById.get(module.id);
            const clickable = Boolean(lesson && lesson.status === "ready");

            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Module {module.order}
                  </span>
                  {!clickable ? (
                    <Lock className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
                  ) : (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-1 dark:ring-inset dark:ring-emerald-400/25">
                      {locale === "vi" ? "Sẵn sàng" : "Ready"}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-semibold tracking-tight text-slate-950 dark:text-slate-100">{module.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{module.vietnameseName}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{module.description}</p>
                <p className="mt-2.5 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {module.nzLevel}
                </p>
                {clickable ? (
                  <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-sky-700 dark:text-sky-300 dark:group-hover:text-sky-200">
                    {t("modulesOpenLesson")}{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                ) : (
                  <span className="mt-3 inline-block text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    {t("hubComingSoon")}
                  </span>
                )}
              </>
            );

            if (!clickable || !lesson) {
              return (
                <div key={module.id} className="surface-card rounded-2xl p-5 opacity-70">
                  {body}
                </div>
              );
            }

            return (
              <Link
                key={module.id}
                href={`/lesson/${lesson.id}`}
                onClick={() => changeWeek(lesson.week)}
                className="surface-card surface-card-hover group flex flex-col rounded-2xl p-5"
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
