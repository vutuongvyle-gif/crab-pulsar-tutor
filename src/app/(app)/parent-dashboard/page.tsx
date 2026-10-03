"use client";

import { useEffect, useState } from "react";
import { BookOpenText, LineChart, LogOut, ShieldAlert } from "lucide-react";
import ParentPinGate from "@/components/parent/ParentPinGate";
import CurriculumExplorer from "@/components/parent/CurriculumExplorer";
import AnalyticsDashboard from "@/components/parent/AnalyticsDashboard";
import AdminControls from "@/components/parent/AdminControls";

const PIN_SESSION_KEY = "cpt_parent_pin";
type Tab = "explorer" | "analytics" | "admin";

export default function ParentDashboardPage() {
  const [pin, setPin] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<Tab>("explorer");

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

  if (!hydrated) return null;

  if (!pin) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center">
        <ParentPinGate onSuccess={handleAuthenticated} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">Parent / Teacher Portal</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Serena & Loc&apos;s Dashboard</h1>
        </div>
        <button
          type="button"
          onClick={logOut}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50"
        >
          <LogOut className="h-3.5 w-3.5" /> Log out
        </button>
      </div>

      <div className="mb-6 flex gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setTab("explorer")}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold ${
            tab === "explorer" ? "border-sky-600 text-sky-700" : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          <BookOpenText className="h-4 w-4" /> Curriculum Explorer
        </button>
        <button
          type="button"
          onClick={() => setTab("analytics")}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold ${
            tab === "analytics" ? "border-sky-600 text-sky-700" : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          <LineChart className="h-4 w-4" /> Analytics & Telemetry
        </button>
        <button
          type="button"
          onClick={() => setTab("admin")}
          className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-semibold ${
            tab === "admin" ? "border-sky-600 text-sky-700" : "border-transparent text-slate-400 hover:text-slate-600"
          }`}
        >
          <ShieldAlert className="h-4 w-4" /> Admin & Reset
        </button>
      </div>

      {tab === "explorer" && <CurriculumExplorer />}
      {tab === "analytics" && <AnalyticsDashboard pin={pin} />}
      {tab === "admin" && <AdminControls pin={pin} />}
    </div>
  );
}
