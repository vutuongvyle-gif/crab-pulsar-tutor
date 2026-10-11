"use client";

import { useEffect } from "react";
import { useProgressStore } from "@/store/progressStore";
import type { RehydrateProgressResponseBody } from "@/types/progressSync";

/** Student ids already fetched this page session — avoids re-fetching every re-render as the
 *  parent flips between tabs/students, module-scoped like useActiveStudent's rehydrate guard. */
const fetchedForStudent = new Set<string>();

/**
 * Pulls a student's `lesson_history` rows from Supabase (see /api/progress/rehydrate) into
 * `progressStore`, for views that don't already have that student's data locally — the Parent
 * Portal's Sidebar ticks and Admin Controls lesson-override checklist, where the browser being
 * used is a parent's device, not the student's own. No PIN required: the endpoint only returns
 * that one student's own completion history. Best-effort and silent on failure.
 */
export function useSyncRemoteProgress(studentId: string | null | undefined) {
  const mergeRemoteAttempts = useProgressStore((s) => s.mergeRemoteAttempts);

  useEffect(() => {
    if (!studentId || fetchedForStudent.has(studentId)) return;
    fetchedForStudent.add(studentId);

    let cancelled = false;
    fetch(`/api/progress/rehydrate?studentId=${encodeURIComponent(studentId)}`)
      .then((res) => (res.ok ? (res.json() as Promise<RehydrateProgressResponseBody>) : null))
      .then((data) => {
        if (cancelled || !data?.success || data.attempts.length === 0) return;
        mergeRemoteAttempts(studentId, data.attempts);
      })
      .catch(() => {
        fetchedForStudent.delete(studentId); // allow a retry on a later mount
      });

    return () => {
      cancelled = true;
    };
  }, [studentId, mergeRemoteAttempts]);
}
