"use client";

import { useEffect, useState } from "react";
import { useSettingsStore } from "@/store/settingsStore";
import type { GetParentSettingsResponseBody } from "@/types/settings";

export interface EffectiveParentSettings {
  lessonLockOverride: boolean;
  videoWatchThreshold: number;
}

/**
 * Settings a student's own pages (student dashboard, lesson session) need to apply — the Lesson
 * Lock Override and video watch threshold, for this specific `studentId`. Prefers Supabase
 * (cross-device, kept current by the Admin Controls tab) when configured; otherwise falls back to
 * this device's own localStorage copy for that student, which only actually reflects a parent's
 * changes when this is the same browser/device they used to save them.
 */
export function useEffectiveParentSettings(studentId: string | null): EffectiveParentSettings {
  const local = useSettingsStore((s) => (studentId ? s.getSettings(studentId) : undefined));
  const [remote, setRemote] = useState<EffectiveParentSettings | null>(null);

  useEffect(() => {
    if (!studentId) return;
    let cancelled = false;
    setRemote(null); // eslint-disable-line react-hooks/set-state-in-effect -- clear stale data from a previous student before fetching the new one's settings
    fetch(`/api/parent/settings?studentId=${encodeURIComponent(studentId)}`)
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
  }, [studentId]);

  return {
    lessonLockOverride: remote?.lessonLockOverride ?? local?.lessonLockOverride ?? false,
    videoWatchThreshold: remote?.videoWatchThreshold ?? local?.videoWatchThreshold ?? 80,
  };
}
