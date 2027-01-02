"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MessageCircleQuestion,
  Moon,
  ShieldCheck,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import { getLessonById, getLessonsForWeek, WEEK_META } from "@/data/curriculum";
import { localizeLesson, localizeWeekMeta } from "@/lib/localizeLesson";
import { useLocale, useT } from "@/lib/i18n";
import { getWeekDateRange, lessonDayKey, resolveActiveStudentWeek, resolveCurrentWeek } from "@/lib/weeks";
import { useWeekStore } from "@/store/weekStore";
import { useActiveStudentStore } from "@/store/activeStudentStore";
import { useParentViewStore } from "@/store/parentViewStore";
import { useProgressStore } from "@/store/progressStore";
import { useThemeStore } from "@/store/themeStore";
import { useSyncRemoteProgress } from "@/lib/useSyncRemoteProgress";

/** Weekday placeholders shown when a week has no authored Lesson objects yet. */
const FALLBACK_DAYS: { en: string; vi: string }[] = [
  { en: "Monday", vi: "Thứ Hai" },
  { en: "Tuesday", vi: "Thứ Ba" },
  { en: "Wednesday", vi: "Thứ Tư" },
  { en: "Thursday", vi: "Thứ Năm" },
  { en: "Friday", vi: "Thứ Sáu" },
];

