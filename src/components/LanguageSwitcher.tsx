"use client";

import { useLocaleStore } from "@/store/localeStore";

const LABEL = { en: "English", vi: "Tiếng Việt" } as const;
const FLAG = { en: "🇬🇧", vi: "🇻🇳" } as const;

/**
 * Persistent floating toggle — the single source of truth for the app-wide UI language (see
 * src/lib/i18n.ts). Zustand's persist hydrates this store asynchronously, same as every other
 * localStorage-backed store in this app (progressStore, settingsStore, ...), so the first client
 * render matches the server-rendered default ("en") exactly — no hydration-mismatch guard needed.
 */
export default function LanguageSwitcher() {
  const locale = useLocaleStore((s) => s.locale);
  const toggleLocale = useLocaleStore((s) => s.toggleLocale);

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={`Switch language — currently ${LABEL[locale]}`}
      className="print:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-slate-900/90 px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10 backdrop-blur transition hover:bg-slate-800"
    >
      <span className="text-base leading-none">{FLAG[locale]}</span>
      <span>{LABEL[locale]}</span>
    </button>
  );
}
