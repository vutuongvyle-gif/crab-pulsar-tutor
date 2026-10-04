"use client";

import { useState } from "react";
import { KeyRound, Loader2, PartyPopper, X } from "lucide-react";
import type { NotifyResponseBody, SessionSummary } from "@/types/session";
import { useProgressStore } from "@/store/progressStore";
import { buildPerformanceNotes, computeBadges, computeStreak, computeWeakTopics, computeXP } from "@/lib/progress";

export default function ParentSignoffModal({
  open,
  onClose,
  summary,
  lessonId,
  studentId,
  studentName,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  summary: SessionSummary;
  lessonId: string;
  studentId: string;
  studentName: string;
  onSuccess: () => void;
}) {
  const [pin, setPin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);
  const attempts = useProgressStore((s) => s.attemptsByStudent[studentId] ?? []);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pin.length !== 4) {
      setError("Please enter all 4 digits.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          studentId,
          summary,
          lessonId,
          progress: {
            xp: computeXP(attempts),
            streak: computeStreak(attempts),
            badges: computeBadges(attempts).map((b) => b.id),
            weakTopics: computeWeakTopics(attempts).map((w) => w.topic),
            performanceNotes: buildPerformanceNotes(attempts),
          },
        }),
      });
      const data: NotifyResponseBody = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      setSuccess(true);
      setCloudSynced(!!data.cloudSynced);
      setSubmitting(false);
      onSuccess();
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="print:hidden fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-bold text-slate-800">Parent Sign-off</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <PartyPopper className="h-10 w-10 text-amber-500" />
            <p className="font-semibold text-slate-800">Session signed off!</p>
            <p className="text-sm text-slate-500">
              A summary has been sent to Mum &amp; Dad on Telegram. Great work, {studentName}!
            </p>
            {cloudSynced && <p className="text-xs text-slate-400">☁️ Also backed up to the cloud.</p>}
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="mb-4 text-sm text-slate-500">
              Mum or Dad: enter the 4-digit PIN to confirm {studentName} has completed this session.
            </p>
            <input
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              autoFocus
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
              placeholder="••••"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-center text-2xl tracking-[0.75em] outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
            />
            {error && <p className="mt-2 text-sm font-medium text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={submitting || pin.length !== 4}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Signing off..." : "Confirm Sign-off"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
