"use client";

import { useState } from "react";
import { KeyRound, Loader2, ShieldCheck } from "lucide-react";
import type { VerifyPinResponseBody } from "@/types/parent";

export default function ParentPinGate({ onSuccess }: { onSuccess: (pin: string) => void }) {
  const [pin, setPin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pin.length !== 4) {
      setError("Please enter all 4 digits.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const data: VerifyPinResponseBody = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error ?? "Incorrect PIN. Please try again.");
        setSubmitting(false);
        return;
      }
      onSuccess(pin);
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-4 rounded-2xl border border-violet-200 bg-white p-8 text-center shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100">
        <ShieldCheck className="h-6 w-6 text-violet-600" />
      </div>
      <div>
        <h1 className="text-lg font-bold text-slate-900">Parent / Teacher Portal</h1>
        <p className="mt-1 text-sm text-slate-500">Enter the 4-digit PIN to view your students&apos; curriculum and analytics.</p>
      </div>
      <form onSubmit={handleSubmit} className="w-full">
        <div className="relative">
          <KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            autoFocus
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
            placeholder="••••"
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-center text-2xl tracking-[0.75em] outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
          />
        </div>
        {error && <p className="mt-2 text-sm font-medium text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={submitting || pin.length !== 4}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Checking..." : "Enter Dashboard"}
        </button>
      </form>
    </div>
  );
}
