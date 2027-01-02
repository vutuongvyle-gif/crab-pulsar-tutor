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
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">Crab Pulsar Tutor</p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-[-0.025em] text-neutral-950 sm:text-3xl">
            {locale === "vi" ? "Xin chào" : "Kia ora"}, {activeStudent.name} {activeStudent.avatar}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {activeStudent.gradeLevel} · {t("studentSlogan")}
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-700 shadow-2xs transition hover:border-neutral-300 hover:bg-neutral-50"
        >
          <Users className="h-3.5 w-3.5 text-neutral-500" /> {t("studentSwitchStudent")}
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
        <section className="mb-10 rounded-2xl border border-dashed border-neutral-300 bg-white p-6 text-center text-sm text-neutral-500">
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
        <h2 className="mb-3 text-base font-semibold tracking-tight text-neutral-900">{t("studentMathsModules")}</h2>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => {
            const lesson = moduleLessonById.get(module.id);
            const clickable = Boolean(lesson && lesson.status === "ready");

            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    Module {module.order}
                  </span>
                  {!clickable ? (
                    <Lock className="h-3.5 w-3.5 text-neutral-300" />
                  ) : (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      {locale === "vi" ? "Sẵn sàng" : "Ready"}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-semibold tracking-tight text-neutral-950">{module.name}</p>
                <p className="text-xs text-neutral-500">{module.vietnameseName}</p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{module.description}</p>
                <p className="mt-2.5 text-[11px] font-medium text-neutral-500">{module.nzLevel}</p>
                {clickable ? (
                  <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-neutral-950 group-hover:text-sky-700">
                    {t("modulesOpenLesson")}{" "}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                ) : (
                  <span className="mt-3 inline-block text-[11px] font-medium text-neutral-400">{t("hubComingSoon")}</span>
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
