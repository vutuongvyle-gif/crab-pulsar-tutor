"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface ActiveStudent {
  id: string;
  name: string;
  gradeLevel: string;
  avatar: string;
}

interface ActiveStudentState {
  activeStudent: ActiveStudent | null;
  setActiveStudent: (student: ActiveStudent) => void;
  clearActiveStudent: () => void;
}

/**
 * Which student is "logged in" on this device right now — set by clicking a card in the landing
 * page's Profile Switcher, read by every student-facing page (student dashboard, lesson session,
 * progress) to scope `useProgressStore`/`useSettingsStore` to the right student's data.
 */
export const useActiveStudentStore = create<ActiveStudentState>()(
  persist(
    (set) => ({
      activeStudent: null,
      setActiveStudent: (student) => set({ activeStudent: student }),
      clearActiveStudent: () => set({ activeStudent: null }),
    }),
    {
      name: "crab-pulsar-tutor-active-student",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
