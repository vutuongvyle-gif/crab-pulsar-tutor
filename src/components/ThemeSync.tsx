"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/themeStore";

/** Hydrates the saved Dark/Light preference once on mount and keeps `<html class="dark">` in sync. */
export default function ThemeSync() {
  const hydrate = useThemeStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  return null;
}