function shortDayTag(day: string): string {
  return day.slice(0, 3).toUpperCase();
}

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

  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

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

  // Mission Control quiet rounded pill styling — no thick left accent bar.
  const activeItemClass = isParentMode
    ? "bg-indigo-600 text-white shadow-xs dark:bg-indigo-500/20 dark:text-indigo-100 dark:ring-1 dark:ring-inset dark:ring-indigo-400/40"
    : "bg-slate-900 text-white shadow-xs dark:bg-slate-800/90 dark:text-white dark:ring-1 dark:ring-inset dark:ring-sky-400/35";

  const inactiveItemClass =
    "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100";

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

  const themeToggleLabel =
    theme === "dark"
      ? locale === "vi"
        ? "Chuyển sang giao diện sáng (Mặt Trời)"
        : "Switch to Light theme (Sun)"
      : locale === "vi"
        ? "Chuyển sang giao diện tối (Tinh vân Con Cua)"
        : "Switch to Dark theme (Crab Pulsar)";

  const workspaceLinks = [
    { href: "/student", label: t("sidebarMyDashboard"), icon: LayoutDashboard, active: pathname === "/student" },
    { href: "/progress", label: t("sidebarMyProgress"), icon: Trophy, active: pathname === "/progress" },
    { href: "/tutor", label: t("sidebarAiMathTutor"), icon: MessageCircleQuestion, active: pathname === "/tutor" },
  ];

  const weekNavContent = (
    <nav className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pr-0.5">
      <div className="px-2">
        <div className="flex items-center justify-between gap-1">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
            {t("weekWord")} {selectedWeek}
          </span>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => changeWeek(selectedWeek - 1)}
              disabled={selectedWeek <= minWeek}
              aria-label={locale === "vi" ? "Tuần trước" : "Previous week"}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => changeWeek(selectedWeek + 1)}
              disabled={selectedWeek >= maxWeek}
              aria-label={locale === "vi" ? "Tuần sau" : "Next week"}
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-30 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        {weekMeta && (
          <p className="mt-0.5 truncate text-xs font-medium text-slate-500 dark:text-slate-400">
            {localizeWeekMeta(weekMeta, locale).title}
          </p>
        )}
      </div>

      {weekLessons.length === 0 ? (
        <div className="flex flex-col gap-0.5">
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
                <span
                  className={`w-9 shrink-0 font-mono text-[10px] font-semibold tracking-wider ${
                    isActive ? "text-sky-200 dark:text-sky-300" : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {shortDayTag(day.en)}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-medium">{label}</span>
              </>
            );

            if (isParentMode) {
              return (
                <button
                  key={day.en}
                  type="button"
                  onClick={() => selectDay(day.en)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors ${
                    isActive ? activeItemClass : inactiveItemClass
                  }`}
                >
                  {inner}
                </button>
              );
            }

            return (
              <div key={day.en} className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-slate-400 dark:text-slate-500">
                {inner}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-0.5">
          {weekLessons.map((lesson) => {
            const title = localizeLesson(lesson, locale).title;
            const isActive = isParentMode
              ? selectedDay === lessonDayKey(lesson)
              : pathname === `/lesson/${lesson.id}`;
            const isDone = completedLessonIds.has(lesson.id);

            const inner = (
              <>
                <span
                  className={`mt-0.5 w-9 shrink-0 font-mono text-[10px] font-semibold tracking-wider ${
                    isActive ? "text-sky-200 dark:text-sky-300" : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {shortDayTag(lesson.day)}
                  {lesson.session === 2 ? "·2" : ""}
                </span>
                <span
                  className={`min-w-0 flex-1 text-[13px] leading-snug ${
                    isActive ? "font-semibold" : "font-medium"
                  }`}
                >
                  {title}
                </span>
                {lesson.status === "coming-soon" && (
                  <span className="mt-0.5 shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                    {t("sidebarSoon")}
                  </span>
                )}
                {isDone && (
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400"
                    title={locale === "vi" ? "Đã hoàn thành" : "Completed"}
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
                  className={`flex w-full cursor-pointer items-start gap-2 rounded-lg px-2.5 py-2 text-left transition-colors ${
                    isActive ? activeItemClass : inactiveItemClass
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
                className={`flex items-start gap-2 rounded-lg px-2.5 py-2 transition-colors ${
                  isActive ? activeItemClass : inactiveItemClass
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
      {/* Compact mobile top bar: menu toggle + quick week switcher + theme toggle */}
      <header className="print:hidden sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/85 px-3 py-2 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80 sm:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? (locale === "vi" ? "Đóng menu" : "Close menu") : (locale === "vi" ? "Mở menu" : "Open menu")}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <Link href="/student" className="flex min-w-0 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-sky-500/20 dark:text-sky-300 dark:ring-1 dark:ring-sky-400/30">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="truncate text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-100">
              Crab Pulsar
            </span>
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white px-1 py-0.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => changeWeek(selectedWeek - 1)}
              disabled={selectedWeek <= minWeek}
              aria-label={locale === "vi" ? "Tuần trước" : "Previous week"}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="px-1.5 font-mono text-[11px] font-semibold text-slate-900 dark:text-slate-100"
            >
              W{selectedWeek}
            </button>
            <button
              type="button"
              onClick={() => changeWeek(selectedWeek + 1)}
              disabled={selectedWeek >= maxWeek}
              aria-label={locale === "vi" ? "Tuần sau" : "Next week"}
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile slide-over navigation drawer */}
      {mobileOpen && (
        <div
          className="print:hidden fixed inset-0 z-50 flex sm:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "vi" ? "Điều hướng" : "Navigation"}
        >
          <button
            type="button"
            aria-label={locale === "vi" ? "Đóng menu" : "Close menu"}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white/95 px-3 py-4 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800/80">
              <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-1">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-sky-500/20 dark:text-sky-300 dark:ring-1 dark:ring-sky-400/30">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-100">
                  Crab Pulsar Tutor
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={locale === "vi" ? "Đóng menu" : "Close menu"}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Brief 2x2 quick links so the week & weekday list stays front and center */}
            <div className="mb-3 grid grid-cols-2 gap-1.5 border-b border-slate-200/80 pb-3 dark:border-slate-800/80">
              {workspaceLinks.map(({ href, label, icon: Icon, active }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                    active ? activeItemClass : "bg-slate-100/70 text-slate-700 hover:bg-slate-200/70 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 opacity-80" />
                  <span className="truncate">{label}</span>
                </Link>
              ))}
              <Link
                href="/parent-dashboard"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                  isParentMode
                    ? activeItemClass
                    : "bg-slate-100/70 text-slate-700 hover:bg-slate-200/70 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 opacity-80" />
                <span className="truncate">{t("sidebarParentDashboard")}</span>
              </Link>
            </div>

            {weekNavContent}
          </aside>
        </div>
      )}

      {/* Desktop sticky sidebar — Option 3 Mission Control */}
      <aside className="print:hidden sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white/80 px-3.5 py-5 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/75 sm:flex">
        <div className="mb-5 flex items-center justify-between gap-2 px-1.5">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-sky-500/15 dark:text-sky-300 dark:ring-1 dark:ring-sky-400/30">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="truncate text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-100">
              Crab Pulsar
            </span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-600 transition hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/80 dark:text-amber-300 dark:hover:border-slate-700 dark:hover:text-amber-200"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Workspace group */}
        <p className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
          {locale === "vi" ? "Không gian học" : "Workspace"}
        </p>
        <div className="mb-5 flex flex-col gap-0.5">
          {workspaceLinks.map(({ href, label, icon: Icon, active }) => (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                active ? activeItemClass : inactiveItemClass
              }`}
            >
              <Icon className="h-4 w-4 shrink-0 opacity-80" />
              <span className="truncate">{label}</span>
            </Link>
          ))}
        </div>

        {/* Weekly lesson list */}
        {weekNavContent}

        {/* Parent portal footer */}
        <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-slate-800/80">
          <Link
            href="/parent-dashboard"
            aria-current={isParentMode ? "page" : undefined}
            className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
              isParentMode ? activeItemClass : inactiveItemClass
            }`}
          >
            <ShieldCheck className="h-4 w-4 shrink-0 opacity-80" />
            <span className="truncate">{t("sidebarParentDashboard")}</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
