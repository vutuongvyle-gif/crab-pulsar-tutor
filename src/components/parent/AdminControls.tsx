"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Download,
  Loader2,
  RotateCcw,
  Save,
  Settings,
  ShieldAlert,
} from "lucide-react";
import { useProgressStore } from "@/store/progressStore";
import { useSettingsStore } from "@/store/settingsStore";
import { getLessonsForWeek, WEEK_META } from "@/data/curriculum";
import { getWeekDateRange } from "@/lib/weeks";
import { useSyncRemoteProgress } from "@/lib/useSyncRemoteProgress";
import ResetConfirmModal from "./ResetConfirmModal";
import type { LessonAttempt } from "@/types/progress";
import type { LessonOverrideResponseBody } from "@/types/parent";
import type {
  FullParentSettingsResponseBody,
  ResetRequestBody,
  ResetResponseBody,
  SaveParentSettingsResponseBody,
} from "@/types/settings";

type ResetModalState = { scope: "today" | "week" | "full"; week?: number } | null;

/** Stable empty-array reference, matching AnalyticsDashboard's Array.isArray guard. */
const EMPTY_ATTEMPTS: LessonAttempt[] = [];

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportJSON(studentId: string, attempts: LessonAttempt[]) {
  downloadFile(
    `crab-pulsar-learning-logs-${studentId}-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(attempts, null, 2),
    "application/json"
  );
}

function exportCSV(studentId: string, attempts: LessonAttempt[]) {
  const headers = [
    "lessonId",
    "date",
    "subject",
    "topic",
    "quizCorrect",
    "quizTotal",
    "flashcardsReviewed",
    "durationMinutes",
    "videoWatchPercent",
    "visualModelOpened",
    "simulatorEngaged",
    "onSchedule",
    "signedOff",
  ];
  const rows = attempts.map((a) => [
    a.lessonId,
    a.dateISO,
    a.subject,
    a.topic,
    a.quiz?.correct ?? "",
    a.quiz?.total ?? "",
    a.flashcardsReviewed,
    a.durationMinutes,
    a.videoWatchPercent ?? "",
    a.visualModelOpened ?? "",
    a.simulatorEngaged ?? "",
    a.onSchedule ?? "",
    a.signedOff ?? "",
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  downloadFile(`crab-pulsar-learning-logs-${studentId}-${new Date().toISOString().slice(0, 10)}.csv`, csv, "text/csv");
}

export default function AdminControls({ pin, studentId, studentName }: { pin: string; studentId: string; studentName: string }) {
  // This is a parent's browser, not the student's own — pull their real completion history down
  // before the checklist below reads `attempts` to decide each lesson's current state.
  useSyncRemoteProgress(studentId);

  const rawAttempts = useProgressStore((s) => s.attemptsByStudent[studentId]);
  // Array.isArray, not just `?? []` — guards the CSV/JSON export below against a corrupted/legacy
  // localStorage value that isn't actually an array.
  const attempts = Array.isArray(rawAttempts) ? rawAttempts : EMPTY_ATTEMPTS;
  const clearAttemptsOnDate = useProgressStore((s) => s.clearAttemptsOnDate);
  const clearAttemptsInRange = useProgressStore((s) => s.clearAttemptsInRange);
  const clearWeeklyReportCard = useProgressStore((s) => s.clearWeeklyReportCard);
  const recordCompletion = useProgressStore((s) => s.recordCompletion);
  const clearAttempt = useProgressStore((s) => s.clearAttempt);
  const resetStudentLocal = useProgressStore((s) => s.resetStudent);

  const [overrideWeek, setOverrideWeek] = useState(WEEK_META[0]?.week ?? 1);
  const [overridingLessonId, setOverridingLessonId] = useState<string | null>(null);
  const [overrideError, setOverrideError] = useState<string | null>(null);

  async function toggleLessonOverride(lesson: { id: string; subject: string; title: string }, isDone: boolean) {
    setOverridingLessonId(lesson.id);
    setOverrideError(null);
    try {
      const res = await fetch("/api/parent/lesson-override", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          studentId,
          lessonId: lesson.id,
          subject: lesson.subject,
          topic: lesson.title,
          action: isDone ? "undo" : "complete",
        }),
      });
      const data: LessonOverrideResponseBody = await res.json();
      if (!res.ok || !data.success) {
        setOverrideError(data.error ?? "Couldn't update that lesson.");
        return;
      }
      if (isDone) {
        clearAttempt(studentId, lesson.id);
      } else {
        recordCompletion(studentId, {
          lessonId: lesson.id,
          dateISO: new Date().toISOString(),
          subject: lesson.subject as LessonAttempt["subject"],
          topic: lesson.title,
          quiz: null,
          flashcardsReviewed: 0,
          durationMinutes: 0,
          signedOff: true,
        });
      }
    } catch {
      setOverrideError("Couldn't reach the server.");
    } finally {
      setOverridingLessonId(null);
    }
  }

  const setStoredLockOverride = useSettingsStore((s) => s.setLessonLockOverride);
  const setStoredThreshold = useSettingsStore((s) => s.setVideoWatchThreshold);
  const setStoredGuidance = useSettingsStore((s) => s.setAiCustomGuidance);

  const [lockOverride, setLockOverride] = useState(false);
  const [threshold, setThreshold] = useState(80);
  const [guidance, setGuidance] = useState("");
  const [loadingSettings, setLoadingSettings] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsStatus, setSettingsStatus] = useState<"idle" | "saved" | "error">("idle");
  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [settingsLoadNotice, setSettingsLoadNotice] = useState<string | null>(null);

  const [resetWeek, setResetWeek] = useState(WEEK_META[WEEK_META.length - 1]?.week ?? 1);
  const [modal, setModal] = useState<ResetModalState>(null);

  // Loads this student's current settings (including AI Custom Guidance, which the public
  // GET /api/parent/settings deliberately never exposes — see /api/parent/settings/full).
  useEffect(() => {
    let cancelled = false;
    setLoadingSettings(true); // eslint-disable-line react-hooks/set-state-in-effect -- resets the loading flag when the selected student changes, before the fetch below resolves
    setSettingsLoadNotice(null);
    fetch("/api/parent/settings/full", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin, studentId }),
    })
      .then((res) => res.json())
      .then((data: FullParentSettingsResponseBody) => {
        if (cancelled) return;
        if (!data.success) {
          // Settings state already defaults cleanly (lockOverride=false, threshold=80,
          // guidance="") via useState above — just let the parent know those are placeholders.
          setSettingsLoadNotice(data.error ?? "Couldn't load current settings — showing defaults.");
          return;
        }
        setLockOverride(data.lessonLockOverride ?? false);
        setThreshold(data.videoWatchThreshold ?? 80);
        setGuidance(data.aiCustomGuidance ?? "");
      })
      .catch(() => {
        if (!cancelled) setSettingsLoadNotice("Couldn't reach the server — showing default settings.");
      })
      .finally(() => {
        if (!cancelled) setLoadingSettings(false);
      });
    return () => {
      cancelled = true;
    };
  }, [pin, studentId]);

  async function saveSettings() {
    setSavingSettings(true);
    setSettingsStatus("idle");
    setSettingsError(null);
    // Optimistic local update — applies instantly even without Supabase, and on whatever device
    // this student shares with this one.
    setStoredLockOverride(studentId, lockOverride);
    setStoredThreshold(studentId, threshold);
    setStoredGuidance(studentId, guidance);
    try {
      const res = await fetch("/api/parent/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          studentId,
          lessonLockOverride: lockOverride,
          videoWatchThreshold: threshold,
          aiCustomGuidance: guidance,
        }),
      });
      const data: SaveParentSettingsResponseBody = await res.json();
      if (!res.ok || !data.success) {
        setSettingsError(data.error ?? "Couldn't save settings.");
        setSettingsStatus("error");
        return;
      }
      setSettingsStatus("saved");
    } catch {
      setSettingsError("Couldn't reach the server.");
      setSettingsStatus("error");
    } finally {
      setSavingSettings(false);
    }
  }

  async function performReset(): Promise<{ success: boolean; error?: string }> {
    if (!modal) return { success: false, error: "No reset selected." };

    const body: ResetRequestBody = { pin, studentId, scope: modal.scope };
    if (modal.scope === "week" && modal.week) {
      const range = getWeekDateRange(getLessonsForWeek(modal.week));
      body.week = modal.week;
      body.weekStartISO = range.startISO;
      body.weekEndISO = range.endISO;
    }

    try {
      const res = await fetch("/api/parent/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data: ResetResponseBody = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, error: data.error ?? "Reset failed." };
      }

      // Local fallback — only meaningfully applies on a device this student shares with this one,
      // same cross-device limitation as the rest of this app's local-first/cloud-mirror design.
      if (modal.scope === "today") {
        clearAttemptsOnDate(studentId, new Date().toISOString());
      } else if (modal.scope === "week" && modal.week) {
        const range = getWeekDateRange(getLessonsForWeek(modal.week));
        clearAttemptsInRange(studentId, range.startISO, range.endISO);
        clearWeeklyReportCard(studentId, modal.week);
      } else if (modal.scope === "full") {
        resetStudentLocal(studentId);
      }
      return { success: true };
    } catch {
      return { success: false, error: "Couldn't reach the server." };
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="mb-4 flex items-center gap-2 font-semibold text-slate-800">
          <Settings className="h-4 w-4 text-sky-600" /> Curriculum & AI Settings
        </p>
        {settingsLoadNotice && (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {settingsLoadNotice}
          </div>
        )}

        <div className="space-y-5">
          <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-3">
            <span>
              <span className="block text-sm font-semibold text-slate-800">Lesson Lock Override</span>
              <span className="block text-xs text-slate-500">
                When on, {studentName} can open any upcoming lesson in the current week early.
              </span>
            </span>
            <input
              type="checkbox"
              checked={lockOverride}
              onChange={(e) => setLockOverride(e.target.checked)}
              className="h-5 w-5 shrink-0 accent-sky-600"
            />
          </label>

          <div className="rounded-xl border border-slate-100 p-3">
            <span className="block text-sm font-semibold text-slate-800">Video Completion Threshold</span>
            <span className="block text-xs text-slate-500">
              How much of a lesson video {studentName} must watch to unlock the quiz.
            </span>
            <div className="mt-2 flex gap-2">
              {[50, 80, 100].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setThreshold(v)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                    threshold === v ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {v}%
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 p-3">
            <span className="block text-sm font-semibold text-slate-800">AI Custom Guidance</span>
            <span className="block text-xs text-slate-500">
              Appended to the tutor&apos;s system prompt for every chat reply — it can never override the
              no-direct-answers rule.
            </span>
            <textarea
              value={guidance}
              onChange={(e) => setGuidance(e.target.value.slice(0, 2000))}
              rows={3}
              placeholder='e.g. "Focus on reminding them to show their working clearly."'
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={saveSettings}
              disabled={savingSettings || loadingSettings}
              className="flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              <Save className="h-4 w-4" /> Save Settings
            </button>
            {loadingSettings && <p className="text-xs text-slate-400">Loading current settings...</p>}
            {settingsStatus === "saved" && <p className="text-xs font-medium text-emerald-600">Saved.</p>}
            {settingsStatus === "error" && <p className="text-xs font-medium text-rose-600">{settingsError}</p>}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="mb-1 flex items-center gap-2 font-semibold text-slate-800">
          <ShieldAlert className="h-4 w-4 text-rose-600" /> Administrative Controls & Reset
        </p>
        <p className="mb-4 text-xs text-slate-500">Every action below asks for your PIN again to confirm.</p>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="font-semibold text-amber-900">Reset Today&apos;s Session</p>
            <p className="mt-1 text-xs text-amber-700">
              Clears today&apos;s lesson log and chat, and unlocks re-watching the video and retaking the quiz.
            </p>
            <button
              type="button"
              onClick={() => setModal({ scope: "today" })}
              className="mt-3 flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Today
            </button>
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
            <p className="font-semibold text-amber-900">Reset Current Week</p>
            <p className="mt-1 text-xs text-amber-700">
              Clears all lesson logs, quizzes, and the AI report card for the selected week.
            </p>
            <select
              value={resetWeek}
              onChange={(e) => setResetWeek(Number(e.target.value))}
              className="mt-2 w-full rounded-lg border border-amber-200 bg-white px-2 py-1 text-xs"
            >
              {WEEK_META.map((w) => (
                <option key={w.week} value={w.week}>
                  Week {w.week} — {w.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setModal({ scope: "week", week: resetWeek })}
              className="mt-3 flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Week {resetWeek}
            </button>
          </div>

          <div className="rounded-xl border border-rose-300 bg-rose-50 p-4">
            <p className="font-semibold text-rose-900">Full Reset (Start Fresh)</p>
            <p className="mt-1 text-xs text-rose-700">
              Resets XP, streak, badges, and every lesson history back to Day 1. This cannot be undone.
            </p>
            <button
              type="button"
              onClick={() => setModal({ scope: "full" })}
              className="mt-3 flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <AlertTriangle className="h-3.5 w-3.5" /> Full Reset
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="mb-1 flex items-center gap-2 font-semibold text-slate-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Lesson Completion Override
        </p>
        <p className="mb-4 text-xs text-slate-500">
          Mark a lesson Done if {studentName} finished it but it never synced, or undo one marked by mistake.
        </p>

        <select
          value={overrideWeek}
          onChange={(e) => setOverrideWeek(Number(e.target.value))}
          className="mb-3 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs sm:w-auto"
        >
          {WEEK_META.map((w) => (
            <option key={w.week} value={w.week}>
              Week {w.week} — {w.title}
            </option>
          ))}
        </select>

        {overrideError && <p className="mb-3 text-xs font-medium text-rose-600">{overrideError}</p>}

        <div className="flex flex-col gap-1.5">
          {getLessonsForWeek(overrideWeek).map((lesson) => {
            const isDone = attempts.some((a) => a.lessonId === lesson.id);
            const isBusy = overridingLessonId === lesson.id;
            return (
              <div
                key={lesson.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2"
              >
                <span className="flex items-center gap-2 text-sm text-slate-700">
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-300" />
                  )}
                  <span className="font-medium text-slate-400">{lesson.day}</span> {lesson.title}
                </span>
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => toggleLessonOverride(lesson, isDone)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-50 ${
                    isDone
                      ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      : "bg-emerald-600 text-white hover:bg-emerald-700"
                  }`}
                >
                  {isBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {isDone ? "Undo" : "Mark Done"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
          <Download className="h-4 w-4 text-sky-600" /> Export Learning Logs
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => exportJSON(studentId, attempts)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => exportCSV(studentId, attempts)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            Export CSV
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-400">
          Exports this device&apos;s local learning history for {studentName} ({attempts.length} session
          {attempts.length === 1 ? "" : "s"}).
        </p>
      </section>

      {modal && (
        <ResetConfirmModal
          pin={pin}
          title={
            modal.scope === "full"
              ? "Full Reset — Start Fresh"
              : modal.scope === "week"
                ? `Reset Week ${modal.week}`
                : "Reset Today's Session"
          }
          description={
            modal.scope === "full"
              ? `This permanently deletes ${studentName}'s entire XP, streak, badges, and lesson history — locally and in the cloud. This cannot be undone.`
              : modal.scope === "week"
                ? `This permanently deletes all lesson logs, quiz scores, and the AI report card for Week ${modal.week}.`
                : `This clears today's lesson log and chat history, so ${studentName} can rewatch the video and retake the quiz from scratch.`
          }
          severity={modal.scope === "full" ? "red" : "amber"}
          confirmWord={modal.scope === "full" ? "RESET" : undefined}
          onConfirm={performReset}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
