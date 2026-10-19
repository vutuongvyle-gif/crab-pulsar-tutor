"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Hand, Loader2 } from "lucide-react";
import { useActiveStudentStore } from "@/store/activeStudentStore";
import { useT } from "@/lib/i18n";

type Status = "idle" | "sending" | "sent" | "error";

/** Floating "Raise hand" button, stacked just above the language switcher. Pings the parents'
 *  Telegram chat (see /api/raise-hand) so they know the student wants someone in the room. Only
 *  shown while a student is logged in, and not on the parent dashboard. */
export default function RaiseHandButton() {
  const t = useT();
  const pathname = usePathname();
  const student = useActiveStudentStore((s) => s.activeStudent);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "sent" && status !== "error") return;
    const timer = setTimeout(() => setStatus("idle"), status === "sent" ? 60_000 : 5_000);
    return () => clearTimeout(timer);
  }, [status]);

  if (!student || pathname === "/" || pathname.startsWith("/parent-dashboard")) return null;

  async function raise() {
    if (status === "sending" || status === "sent" || !student) return;
    setStatus("sending");
    const lessonId = pathname.startsWith("/lesson/") ? decodeURIComponent(pathname.split("/")[2] ?? "") : undefined;
    try {
      const res = await fetch("/api/raise-hand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: student.id, studentName: student.name, lessonId }),
      });
      // 429 = a message went out in the last minute — the parents already know.
      setStatus(res.ok || res.status === 429 ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const label =
    status === "sending" ? t("raiseHandSending") : status === "sent" ? t("raiseHandSent") : status === "error" ? t("raiseHandError") : t("raiseHand");

  return (
    <button
      type="button"
      onClick={raise}
      disabled={status === "sending" || status === "sent"}
      aria-live="polite"
      className={`print:hidden fixed bottom-20 right-5 z-50 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10 transition ${
        status === "sent" ? "bg-emerald-600" : status === "error" ? "bg-rose-600 hover:bg-rose-700" : "bg-amber-500 hover:bg-amber-600"
      }`}
    >
      {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : status === "sent" ? <Check className="h-4 w-4" /> : <Hand className="h-4 w-4" />}
      <span>{label}</span>
    </button>
  );
}
