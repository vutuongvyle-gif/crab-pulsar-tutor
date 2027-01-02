"use client";

import { useEffect, useState } from "react";
import { BookOpenText, LineChart, LogOut, ShieldAlert, Users } from "lucide-react";
import ParentPinGate from "@/components/parent/ParentPinGate";
import CurriculumExplorer from "@/components/parent/CurriculumExplorer";
import AnalyticsDashboard from "@/components/parent/AnalyticsDashboard";
import AdminControls from "@/components/parent/AdminControls";
import StudentManager from "@/components/parent/StudentManager";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useParentViewStore } from "@/store/parentViewStore";
import type { GetStudentsResponseBody, StudentProfile } from "@/types/student";

const PIN_SESSION_KEY = "cpt_parent_pin";
type Tab = "explorer" | "analytics" | "admin" | "students";

export default function ParentDashboardPage() {
  const [pin, setPin] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<Tab>("explorer");

  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);
  // Lifted into a shared store (not local state) so the layout's Sidebar — a sibling of this
  // page, not a child — can read which student is selected and show that student's lesson ticks.
  const selectedStudentId = useParentViewStore((s) => s.selectedStudentId);
  const setSelectedStudentId = useParentViewStore((s) => s.setSelectedStudentId);

  useEffect(() => {
    // One-time hydration-safe read of sessionStorage; rendering null until this runs avoids a
    // server/client markup mismatch (sessionStorage doesn't exist during server rendering).
    try {
      setPin(sessionStorage.getItem(PIN_SESSION_KEY)); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {
      // Private browsing / blocked storage — just fall back to the PIN gate every time.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!pin) return;
    let cancelled = false;
    fetch("/api/students")
      .then((res) => res.json())
      .then((data: GetStudentsResponseBody) => {
        if (cancelled || !data.success) return;
        setStudents(data.students);
        setSupabaseConfigured(data.supabaseConfigured);
        setSelectedStudentId(useParentViewStore.getState().selectedStudentId ?? data.students[0]?.id ?? null);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // setSelectedStudentId is a stable zustand setter, not re-run-worthy like a changing value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  function handleAuthenticated(enteredPin: string) {
    try {
      sessionStorage.setItem(PIN_SESSION_KEY, enteredPin);
    } catch {
      // Non-fatal — the PIN still works for this page load via component state.
    }
    setPin(enteredPin);
  }

  function logOut() {
    try {
      sessionStorage.removeItem(PIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setPin(null);
  }

  function handleStudentCreated(student: StudentProfile) {
    setStudents((prev) => [...prev, student]);
    setSelectedStudentId(student.id);
  }

  function handleStudentArchived(studentId: string) {
    const remaining = students.filter((s) => s.id !== studentId);
    setStudents(remaining);
    if (selectedStudentId === studentId) setSelectedStudentId(remaining[0]?.id ?? null);
  }

  if (!hydrated) return null;

  if (!pin) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center">
        <ParentPinGate onSuccess={handleAuthenticated} />
      </div>
    );
  }

  const selectedStudent = students.find((s) => s.id === selectedStudentId);
  const adminView = selectedStudentId === "admin";

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-400">
            Parent / Teacher Portal
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            Serena & Loc&apos;s Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {students.length > 0 && (
            <select
              value={selectedStudentId ?? ""}
              onChange={(e) => {
                const next = e.target.value;
                setSelectedStudentId(next);
                // Analytics & Admin tabs have no real student to act on in Admin view.
                if (next === "admin") setTab("explorer");
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="admin">👑 Admin (All Unlocked)</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.avatar} {s.name}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={logOut}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <LogOut className="h-3.5 w-3.5" /> Log out
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setTab("explorer")}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold transition ${
            tab === "explorer"
              ? "border-sky-600 text-sky-700 dark:border-sky-400 dark:text-sky-300"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          }`}
        >
          <BookOpenText className="h-4 w-4" /> Curriculum Explorer
        </button>
        {!adminView && (
          <button
            type="button"
            onClick={() => setTab("analytics")}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold transition ${
              tab === "analytics"
                ? "border-sky-600 text-sky-700 dark:border-sky-400 dark:text-sky-300"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <LineChart className="h-4 w-4" /> Analytics & Telemetry
          </button>
        )}
        {!adminView && (
          <button
            type="button"
            onClick={() => setTab("admin")}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold transition ${
              tab === "admin"
                ? "border-sky-600 text-sky-700 dark:border-sky-400 dark:text-sky-300"
                : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <ShieldAlert className="h-4 w-4" /> Admin & Reset
          </button>
        )}
        <button
          type="button"
          onClick={() => setTab("students")}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold transition ${
            tab === "students"
              ? "border-sky-600 text-sky-700 dark:border-sky-400 dark:text-sky-300"
              : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          }`}
        >
          <Users className="h-4 w-4" /> Manage Students
        </button>
      </div>

      {tab === "explorer" && (
        <ErrorBoundary label="Curriculum Explorer" resetKey={`explorer-${selectedStudentId ?? "none"}`}>
          <CurriculumExplorer adminView={adminView} />
        </ErrorBoundary>
      )}
      {tab === "analytics" && (
        <ErrorBoundary label="Analytics & Telemetry" resetKey={`analytics-${selectedStudent?.id ?? "none"}`}>
          {selectedStudent ? (
            <AnalyticsDashboard pin={pin} studentId={selectedStudent.id} studentName={selectedStudent.name} />
          ) : (
            <p className="text-sm text-slate-500">Loading students...</p>
          )}
        </ErrorBoundary>
      )}
      {tab === "admin" && (
        <ErrorBoundary label="Admin & Reset" resetKey={`admin-${selectedStudent?.id ?? "none"}`}>
          {selectedStudent ? (
            <AdminControls pin={pin} studentId={selectedStudent.id} studentName={selectedStudent.name} />
          ) : (
            <p className="text-sm text-slate-500">Loading students...</p>
          )}
        </ErrorBoundary>
      )}
      {tab === "students" && (
        <ErrorBoundary label="Manage Students" resetKey="students">
          <StudentManager
            pin={pin}
            students={students}
            supabaseConfigured={supabaseConfigured}
            onStudentCreated={handleStudentCreated}
            onStudentArchived={handleStudentArchived}
          />
        </ErrorBoundary>
      )}
    </div>
  );
}
