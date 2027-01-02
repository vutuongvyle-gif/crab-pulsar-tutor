"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpenText, Calculator, CheckCircle2, ChevronLeft, ChevronRight, FlaskConical, GraduationCap, LayoutDashboard, Menu, MessageCircleQuestion, ShieldCheck, Trophy, X } from "lucide-react";
import { getLessonById, getLessonsForWeek, WEEK_META } from "@/data/curriculum";
import { localizeLesson, localizeWeekMeta } from "@/lib/localizeLesson";
import { useLocale, useT } from "@/lib/i18n";
import { getWeekDateRange, lessonDayKey, resolveActiveStudentWeek, resolveCurrentWeek } from "@/lib/weeks";
import { useWeekStore } from "@/store/weekStore";
import { useActiveStudentStore } from "@/store/activeStudentStore";
import { useParentViewStore } from "@/store/parentViewStore";
import { useProgressStore } from "@/store/progressStore";
import { useSyncRemoteProgress } from "@/lib/useSyncRemoteProgress";
import type { Subject } from "@/types/curriculum";

const SUBJECT_ICON: Record<Subject, ComponentType<{ className?: string }>> = {
  english: BookOpenText,
  maths: Calculator,
  stem: FlaskConical,
};

/** Weekday placeholders shown when a week has no authored Lesson objects yet (Weeks 3-9). */
const FALLBACK_DAYS: { en: string; vi: string }[] = [
  { en: "Monday", vi: "Thứ Hai" },
  { en: "Tuesday", vi: "Thứ Ba" },
  { en: "Wednesday", vi: "Thứ Tư" },
  { en: "Thursday", vi: "Thứ Năm" },
  { en: "Friday", vi: "Thứ Sáu" },
];

