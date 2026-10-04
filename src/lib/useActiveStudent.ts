"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useActiveStudentStore, type ActiveStudent } from "@/store/activeStudentStore";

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

  return hydrated ? activeStudent : null;
}
