"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface StudentSettings {
  /** When true, this student can open any lesson in the current week early (see src/lib/weeks.ts). */
  lessonLockOverride: boolean;
  /** 1-100 — how much of a lesson video this student must watch to unlock the quiz (see VideoEmbed). */
  videoWatchThreshold: number;
  /**
   * Local-only fallback copy of the AI custom guidance, used by /api/tutor-chat ONLY when
   * Supabase isn't configured (so there's no trusted server-side store to read it from instead).
   * See src/lib/parentSettings.ts for why the server never trusts a client-sent value otherwise.
   */
  aiCustomGuidance: string;
}

export const DEFAULT_STUDENT_SETTINGS: StudentSettings = {
  lessonLockOverride: false,
  videoWatchThreshold: 80,
  aiCustomGuidance: "",
};

interface SettingsState {
  settingsByStudent: Record<string, StudentSettings>;
  getSettings: (studentId: string) => StudentSettings;
  setLessonLockOverride: (studentId: string, value: boolean) => void;
  setVideoWatchThreshold: (studentId: string, value: number) => void;
  setAiCustomGuidance: (studentId: string, value: string) => void;
}

/** Pre-multi-student localStorage shape, for the version-0 → version-1 migration below. */
type LegacySettingsState = Partial<StudentSettings>;

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      settingsByStudent: {},
      getSettings: (studentId) => get().settingsByStudent[studentId] ?? DEFAULT_STUDENT_SETTINGS,
      setLessonLockOverride: (studentId, value) =>
        set((state) => ({
          settingsByStudent: {
            ...state.settingsByStudent,
            [studentId]: { ...(state.settingsByStudent[studentId] ?? DEFAULT_STUDENT_SETTINGS), lessonLockOverride: value },
          },
        })),
      setVideoWatchThreshold: (studentId, value) =>
        set((state) => ({
          settingsByStudent: {
            ...state.settingsByStudent,
            [studentId]: { ...(state.settingsByStudent[studentId] ?? DEFAULT_STUDENT_SETTINGS), videoWatchThreshold: value },
          },
        })),
      setAiCustomGuidance: (studentId, value) =>
        set((state) => ({
          settingsByStudent: {
            ...state.settingsByStudent,
            [studentId]: { ...(state.settingsByStudent[studentId] ?? DEFAULT_STUDENT_SETTINGS), aiCustomGuidance: value },
          },
        })),
    }),
    {
      name: "crab-pulsar-tutor-settings",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: (persisted, version) => {
        if (version === 0) {
          // Bucket the pre-multi-student single settings blob under "steve" — this app's original
          // (and still default) student id.
          const legacy = persisted as LegacySettingsState;
          const hadAnySetting =
            legacy.lessonLockOverride !== undefined || legacy.videoWatchThreshold !== undefined || legacy.aiCustomGuidance !== undefined;
          return {
            settingsByStudent: hadAnySetting ? { steve: { ...DEFAULT_STUDENT_SETTINGS, ...legacy } } : {},
          };
        }
        return persisted as SettingsState;
      },
    }
  )
);