export default function Sidebar() {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname();
  const router = useRouter();
  const selectedWeek = useWeekStore((s) => s.selectedWeek);
  const maxWeek = useWeekStore((s) => s.maxWeek);
  const setSelectedWeek = useWeekStore((s) => s.setSelectedWeek);
  const setMaxWeek = useWeekStore((s) => s.setMaxWeek);
  const selectedDay = useWeekStore((s) => s.selectedDay);
  const setSelectedDay = useWeekStore((s) => s.setSelectedDay);

  // Parent portal: lesson clicks must stay in-page (no /lesson/[id] navigation).
  const isParentMode = pathname?.startsWith("/parent-dashboard") ?? false;

  // Whose completion ticks to show: the parent portal's dropdown selection (null/"admin" means no
  // real student, e.g. the "Admin (All Unlocked)" option), otherwise the logged-in student.
  const parentSelectedStudentId = useParentViewStore((s) => s.selectedStudentId);
  const activeStudentId = useActiveStudentStore((s) => s.activeStudent?.id);
  const progressStudentId = isParentMode
    ? parentSelectedStudentId && parentSelectedStudentId !== "admin"
      ? parentSelectedStudentId
      : null
    : (activeStudentId ?? null);

  // Parent's own browser has no local history for whichever student they're viewing — pull it
  // from the cloud. No-op for the student's own view (already synced by useRequireActiveStudent).
  useSyncRemoteProgress(isParentMode ? progressStudentId : null);

  const attempts = useProgressStore((s) => (progressStudentId ? s.attemptsByStudent[progressStudentId] : undefined));
  const completedLessonIds = useMemo(() => new Set((attempts ?? []).map((a) => a.lessonId)), [attempts]);

  const weekRanges = useMemo(
    () => WEEK_META.map((w) => ({ week: w.week, range: getWeekDateRange(getLessonsForWeek(w.week)) })),
    []
  );
  const currentWeek = useMemo(() => resolveCurrentWeek(weekRanges), [weekRanges]);
  const allWeekNumbers = useMemo(() => WEEK_META.map((w) => w.week), []);

  // In student mode, keep the sidebar synced to the open lesson's week when viewing /lesson/[id],
  // or default to the newest week the student needs to complete / has in progress on mount or
  // when student progress loads — without overriding manual `<` / `>` clicks afterwards.
  const lastAutoSyncKey = useRef<string | null>(null);
  const lastLessonPath = useRef<string | null>(null);

  useEffect(() => {
    if (isParentMode) return;
    setMaxWeek(currentWeek);

    if (pathname?.startsWith("/lesson/")) {
      if (lastLessonPath.current !== pathname) {
        lastLessonPath.current = pathname;
        const lessonId = pathname.slice("/lesson/".length).split("/")[0];
        const lesson = getLessonById(lessonId);
        if (lesson) {
          setSelectedWeek(lesson.week);
        }
      }
      return;
    }

    lastLessonPath.current = null;
    const syncKey = `${progressStudentId ?? "anon"}:${completedLessonIds.size}`;
    if (lastAutoSyncKey.current !== syncKey) {
      lastAutoSyncKey.current = syncKey;
      const targetWeek = resolveActiveStudentWeek(allWeekNumbers, getLessonsForWeek, completedLessonIds, currentWeek);
      setSelectedWeek(targetWeek);
    }
  }, [isParentMode, pathname, progressStudentId, completedLessonIds, allWeekNumbers, currentWeek, setSelectedWeek, setMaxWeek]);

  // Portal-specific accent palette. Parent = indigo (the active-day highlight for whichever day is
  // selected in-page). Student = sky for hover, but a distinct deep blue for the active day — kept
  // apart from the sky hover tone so "currently open lesson" doesn't look like a plain hover state.
  const accent = isParentMode
    ? {
        activeBg: "bg-indigo-50",
        activeBorder: "border-l-4 border-indigo-600",
        activeText: "text-indigo-700",
        activeIcon: "text-indigo-600",
        hoverBg: "hover:bg-indigo-50",
        hoverText: "group-hover:text-indigo-700",
        hoverIcon: "group-hover:text-indigo-600",
      }
    : {
        activeBg: "bg-blue-50",
        activeBorder: "border-l-4 border-blue-700",
        activeText: "text-blue-800",
        activeIcon: "text-blue-700",
        hoverBg: "hover:bg-sky-50",
        hoverText: "group-hover:text-sky-700",
        hoverIcon: "group-hover:text-sky-600",
      };

  const minWeek = WEEK_META[0]?.week ?? 1;
  const weekMeta = WEEK_META.find((w) => w.week === selectedWeek);
  const weekLessons = getLessonsForWeek(selectedWeek);

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function changeWeek(week: number) {
    setSelectedWeek(Math.min(maxWeek, Math.max(minWeek, week)));
  }

  /** Parent-mode day click: update shared state + URL query, never route to /lesson/[id]. */
  function selectDay(day: string) {
    const lower = day.toLowerCase();
    setSelectedDay(lower);
    setMobileOpen(false);
    const params = new URLSearchParams();
    params.set("week", String(selectedWeek));
    params.set("day", lower);
    router.replace(`/parent-dashboard?${params.toString()}`, { scroll: false });
  }

  const weekNavContent = (
    <nav className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
      <div className="flex items-center justify-between gap-1 px-2">
        <button
          type="button"
          onClick={() => changeWeek(selectedWeek - 1)}
          disabled={selectedWeek <= minWeek}
          aria-label={locale === "vi" ? "Tuần trước" : "Previous week"}
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className={`text-[11px] font-bold uppercase tracking-wide ${isParentMode ? "text-indigo-600" : "text-sky-600"}`}>
            {t("weekWord")} {selectedWeek}
          </p>
          {weekMeta && (
            <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              {localizeWeekMeta(weekMeta, locale).title}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => changeWeek(selectedWeek + 1)}
          disabled={selectedWeek >= maxWeek}
          aria-label={locale === "vi" ? "Tuần sau" : "Next week"}
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {weekLessons.length === 0 ? (
        <div className="flex flex-col gap-1">
          {FALLBACK_DAYS.map((day) => {
            const isActive = isParentMode && selectedDay === day.en.toLowerCase();
            const label = weekMeta
              ? locale === "vi"
                ? weekMeta.titleVi ?? weekMeta.title
                : weekMeta.title
              : locale === "vi"
                ? `Tuần ${selectedWeek}`
                : `Week ${selectedWeek}`;

            const inner = (
              <>
                <Calculator
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isActive ? accent.activeIcon : "text-slate-300"
                  }`}
                />
                <span className="flex-1">
                  <span className="block text-xs font-semibold text-slate-400">
                    {locale === "vi" ? day.vi : day.en}
                  </span>
                  <span
                    className={`block leading-snug ${
                      isActive ? `font-semibold ${accent.activeText}` : "font-medium text-slate-500"
                    }`}
                  >
                    {label}
                  </span>
                </span>
              </>
            );

            if (isParentMode) {
              return (
                <button
                  key={day.en}
                  type="button"
                  onClick={() => selectDay(day.en)}
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2 text-left text-sm transition-colors ${
                    isActive
                      ? `${accent.activeBg}/80 ${accent.activeBorder}`
                      : `${accent.hoverBg} ${accent.hoverText}`
                  }`}
                >
                  {inner}
                </button>
              );
            }

            return (
              <div key={day.en} className="flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm">
                {inner}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {weekLessons.map((lesson) => {
            const Icon = SUBJECT_ICON[lesson.subject];
            const title = localizeLesson(lesson, locale).title;
            const isActive = isParentMode
              ? selectedDay === lessonDayKey(lesson)
              : pathname === `/lesson/${lesson.id}`;

            const inner = (
              <>
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isActive ? accent.activeIcon : `text-slate-400 ${accent.hoverIcon}`
                  }`}
                />
                <span className="flex-1">
                  <span className="block text-xs font-semibold text-slate-400">
                    {lesson.day}
                    {lesson.session === 2 && " · S2"}
                  </span>
                  <span
                    className={`block leading-snug ${
                      isActive
                        ? `font-bold ${accent.activeText}`
                        : `font-medium text-slate-700 ${accent.hoverText}`
                    }`}
                  >
                    {title}
                  </span>
                </span>
                {lesson.status === "coming-soon" && (
                  <span className="mt-0.5 shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
                    {t("sidebarSoon")}
                  </span>
                )}
                {completedLessonIds.has(lesson.id) && (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-label={locale === "vi" ? "Đã hoàn thành" : "Completed"}
                  />
                )}
              </>
            );

            // Parent portal: in-page selector, never a route push to /lesson/[id].
            if (isParentMode) {
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => selectDay(lessonDayKey(lesson))}
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2 text-left text-sm transition-colors ${
                    isActive
                      ? `${accent.activeBg}/80 ${accent.activeBorder}`
                      : `${accent.hoverBg} ${accent.hoverText}`
                  }`}
                >
                  {inner}
                </button>
              );
            }

            return (
              <Link
                key={lesson.id}
                href={`/lesson/${lesson.id}`}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`group flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors ${
                  isActive ? `${accent.activeBg} ${accent.activeBorder}` : accent.hoverBg
                }`}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );

  return (
    <>
      {/* Compact mobile top bar: menu toggle + quick week switcher */}
      <header className="print:hidden sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-neutral-200/80 bg-[#fafafa]/95 px-3 py-2 backdrop-blur-md sm:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? (locale === "vi" ? "Đóng menu" : "Close menu") : (locale === "vi" ? "Mở menu" : "Open menu")}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 shadow-2xs hover:bg-neutral-50 active:bg-neutral-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link href="/student" className="flex min-w-0 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-neutral-950 text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="truncate text-sm font-semibold tracking-tight text-neutral-950">Crab Pulsar</span>
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-xl border border-neutral-200 bg-white px-1 py-0.5 shadow-2xs">
          <button
            type="button"
            onClick={() => changeWeek(selectedWeek - 1)}
            disabled={selectedWeek <= minWeek}
            aria-label={locale === "vi" ? "Tuần trước" : "Previous week"}
            className="rounded-lg p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`px-1.5 text-xs font-semibold ${isParentMode ? "text-indigo-600" : "text-neutral-900"}`}
          >
            {t("weekWord")} {selectedWeek}
          </button>
          <button
            type="button"
            onClick={() => changeWeek(selectedWeek + 1)}
            disabled={selectedWeek >= maxWeek}
            aria-label={locale === "vi" ? "Tuần sau" : "Next week"}
            className="rounded-lg p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Mobile slide-over navigation drawer */}
      {mobileOpen && (
        <div className="print:hidden fixed inset-0 z-50 flex sm:hidden" role="dialog" aria-modal="true" aria-label={locale === "vi" ? "Điều hướng" : "Navigation"}>
          <button
            type="button"
            aria-label={locale === "vi" ? "Đóng menu" : "Close menu"}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-neutral-950/35 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white px-3 py-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between border-b border-neutral-100 pb-3">
              <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-1">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-950 text-white">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold tracking-tight text-neutral-950">Crab Pulsar Tutor</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={locale === "vi" ? "Đóng menu" : "Close menu"}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Brief 2x2 quick links so the week & weekday list stays front and center */}
            <div className="mb-3 grid grid-cols-2 gap-1.5 border-b border-neutral-100 pb-3">
              <Link
                href="/student"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-1.5 rounded-xl bg-neutral-50 px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
              >
                <LayoutDashboard className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                <span className="truncate">{t("sidebarMyDashboard")}</span>
              </Link>
              <Link
                href="/progress"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-1.5 rounded-xl bg-neutral-50 px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
              >
                <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                <span className="truncate">{t("sidebarMyProgress")}</span>
              </Link>
              <Link
                href="/tutor"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-1.5 rounded-xl bg-neutral-50 px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
              >
                <MessageCircleQuestion className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                <span className="truncate">{t("sidebarAiMathTutor")}</span>
              </Link>
              <Link
                href="/parent-dashboard"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium ${
                  isParentMode ? "bg-neutral-900 text-white" : "bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                }`}
              >
                <ShieldCheck className={`h-3.5 w-3.5 shrink-0 ${isParentMode ? "text-white" : "text-neutral-500"}`} />
                <span className="truncate">{t("sidebarParentDashboard")}</span>
              </Link>
            </div>

            {weekNavContent}
          </aside>
        </div>
      )}

      {/* Desktop sticky sidebar */}
      <aside className="print:hidden sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-neutral-200/80 bg-white px-4 py-6 sm:flex">
        <Link href="/" className="mb-6 flex items-center gap-2.5 px-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-950 text-white">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-950">Crab Pulsar Tutor</span>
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

        <Link
          href="/tutor"
          className="group mb-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm hover:bg-violet-50"
        >
          <MessageCircleQuestion className="h-4 w-4 shrink-0 text-violet-500" />
          <span className="font-semibold text-slate-700 group-hover:text-violet-700">{t("sidebarAiMathTutor")}</span>
        </Link>

        {weekNavContent}

        <Link
          href="/parent-dashboard"
          className={`group mt-4 flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm ${
            isParentMode ? "bg-indigo-50" : "hover:bg-indigo-50"
          }`}
        >
          <ShieldCheck className={`h-4 w-4 shrink-0 ${isParentMode ? "text-indigo-600" : "text-indigo-500"}`} />
          <span
            className={`font-semibold ${
              isParentMode ? "text-indigo-700" : "text-slate-700 group-hover:text-indigo-700"
            }`}
          >
            {t("sidebarParentDashboard")}
          </span>
        </Link>
      </aside>
    </>
  );
}
