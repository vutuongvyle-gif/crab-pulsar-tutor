import { create } from "zustand";

export type AppTheme = "dark" | "light";

const STORAGE_KEY = "crab-pulsar-theme";

function applyThemeToDocument(theme: AppTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
}

interface ThemeState {
  theme: AppTheme;
  hydrated: boolean;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
  hydrate: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "dark",
  hydrated: false,
  setTheme: (theme) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted iframes / private browsing.
    }
    applyThemeToDocument(theme);
    set({ theme, hydrated: true });
  },
  toggleTheme: () => {
    const next: AppTheme = get().theme === "dark" ? "light" : "dark";
    get().setTheme(next);
  },
  hydrate: () => {
    if (get().hydrated) return;
    let saved: AppTheme = "dark";
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw === "light" || raw === "dark") saved = raw;
    } catch {
      // Default to dark (matches the Crab Pulsar landing page).
    }
    applyThemeToDocument(saved);
    set({ theme: saved, hydrated: true });
  },
}));
