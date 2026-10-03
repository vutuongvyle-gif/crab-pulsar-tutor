"use client";

import { useEffect, useState } from "react";
import { useSettingsStore } from "@/store/settingsStore";
import type { GetParentSettingsResponseBody } from "@/types/settings";

export interface EffectiveParentSettings {
  lessonLockOverride: boolean;
  videoWatchThreshold: number;
}

/**
 * Settings Steve's own pages (student dashboard, lesson session) need to apply — the Lesson Lock
 * Override and video watch threshold. Prefers Supabase (cross-device, kept current by the Admin
 * Controls tab) when configured; otherwise falls back to this device's own localStorage copy,
 * which only actually reflects the parent's changes when this is the same browser/device they
 * used to save them — a device Steve and a parent share, or the parent's own testing.
 */
export function useEffectiveParentSettings(): EffectiveParentSettings {
  const localLockOverride = useSettingsStore((s) => s.lessonLockOverride);
  const localThreshold = useSettingsStore((s) => s.videoWatchThreshold);
  const [remote, setRemote] = useState<EffectiveParentSettings | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/parent/settings")
      .then((res) => res.json())
      .then((data: GetParentSettingsResponseBody) => {
        if (cancelled || !data.supabaseConfigured) return;
        setRemote({ lessonLockOverride: data.lessonLockOverride, videoWatchThreshold: data.videoWatchThreshold });
      })
      .catch(() => {
        // No remote settings available — local state (below) is the fallback.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    lessonLockOverride: remote?.lessonLockOverride ?? localLockOverride,
    videoWatchThreshold: remote?.videoWatchThreshold ?? localThreshold,
  };
}
