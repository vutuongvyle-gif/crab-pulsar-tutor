"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, X } from "lucide-react";

const SEVERITY_CLASSES = {
  amber: {
    border: "border-amber-300",
    text: "text-amber-700",
    button: "bg-amber-600 hover:bg-amber-700",
  },
  red: {
    border: "border-rose-300",
    text: "text-rose-700",
    button: "bg-rose-600 hover:bg-rose-700",
  },
} as const;

export default function ResetConfirmModal({
  title,
  description,
  severity,
  confirmWord,
  pin,
  onConfirm,
  onClose,
}: {
  title: string;
  description: string;
  severity: "amber" | "red";
  /** If set, the parent must also type this exact word (e.g. "RESET") — extra friction for the most destructive action. */
  confirmWord?: string;
  pin: string;
  onConfirm: () => Promise<{ success: boolean; error?: string }>;
  onClose: () => void;
}) {
  const [enteredPin, setEnteredPin] = useState("");
  const [typedWord, setTypedWord] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const classes = SEVERITY_CLASSES[severity];
  const pinOk = enteredPin.length === 4 && enteredPin === pin;
  const wordOk = !confirmWord || typedWord.trim().toUpperCase() === confirmWord;
  const canSubmit = pinOk && wordOk && !submitting;

  async function handleConfirm() {
    setSubmitting(true);
    setError(null);
    const result = await onConfirm();
    setSubmitting(false);
    if (result.success) setDone(true);
    else setError(result.error ?? "Something went wrong. Please try again.");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className={`w-full max-w-sm rounded-2xl border-2 ${classes.border} bg-white p-6 shadow-xl`}>
        <div className="mb-3 flex items-start justify-between gap-3">
          <p className={`flex items-center gap-2 font-bold ${classes.text}`}>
            <AlertTriangle className="h-5 w-5 shrink-0" /> {title}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="py-4 text-center">
            <p className="text-sm font-semibold text-emerald-700">Done — this action has been completed.</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-slate-600">{description}</p>

            <label className="mb-1 block text-xs font-semibold text-slate-500">Confirm your PIN</label>
            <input
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              autoFocus
              value={enteredPin}
              onChange={(e) => setEnteredPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
              placeholder="••••"
              className="mb-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-center text-lg tracking-[0.5em] outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
            />

            {confirmWord && (
              <>
                <label className="mb-1 block text-xs font-semibold text-slate-500">
                  Type &quot;{confirmWord}&quot; to confirm
                </label>
                <input
                  type="text"
                  value={typedWord}
                  onChange={(e) => setTypedWord(e.target.value)}
                  placeholder={confirmWord}
                  className="mb-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
                />
              </>
            )}

            {error && <p className="mb-3 text-xs font-medium text-rose-600">{error}</p>}

            <button
              type="button"
              onClick={handleConfirm}
              disabled={!canSubmit}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 ${classes.button}`}
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Working..." : "Confirm"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
