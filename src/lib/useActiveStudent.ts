"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useActiveStudentStore, type ActiveStudent } from "@/store/activeStudentStore";
import { useProgressStore } from "@/store/progressStore";
import type { LessonAttempt } from "@/types/progress";
import type { RehydrateProgressResponseBody } from "@/types/progressSync";

// Module-scoped (not per-component): useRequireActiveStudent runs on several pages (student
// dashboard, lesson session, progress), and without this, navigating between them would re-fire
// the rehydrate fetch on every single page mount instead of once per login for this tab.
let rehydratedForStudent: string | null = null;

/**
 * Pulls this student's `lesson_history` rows from Supabase (see /api/progress/rehydrate) and
 * merges any completions missing from local storage — recovers Done status when logging in on a
 * different device/browser than the one a lesson was finished on. Fires once per student id per
 * app load; best-effort and silent on failure, since localStorage remains the primary, same-device
 * source of truth.
 */
function useRehydrateProgressFromCloud(studentId: string | undefined) {
  const mergeRemoteAttempts = useProgressStore((s) => s.mergeRemoteAttempts);

  useEffect(() => {
    if (!studentId || rehydratedForStudent === studentId) return;
    rehydratedForStudent = studentId;

    let cancelled = false;
    fetch(`/api/progress/rehydrate?studentId=${encodeURIComponent(studentId)}`)
      .then((res) => (res.ok ? (res.json() as Promise<RehydrateProgressResponseBody>) : null))
      .then((data) => {
        if (cancelled || !data?.success || data.attempts.length === 0) return;
        const attempts: LessonAttempt[] = data.attempts;
        mergeRemoteAttempts(studentId, attempts);
      })
      .catch(() => {
        // Best-effort: localStorage already has this device's own view of progress.
      });

    return () => {
      cancelled = true;
    };
  }, [studentId, mergeRemoteAttempts]);
}

/**
 * Guards a student-facing page (student dashboard, lesson session, progress) behind an active
 * student being set. Redirects to "/" (the Profile Switcher) if none is set — e.g. a fresh
 * browser, or direct navigation to a deep link before picking a profile. Returns `null` while
 * this is still being resolved (first client render, to avoid a server/client markup mismatch —
 * zustand's persisted state isn't available during server rendering) or while redirecting.
 */
export function useRequireActiveStudent(): ActiveStudent | null {
  const activeStudent = useActiveStudentStore((s) => s.activeStudent);
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true); // eslint-disable-line react-hooks/set-state-in-effect -- one-time hydration flag, see parent-dashboard's identical pattern
  }, []);

  useEffect(() => {
    if (hydrated && !activeStudent) {
      router.replace("/");
    }
  }, [hydrated, activeStudent, router]);

  useRehydrateProgressFromCloud(hydrated ? activeStudent?.id : undefined);

  return hydrated ? activeStudent : null;
}
