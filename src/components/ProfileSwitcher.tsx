"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Flame, Loader2, Zap } from "lucide-react";
import { useActiveStudentStore } from "@/store/activeStudentStore";
import { useProgressStore } from "@/store/progressStore";
import { computeStreak, computeXP } from "@/lib/progress";
import { useT } from "@/lib/i18n";
import type { GetStudentsResponseBody, StudentProfile } from "@/types/student";

export default function ProfileSwitcher() {
  const router = useRouter();
  const t = useT();
  const setActiveStudent = useActiveStudentStore((s) => s.setActiveStudent);
  const attemptsByStudent = useProgressStore((s) => s.attemptsByStudent);

  const [students, setStudents] = useState<StudentProfile[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/students")
      .then((res) => res.json())
      .then((data: GetStudentsResponseBody) => {
        if (cancelled || !data.success) return;
        if (!data.supabaseConfigured) {
          // Offline single-device fallback — the one built-in default student, with this
          // device's real local XP/streak (a server route can't see localStorage).
          const fallback = data.students[0];
          const localAttempts = attemptsByStudent[fallback.id] ?? [];
          setStudents([{ ...fallback, xp: computeXP(localAttempts), streak: computeStreak(localAttempts) }]);
        } else {
          setStudents(data.students);
        }
      })
      .catch(() => setStudents([]))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- attemptsByStudent is read once at mount for the offline fallback; a later local change doesn't need to re-trigger this network fetch
  }, []);

  function choose(student: StudentProfile) {
    setActiveStudent({ id: student.id, name: student.name, gradeLevel: student.gradeLevel, avatar: student.avatar });
    router.push("/student");
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <Loader2 className="h-4 w-4 animate-spin" /> {t("landingLoadingProfiles")}
      </div>
    );
  }

  if (!students || students.length === 0) {
    return <p className="text-sm text-slate-400">{t("landingNoProfiles")}</p>;
  }

  // A single student fills the whole left column as one full-height panel matching the Parent
  // Portal card beside it; multiple students fall back to a compact inner grid so the column
  // stays readable instead of stretching one card to an awkward height.
  const multiple = students.length > 1;

  return (
    <div className={multiple ? "grid h-full w-full auto-rows-fr gap-3 sm:grid-cols-2" : "h-full w-full"}>
      {students.map((student) => (
        <button
          key={student.id}
          type="button"
          onClick={() => choose(student)}
          className="group flex h-full min-h-[11rem] flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition hover:border-sky-500/50 hover:bg-slate-900"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/10 text-2xl">
            {student.avatar}
          </span>
          <span className="mt-3 font-semibold text-slate-100">{student.name}</span>
          <span className="text-xs text-slate-400">{student.gradeLevel}</span>
          <div className="mt-3 flex items-center gap-3 text-sm font-medium text-amber-200">
            <span className="flex items-center gap-1">
              <Flame className="h-4 w-4 text-orange-400" /> {student.streak} {t("landingDaysStreak")}
            </span>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1">
              <Zap className="h-4 w-4 text-amber-300" /> {student.xp.toLocaleString("en-NZ")} XP
            </span>
          </div>
          <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-sky-400 group-hover:text-sky-300">
            {t("landingStartLearning")} <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      ))}
    </div>
  );
}
