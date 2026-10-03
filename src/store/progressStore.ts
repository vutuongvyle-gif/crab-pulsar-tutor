"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { LessonAttempt } from "@/types/progress";

interface ProgressState {
  attempts: LessonAttempt[];
  recordCompletion: (attempt: LessonAttempt) => void;
}

function sameCalendarDay(aISO: string, bISO: string): boolean {
  return aISO.slice(0, 10) === bISO.slice(0, 10);
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      attempts: [],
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
    }),
    {
      name: "crab-pulsar-tutor-progress",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
