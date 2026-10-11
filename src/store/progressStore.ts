"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { LessonAttempt, WeeklyReportCard } from "@/types/progress";

interface ProgressState {
  attemptsByStudent: Record<string, LessonAttempt[]>;
  weeklyReportCardsByStudent: Record<string, Record<number, WeeklyReportCard>>;
  recordCompletion: (studentId: string, attempt: LessonAttempt) => void;
  /**
   * Fills in lessons from Supabase's `lesson_history` (see /api/progress/rehydrate) that aren't
   * already recorded locally — used on login to recover Done status on a different device/browser
   * than the one a lesson was completed on. Local attempts always win: this never overwrites an
   * existing same-day entry for a lesson, since the local copy may have richer data (e.g. a
   * scratchpad snapshot from the current, not-yet-synced session).
   */
  mergeRemoteAttempts: (studentId: string, remoteAttempts: LessonAttempt[]) => void;
  markSignedOff: (studentId: string, lessonId: string, dateISO: string) => void;
  setWeeklyReportCard: (studentId: string, card: WeeklyReportCard) => void;
  /** Local-fallback counterparts to the Admin Controls' reset actions (see /api/parent/reset). */
  clearAttemptsOnDate: (studentId: string, dateISO: string) => void;
  clearAttemptsInRange: (studentId: string, startISO: string, endISO: string) => void;
  clearWeeklyReportCard: (studentId: string, week: number) => void;
  /** Local-fallback counterpart to the Admin Controls' per-lesson override "undo" (see
   *  /api/parent/lesson-override) — removes every attempt for one lesson, regardless of date. */
  clearAttempt: (studentId: string, lessonId: string) => void;
  /** Resets only this one student's slice — siblings sharing this device are untouched. */
  resetStudent: (studentId: string) => void;
}

function sameCalendarDay(aISO: string, bISO: string): boolean {
  return aISO.slice(0, 10) === bISO.slice(0, 10);
}

/** Pre-multi-student localStorage shape, for the version-0 → version-1 migration below. */
interface LegacyProgressState {
  attempts?: LessonAttempt[];
  weeklyReportCards?: Record<number, WeeklyReportCard>;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      attemptsByStudent: {},
      weeklyReportCardsByStudent: {},
      setWeeklyReportCard: (studentId, card) =>
        set((state) => ({
          weeklyReportCardsByStudent: {
            ...state.weeklyReportCardsByStudent,
            [studentId]: { ...(state.weeklyReportCardsByStudent[studentId] ?? {}), [card.week]: card },
          },
        })),
      recordCompletion: (studentId, attempt) =>
        set((state) => {
          const existing = state.attemptsByStudent[studentId] ?? [];
          return {
            attemptsByStudent: {
              ...state.attemptsByStudent,
              // Re-finishing the same lesson on the same day updates the entry instead of
              // duplicating it (the "Finish Session" button stays visible if sign-off is skipped).
              [studentId]: [
                ...existing.filter(
                  (a) => !(a.lessonId === attempt.lessonId && sameCalendarDay(a.dateISO, attempt.dateISO))
                ),
                attempt,
              ],
            },
          };
        }),
      mergeRemoteAttempts: (studentId, remoteAttempts) =>
        set((state) => {
          const existing = state.attemptsByStudent[studentId] ?? [];
          const toAdd = remoteAttempts.filter(
            (remote) =>
              !existing.some(
                (local) => local.lessonId === remote.lessonId && sameCalendarDay(local.dateISO, remote.dateISO)
              )
          );
          if (toAdd.length === 0) return state;
          return {
            attemptsByStudent: {
              ...state.attemptsByStudent,
              [studentId]: [...existing, ...toAdd],
            },
          };
        }),
      markSignedOff: (studentId, lessonId, dateISO) =>
        set((state) => ({
          attemptsByStudent: {
            ...state.attemptsByStudent,
            [studentId]: (state.attemptsByStudent[studentId] ?? []).map((a) =>
              a.lessonId === lessonId && sameCalendarDay(a.dateISO, dateISO) ? { ...a, signedOff: true } : a
            ),
          },
        })),
      clearAttemptsOnDate: (studentId, dateISO) =>
        set((state) => ({
          attemptsByStudent: {
            ...state.attemptsByStudent,
            [studentId]: (state.attemptsByStudent[studentId] ?? []).filter((a) => !sameCalendarDay(a.dateISO, dateISO)),
          },
        })),
      clearAttemptsInRange: (studentId, startISO, endISO) =>
        set((state) => ({
          attemptsByStudent: {
            ...state.attemptsByStudent,
            [studentId]: (state.attemptsByStudent[studentId] ?? []).filter((a) => {
              const day = a.dateISO.slice(0, 10);
              return day < startISO || day > endISO;
            }),
          },
        })),
      clearWeeklyReportCard: (studentId, week) =>
        set((state) => {
          const next = { ...(state.weeklyReportCardsByStudent[studentId] ?? {}) };
          delete next[week];
          return { weeklyReportCardsByStudent: { ...state.weeklyReportCardsByStudent, [studentId]: next } };
        }),
      clearAttempt: (studentId, lessonId) =>
        set((state) => ({
          attemptsByStudent: {
            ...state.attemptsByStudent,
            [studentId]: (state.attemptsByStudent[studentId] ?? []).filter((a) => a.lessonId !== lessonId),
          },
        })),
      resetStudent: (studentId) =>
        set((state) => {
          const attemptsByStudent = { ...state.attemptsByStudent };
          const weeklyReportCardsByStudent = { ...state.weeklyReportCardsByStudent };
          delete attemptsByStudent[studentId];
          delete weeklyReportCardsByStudent[studentId];
          return { attemptsByStudent, weeklyReportCardsByStudent };
        }),
    }),
    {
      name: "crab-pulsar-tutor-progress",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: (persisted, version) => {
        if (version === 0) {
          // Bucket the pre-multi-student single blob under "steve" — this app's original (and
          // still default) student id — so existing local history isn't silently lost.
          const legacy = persisted as LegacyProgressState;
          return {
            attemptsByStudent: legacy.attempts ? { steve: legacy.attempts } : {},
            weeklyReportCardsByStudent: legacy.weeklyReportCards ? { steve: legacy.weeklyReportCards } : {},
          };
        }
        return persisted as ProgressState;
      },
    }
  )
);
