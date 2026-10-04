"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { BookOpenText, Calculator, FlaskConical, GraduationCap, LayoutDashboard, ShieldCheck, Trophy } from "lucide-react";
import { getLessonsForWeek, WEEK_META } from "@/data/curriculum";
import { localizeLesson, localizeWeekMeta } from "@/lib/localizeLesson";
import { useLocale, useT } from "@/lib/i18n";
import type { Subject } from "@/types/curriculum";

const SUBJECT_ICON: Record<Subject, ComponentType<{ className?: string }>> = {
  english: BookOpenText,
  maths: Calculator,
  stem: FlaskConical,
};

export default function Sidebar() {
  const locale = useLocale();
  const t = useT();

  return (
    <aside className="print:hidden sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6 sm:flex">
      <Link href="/" className="mb-6 flex items-center gap-2 px-2">
        <GraduationCap className="h-6 w-6 text-sky-600" />
        <span className="text-lg font-bold text-slate-800">Crab Pulsar Tutor</span>
      </Link>

      <Link
        href="/student"
        className="group mb-1 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-sky-50"
      >
        <LayoutDashboard className="h-4 w-4 shrink-0 text-sky-500" />
        <span className="font-semibold text-slate-700 group-hover:text-sky-700">{t("sidebarMyDashboard")}</span>
      </Link>

      <Link
        href="/progress"
        className="group mb-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-amber-50"
      >
        <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
        <span className="font-semibold text-slate-700 group-hover:text-amber-700">{t("sidebarMyProgress")}</span>
      </Link>

      <nav className="flex flex-col gap-4">
        {WEEK_META.map((week) => {
          const lessons = getLessonsForWeek(week.week);
          if (lessons.length === 0) return null;
          return (
            <div key={week.week}>
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {localizeWeekMeta(week, locale).title}
              </p>
              <div className="flex flex-col gap-1">
                {lessons.map((lesson) => {
                  const Icon = SUBJECT_ICON[lesson.subject];
                  const title = localizeLesson(lesson, locale).title;
                  return (
                    <Link
                      key={lesson.id}
                      href={`/lesson/${lesson.id}`}
                      className="group flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-sky-50"
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-600" />
                      <span className="flex-1">
                        <span className="block text-xs font-semibold text-slate-400">{lesson.day}</span>
                        <span className="block font-medium leading-snug text-slate-700 group-hover:text-sky-700">{title}</span>
                      </span>
                      {lesson.status === "coming-soon" && (
                        <span className="mt-0.5 shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
                          {t("sidebarSoon")}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <Link
        href="/parent-dashboard"
        className="group mt-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-violet-50"
      >
        <ShieldCheck className="h-4 w-4 shrink-0 text-violet-500" />
        <span className="font-semibold text-slate-700 group-hover:text-violet-700">{t("sidebarParentDashboard")}</span>
      </Link>
    </aside>
  );
}
