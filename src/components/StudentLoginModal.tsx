"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, X } from "lucide-react";
import { useActiveStudentStore } from "@/store/activeStudentStore";
import { useProgressStore } from "@/store/progressStore";
import { computeStreak, computeXP } from "@/lib/progress";
import { useT } from "@/lib/i18n";
import type { GetStudentsResponseBody, StudentProfile, VerifyStudentPasscodeResponseBody } from "@/types/student";

/** The landing page's "Enter Student Portal" flow: pick a profile, then enter a 4-digit passcode. */
export default function StudentLoginModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const t = useT();
  const setActiveStudent = useActiveStudentStore((s) => s.setActiveStudent);
  const attemptsByStudent = useProgressStore((s) => s.attemptsByStudent);

  const [students, setStudents] = useState<StudentProfile[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [passcode, setPasscode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/students")
      .then((res) => res.json())
      .then((data: GetStudentsResponseBody) => {
        if (cancelled || !data.success) return;
        if (!data.supabaseConfigured) {
          const fallback = data.students[0];
          const localAttempts = attemptsByStudent[fallback.id] ?? [];
          setStudents([{ ...fallback, xp: computeXP(localAttempts), streak: computeStreak(localAttempts) }]);
        } else {
          setStudents(data.students);
        }
        setSelectedId((prev) => prev ?? data.students[0]?.id ?? null);
      })
      .catch(() => setStudents([]));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- attemptsByStudent is read once at mount for the offline fallback, same pattern the old ProfileSwitcher used
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedId) {
      setError(t("studentLoginSelectFirst"));
      return;
    }
    setVerifying(true);
    setError(null);
    try {
      const res = await fetch("/api/student/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: selectedId, passcode }),
      });
      const data: VerifyStudentPasscodeResponseBody = await res.json();
      if (!res.ok || !data.success || !data.student) {
        setError(data.error ?? t("studentLoginIncorrect"));
        setPasscode("");
        return;
      }
      setActiveStudent({
        id: data.student.id,
        name: data.student.name,
        gradeLevel: data.student.gradeLevel,
        avatar: data.student.avatar,
      });
      router.push("/student");
    } catch {
      setError(t("studentLoginIncorrect"));
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-6 text-left shadow-2xl">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-sky-300">
            <Lock className="h-4 w-4" /> {t("studentLoginTitle")}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("commonClose")}
            className="rounded-full p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-400">{t("studentLoginChooseProfile")}</label>
            {!students ? (
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin" /> {t("landingLoadingProfiles")}
              </div>
            ) : students.length === 0 ? (
              <p className="text-sm text-slate-400">{t("landingNoProfiles")}</p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {students.map((student) => (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => setSelectedId(student.id)}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition ${
                      selectedId === student.id
                        ? "border-sky-500 bg-sky-500/10"
                        : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                    }`}
                  >
                    <span className="text-2xl">{student.avatar}</span>
                    <span className="truncate text-xs font-semibold text-slate-100">{student.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="student-passcode" className="mb-2 block text-xs font-semibold text-slate-400">
              {t("studentLoginPasscodeLabel")}
            </label>
            <input
              id="student-passcode"
              type="password"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              autoComplete="off"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="••••"
              className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2.5 text-center text-lg tracking-[0.5em] text-slate-100 outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            />
          </div>

          {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={verifying || passcode.length !== 4 || !selectedId}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {verifying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> {t("studentLoginVerifying")}
              </>
            ) : (
              t("studentLoginSubmit")
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
