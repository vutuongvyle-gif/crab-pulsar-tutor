"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { LessonAttempt, WeeklyReportCard } from "@/types/progress";

interface ProgressState {
  attempts: LessonAttempt[];
  recordCompletion: (attempt: LessonAttempt) => void;
  markSignedOff: (lessonId: string, dateISO: string) => void;
  /** Cached AI weekly report cards (see /api/weekly-summary), keyed by week number. */
  weeklyReportCards: Record<number, WeeklyReportCard>;
  setWeeklyReportCard: (card: WeeklyReportCard) => void;
  /** Local-fallback counterparts to the Admin Controls' reset actions (see /api/parent/reset). */
  clearAttemptsOnDate: (dateISO: string) => void;
  clearAttemptsInRange: (startISO: string, endISO: string) => void;
  clearWeeklyReportCard: (week: number) => void;
  resetAll: () => void;
}

function sameCalendarDay(aISO: string, bISO: string): boolean {
  return aISO.slice(0, 10) === bISO.slice(0, 10);
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      attempts: [],
      weeklyReportCards: {},
      setWeeklyReportCard: (card) =>
        set((state) => ({ weeklyReportCards: { ...state.weeklyReportCards, [card.week]: card } })),
      recordCompletion: (attempt) =>
        set((state) => ({
          // Re-finishing the same lesson on the same day updates the entry instead of
          // duplicating it (the "Finish Session" button stays visible if sign-off is skipped).
          attempts: [
            ...state.attempts.filter(
              (a) => !(a.lessonId === attempt.lessonId && sameCalendarDay(a.dateISO, attempt.dateISO))
            ),
            attempt,
          ],
        })),
      markSignedOff: (lessonId, dateISO) =>
        set((state) => ({
          attempts: state.attempts.map((a) =>
            a.lessonId === lessonId && sameCalendarDay(a.dateISO, dateISO) ? { ...a, signedOff: true } : a
          ),
        })),
      clearAttemptsOnDate: (dateISO) =>
        set((state) => ({ attempts: state.attempts.filter((a) => !sameCalendarDay(a.dateISO, dateISO)) })),
      clearAttemptsInRange: (startISO, endISO) =>
        set((state) => ({
          attempts: state.attempts.filter((a) => {
            const day = a.dateISO.slice(0, 10);
            return day < startISO || day > endISO;
          }),
        })),
      clearWeeklyReportCard: (week) =>
        set((state) => {
          const next = { ...state.weeklyReportCards };
          delete next[week];
          return { weeklyReportCards: next };
        }),
      resetAll: () => set({ attempts: [], weeklyReportCards: {} }),
    }),
    {
      name: "crab-pulsar-tutor-progress",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
