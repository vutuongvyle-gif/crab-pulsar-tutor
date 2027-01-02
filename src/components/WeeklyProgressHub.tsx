"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Calculator,
  CheckCircle2,
  Flame,
  FlaskConical,
  Lock,
  Sparkles,
  Unlock,
  Zap,
} from "lucide-react";
import { computeDayStatus, computeWeeklyXP, getWeekDateRange, type DayStatus } from "@/lib/weeks";
import { computeStreak } from "@/lib/progress";
import { useT } from "@/lib/i18n";
import type { Lesson, Subject } from "@/types/curriculum";
import type { LessonAttempt } from "@/types/progress";

const SUBJECT_ICON: Record<Subject, ComponentType<{ className?: string }>> = {
  english: BookOpenText,
  maths: Calculator,
  stem: FlaskConical,
};

function DayCard({
  lesson,
  attempt,
  status,
  onReview,
}: {
  lesson: Lesson;
  attempt?: LessonAttempt;
  status: DayStatus;
  onReview: (lessonId: string) => void;
}) {
  const Icon = SUBJECT_ICON[lesson.subject];
  const t = useT();

  if (status === "completed") {
    return (
      <button
        type="button"
        onClick={() => onReview(lesson.id)}
        className="flex h-full flex-col gap-2 rounded-2xl border border-emerald-200/90 bg-emerald-50/90 p-4 text-left backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-md dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:hover:border-emerald-400/50"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {lesson.day}
          </span>
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        </div>
        <p className="flex items-start gap-1.5 text-xs font-semibold text-emerald-950 dark:text-emerald-100">
          <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />{" "}
          <span className="min-w-0 break-words">{lesson.title}</span>
        </p>
        <div className="mt-auto space-y-0.5 text-xs text-emerald-700 dark:text-emerald-300/90">
          <p>{new Date(attempt!.dateISO).toLocaleDateString("en-NZ", { month: "short", day: "numeric" })}</p>
          {attempt?.quiz && attempt.quiz.total > 0 && (
            <p className="font-semibold">
              {t("hubScore")}: {attempt.quiz.correct}/{attempt.quiz.total}
            </p>
          )}
        </div>
      </button>
    );
  }

  if (status === "today") {
    const clickable = lesson.status === "ready";
    const card = (
      <div
        className={`flex h-full flex-col gap-2 rounded-2xl border-2 border-sky-400 bg-white/95 p-4 shadow-md shadow-sky-100 backdrop-blur-md dark:border-sky-400/80 dark:bg-slate-900/85 dark:shadow-sky-950/40 ${
          clickable ? "transition hover:-translate-y-0.5" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            {lesson.day}
          </span>
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-500 dark:bg-sky-400" />
          </span>
        </div>
        <p className="flex items-start gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
          <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />{" "}
          <span className="min-w-0 break-words">{lesson.title}</span>
        </p>
        <div className="mt-auto">
          {clickable ? (
            <span className="flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-sky-300">
              {t("hubContinueQuest")} <ArrowRight className="h-3.5 w-3.5" />
            </span>
          ) : (
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">{t("hubComingSoon")}</span>
          )}
        </div>
      </div>
    );
    return clickable ? (
      <Link href={`/lesson/${lesson.id}`} className="block h-full">
        {card}
      </Link>
    ) : (
      card
    );
  }

  if (status === "catch-up") {
    const clickable = lesson.status === "ready";
    const card = (
      <div
        className={`flex h-full flex-col gap-2 rounded-2xl border border-amber-200/90 bg-amber-50/90 p-4 backdrop-blur-md dark:border-amber-500/30 dark:bg-amber-950/40 ${
          clickable ? "transition hover:-translate-y-0.5 hover:shadow-md dark:hover:border-amber-400/50" : "opacity-70"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            {lesson.day}
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
            {t("hubCatchUp")}
          </span>
        </div>
        <p className="flex items-start gap-1.5 text-xs font-semibold text-amber-950 dark:text-amber-100">
          <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />{" "}
          <span className="min-w-0 break-words">{lesson.title}</span>
        </p>
        <div className="mt-auto text-xs font-medium text-amber-700 dark:text-amber-300/90">
          {clickable ? t("hubNotDoneYet") : t("hubComingSoon")}
        </div>
      </div>
    );
    return clickable ? (
      <Link href={`/lesson/${lesson.id}`} className="block h-full">
        {card}
      </Link>
    ) : (
      card
    );
  }

  if (status === "early-access") {
    const clickable = lesson.status === "ready";
    const card = (
      <div
        className={`flex h-full flex-col gap-2 rounded-2xl border border-violet-200/90 bg-violet-50/90 p-4 backdrop-blur-md dark:border-violet-500/30 dark:bg-violet-950/40 ${
          clickable ? "transition hover:-translate-y-0.5 hover:shadow-md dark:hover:border-violet-400/50" : "opacity-70"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            {lesson.day}
          </span>
          <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            <Unlock className="h-2.5 w-2.5 shrink-0" /> {t("hubUnlockedEarly")}
          </span>
        </div>
        <p className="flex items-start gap-1.5 text-xs font-semibold text-violet-950 dark:text-violet-100">
          <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />{" "}
          <span className="min-w-0 break-words">{lesson.title}</span>
        </p>
        <div className="mt-auto text-xs font-medium text-violet-700 dark:text-violet-300/90">
          {clickable ? t("hubUnlockedEarlyNote") : t("hubComingSoon")}
        </div>
      </div>
    );
    return clickable ? (
      <Link href={`/lesson/${lesson.id}`} className="block h-full">
        {card}
      </Link>
    ) : (
      card
    );
  }

  // "upcoming" (current week, locked preview) or "not-completed" (a past week, permanently over)
  return (
    <div className="flex h-full flex-col gap-2 rounded-2xl border border-dashed border-slate-200 bg-white/65 p-4 opacity-75 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/50">
      <div className="flex items-center justify-between gap-2">
        <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {lesson.day}
        </span>
        <Lock className="h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-600" />
      </div>
      <p className="flex items-start gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75" />{" "}
        <span className="min-w-0 break-words">{lesson.title}</span>
      </p>
      <p className="mt-auto text-xs text-slate-400 dark:text-slate-500">
        {status === "upcoming" ? `${t("hubUnlocks")} ${lesson.day}` : t("hubNotCompleted")}
      </p>
    </div>
  );
}

export default function WeeklyProgressHub({
  weekTitle,
  weekTheme,
  lessons,
  attempts,
  isCurrentWeek,
  lockOverride = false,
  onReview,
}: {
  weekTitle: string;
  weekTheme: string;
  lessons: Lesson[];
  attempts: LessonAttempt[];
  isCurrentWeek: boolean;
  /** Parent-enabled Lesson Lock Override (see Admin Controls) — lets the student open future days early. */
  lockOverride?: boolean;
  onReview: (lessonId: string) => void;
}) {
  const range = getWeekDateRange(lessons);
  const attemptByLessonId = new Map(attempts.map((a) => [a.lessonId, a]));
  const completedCount = lessons.filter((l) => attemptByLessonId.has(l.id)).length;
  const percent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;
  const streak = computeStreak(attempts);
  const weeklyXP = computeWeeklyXP(attempts, range);
  const t = useT();

  return (
    <div className="space-y-5">
      <div className="surface-card rounded-2xl p-5">
        <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-600 dark:text-sky-400">
          <Sparkles className="h-3.5 w-3.5" /> {t("hubTitle")}
        </p>
        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">{weekTitle}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">{weekTheme}</p>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>
              {completedCount} / {lessons.length} {t("hubLessonsCompleted")}
            </span>
            <span className="font-mono">{percent}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-500 transition-all duration-500 dark:bg-sky-400"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-1.5 font-semibold text-orange-600 dark:text-orange-400">
            <Flame className="h-4 w-4" /> {streak} {t("landingDaysStreak")}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
            <Zap className="h-4 w-4" /> {weeklyXP.toLocaleString("en-NZ")} {t("hubXpThisWeek")}
          </span>
        </div>
      </div>

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
        {lessons.map((lesson) => {
          const attempt = attemptByLessonId.get(lesson.id);
          const status = computeDayStatus({ lesson, completed: Boolean(attempt), isCurrentWeek, lockOverride });
          return (
            <div key={lesson.id} className="min-w-[155px] flex-shrink-0 snap-start">
              <DayCard lesson={lesson} attempt={attempt} status={status} onReview={onReview} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
