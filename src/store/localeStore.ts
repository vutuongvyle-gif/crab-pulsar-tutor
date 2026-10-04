"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Locale = "en" | "vi";

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

/**
 * The app-wide UI language — the floating LanguageSwitcher (see src/components/
 * LanguageSwitcher.tsx) is the only writer. Read via src/lib/i18n.ts's `useLocale`/`useT` rather
 * than this store directly, so UI copy and lesson content both resolve consistently.
 */
export const useLocaleStore = create<LocaleState>()(
  persist(
    (set, get) => ({
      locale: "en",
      setLocale: (locale) => set({ locale }),
      toggleLocale: () => set({ locale: get().locale === "en" ? "vi" : "en" }),
    }),
    {
      name: "crab-pulsar-tutor-locale",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
