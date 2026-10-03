"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface SettingsState {
  /** When true, Steve can open any lesson in the current week early (see src/lib/weeks.ts). */
  lessonLockOverride: boolean;
  /** 1-100 — how much of a lesson video Steve must watch to unlock the quiz (see VideoEmbed). */
  videoWatchThreshold: number;
  /**
   * Local-only fallback copy of the AI custom guidance, used by /api/tutor-chat ONLY when
   * Supabase isn't configured (so there's no trusted server-side store to read it from instead).
   * See src/lib/parentSettings.ts for why the server never trusts a client-sent value otherwise.
   */
  aiCustomGuidance: string;
  setLessonLockOverride: (value: boolean) => void;
  setVideoWatchThreshold: (value: number) => void;
  setAiCustomGuidance: (value: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      lessonLockOverride: false,
      videoWatchThreshold: 80,
      aiCustomGuidance: "",
      setLessonLockOverride: (value) => set({ lessonLockOverride: value }),
      setVideoWatchThreshold: (value) => set({ videoWatchThreshold: value }),
      setAiCustomGuidance: (value) => set({ aiCustomGuidance: value }),
    }),
    {
      name: "crab-pulsar-tutor-settings",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
