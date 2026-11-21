"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Bell,
  Film,
  FlaskConical,
  Loader2,
  MessageSquareText,
  ShieldAlert,
  Sparkles,
  Target,
} from "lucide-react";
import { useProgressStore } from "@/store/progressStore";
import { buildPerformanceNotes, computeBadges, computeStreak, computeWeakTopics, computeXP } from "@/lib/progress";
import { LESSONS } from "@/data/curriculum";
import { percentTrue } from "@/lib/lessonHistoryRows";
import type {
  ChatAuditSession,
  AnalyticsKpis,
  DayActivity,
  ParentAnalyticsResponseBody,
  TestTelegramResponseBody,
} from "@/types/parent";
import type { NotifyResponseBody } from "@/types/session";
import type { LessonAttempt } from "@/types/progress";

/** Stable empty-array reference — keeps useMemo deps from churning every render when a student
 *  has no (or corrupted) local attempts data; see the Array.isArray guard below. */
const EMPTY_ATTEMPTS: LessonAttempt[] = [];

function KpiCard({
  icon: Icon,
  label,
  value,
  tone = "slate",
}: {
  icon: typeof Film;
  label: string;
  value: string;
  tone?: "slate" | "emerald" | "amber";
}) {
  const toneClass = {
    slate: "text-slate-600",
    emerald: "text-emerald-600",
    amber: "text-amber-600",
  }[tone];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <Icon className={`h-5 w-5 ${toneClass}`} />
      <p className="mt-2 text-xl font-bold text-slate-900">{value}</p>
      <p className="text-xs font-medium text-slate-400">{label}</p>
    </div>
  );
}

function formatDate(iso: string | null): string {
  if (!iso) return "No activity yet";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-NZ", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

/** Local-device fallback for the KPI row + 7-day table when Supabase isn't configured. */
function buildLocalKpisAndDays(attempts: LessonAttempt[]): {
  kpis: AnalyticsKpis;
  days: DayActivity[];
} {
  // Defensive against legacy/corrupted localStorage records missing fields this relies on
  // (e.g. a pre-migration attempt with no dateISO) — a bare `.localeCompare`/`new Date()` on an
  // undefined field would throw during render and, without a boundary, take the whole tab down.
  const safeAttempts = attempts.filter((a): a is LessonAttempt => a != null && typeof a.dateISO === "string");
  const sorted = [...safeAttempts].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
  const latest = sorted[0];
  const watchPercents = safeAttempts.map((a) => a.videoWatchPercent).filter((v): v is number => v != null);
  const visualFlags = safeAttempts.map((a) => a.visualModelOpened).filter((v): v is boolean => v != null);
  const latestQuizAttempt = sorted.find((a) => a.quiz && a.quiz.total > 0);

  const cutoff = new Date();
  cutoff.setUTCDate(cutoff.getUTCDate() - 7);
  const recent = safeAttempts.filter((a) => new Date(a.dateISO) >= cutoff);
  const byDate = new Map<string, DayActivity>();
  for (const a of recent) {
    const key = a.dateISO.slice(0, 10);
    const entry = byDate.get(key) ?? { dateISO: key, durationMinutes: 0, completions: 0, quizCorrect: 0, quizTotal: 0 };
    entry.durationMinutes += a.durationMinutes ?? 0;
    entry.completions += 1;
    entry.quizCorrect += a.quiz?.correct ?? 0;
    entry.quizTotal += a.quiz?.total ?? 0;
    byDate.set(key, entry);
  }

  return {
    kpis: {
      lastActiveISO: latest?.dateISO ?? null,
      onSchedule: latest?.onSchedule ?? null,
      avgVideoWatchPercent:
        watchPercents.length > 0 ? Math.round(watchPercents.reduce((a, b) => a + b, 0) / watchPercents.length) : null,
      visualEngagementPercent:
        visualFlags.length > 0 ? Math.round((visualFlags.filter(Boolean).length / visualFlags.length) * 100) : null,
      simulatorEngagementPercent: percentTrue(safeAttempts.map((a) => a.simulatorEngaged)),
      latestQuizAccuracyPercent: latestQuizAttempt?.quiz
        ? Math.round((latestQuizAttempt.quiz.correct / latestQuizAttempt.quiz.total) * 100)
        : null,
    },
    days: Array.from(byDate.values()).sort((a, b) => b.dateISO.localeCompare(a.dateISO)),
  };
}

function ChatAuditPanel({
  sessions,
  summary,
  studentName,
}: {
  sessions: ChatAuditSession[];
  summary: string;
  studentName: string;
}) {
  const lessonTitleById = useMemo(() => new Map(LESSONS.map((l) => [l.id, l.title])), []);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
        <p className="flex items-center gap-2 font-semibold text-violet-900">
          <Sparkles className="h-4 w-4" /> AI Pedagogical Summary
        </p>
        <p className="mt-2 text-sm leading-relaxed text-violet-900">{summary}</p>
      </div>

      {sessions.length === 0 ? (
        <p className="text-sm text-slate-500">No tutor chat sessions recorded yet.</p>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => (
            <details key={session.sessionId} className="rounded-xl border border-slate-200 bg-white p-3">
              <summary className="cursor-pointer text-sm font-semibold text-slate-700">
                {session.lessonId ? (lessonTitleById.get(session.lessonId) ?? session.lessonId) : "General chat"} ·{" "}
                {session.turns.length} message{session.turns.length === 1 ? "" : "s"}
              </summary>
              <div className="mt-3 space-y-2">
                {session.turns.map((turn, i) => (
                  <div
                    key={i}
                    className={`rounded-lg px-3 py-2 text-sm ${
                      turn.role === "user" ? "bg-sky-50 text-sky-900" : "bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span className="mr-1.5 font-semibold">{turn.role === "user" ? `${studentName}:` : "Tutor:"}</span>
                    {turn.content}
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AnalyticsDashboard({
  pin,
  studentId,
  studentName,
}: {
  pin: string;
  studentId: string;
  studentName: string;
}) {
  const rawAttempts = useProgressStore((s) => s.attemptsByStudent[studentId]);
  // Array.isArray, not just `?? []` — guards against a corrupted/legacy localStorage value that
  // isn't an array at all, which would otherwise throw on first `.filter`/`.sort`/spread below.
  const attempts = Array.isArray(rawAttempts) ? rawAttempts : EMPTY_ATTEMPTS;
  const markSignedOff = useProgressStore((s) => s.markSignedOff);

  const [cloud, setCloud] = useState<ParentAnalyticsResponseBody | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [telegramStatus, setTelegramStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [signoffStatus, setSignoffStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [signoffTarget, setSignoffTarget] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/parent/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin, studentId, studentName }),
        });
        const data: ParentAnalyticsResponseBody = await res.json();
        if (!cancelled) {
          if (!res.ok || !data.success) {
            setLoadError(data.error ?? "Couldn't load analytics.");
          } else {
            setCloud(data);
          }
        }
      } catch {
        if (!cancelled) setLoadError("Couldn't reach the server.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [pin, studentId, studentName]);

  const local = useMemo(() => buildLocalKpisAndDays(attempts), [attempts]);
  const supabaseConfigured = cloud?.supabaseConfigured ?? false;
  const kpis = supabaseConfigured && cloud?.kpis ? cloud.kpis : local.kpis;
  const days = (supabaseConfigured && cloud?.last7Days ? cloud.last7Days : local.days) ?? [];
  const hasAnyTelemetry = attempts.length > 0 || days.length > 0 || (cloud?.chatSessions?.length ?? 0) > 0;

  const unsignedAttempts = [...attempts]
    .filter((a) => a != null && typeof a.dateISO === "string" && !a.signedOff)
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));

  async function sendTelegramTest() {
    setTelegramStatus("sending");
    try {
      const res = await fetch("/api/parent/test-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const data: TestTelegramResponseBody = await res.json();
      setTelegramStatus(data.success ? "sent" : "error");
    } catch {
      setTelegramStatus("error");
    }
  }

  async function manualSignOff() {
    const [lessonId, dateISO] = signoffTarget.split("::");
    const attempt = attempts.find((a) => a.lessonId === lessonId && a.dateISO === dateISO);
    if (!attempt) return;

    setSignoffStatus("sending");
    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          studentId,
          lessonId: attempt.lessonId,
          summary: {
            dateISO: attempt.dateISO,
            durationMinutes: attempt.durationMinutes,
            subject: attempt.subject,
            topic: attempt.topic,
            quiz: attempt.quiz,
            flashcardsReviewed: attempt.flashcardsReviewed,
            videoWatchPercent: attempt.videoWatchPercent,
            visualModelOpened: attempt.visualModelOpened,
            simulatorEngaged: attempt.simulatorEngaged,
            onSchedule: attempt.onSchedule,
          },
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
      if (data.success) {
        markSignedOff(studentId, attempt.lessonId, attempt.dateISO);
        setSignoffStatus("done");
        setSignoffTarget("");
      } else {
        setSignoffStatus("error");
      }
    } catch {
      setSignoffStatus("error");
    }
  }

  return (
    <div className="space-y-8">
      {!supabaseConfigured && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            Supabase isn&apos;t connected, so these KPIs and the 7-day table are derived from{" "}
            <strong>this device&apos;s</strong> local data only, and the tutor Chat Audit below is unavailable.
            Add <code className="rounded bg-white px-1">NEXT_PUBLIC_SUPABASE_URL</code> /{" "}
            <code className="rounded bg-white px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to see cross-device data.
          </p>
        </div>
      )}
      {loadError && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          <AlertTriangle className="h-4 w-4" /> {loadError}
        </div>
      )}
      {!loading && !hasAnyTelemetry && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
          No telemetry records yet for this student. Complete a lesson to view analytics.
        </div>
      )}

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">Executive KPIs</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <KpiCard
            icon={BadgeCheck}
            label={`Last Active${kpis.onSchedule === null ? "" : kpis.onSchedule ? " — ✅ On Schedule" : " — ⚠ Catch-up"}`}
            value={formatDate(kpis.lastActiveISO)}
            tone={kpis.onSchedule ? "emerald" : kpis.onSchedule === false ? "amber" : "slate"}
          />
          <KpiCard
            icon={Film}
            label="Avg. Video Watch %"
            value={kpis.avgVideoWatchPercent != null ? `${kpis.avgVideoWatchPercent}%` : "—"}
          />
          <KpiCard
            icon={Target}
            label="Visual Model Engagement"
            value={kpis.visualEngagementPercent != null ? `${kpis.visualEngagementPercent}%` : "—"}
          />
          <KpiCard
            icon={FlaskConical}
            label="Simulator Engagement"
            value={kpis.simulatorEngagementPercent != null ? `${kpis.simulatorEngagementPercent}%` : "—"}
          />
          <KpiCard
            icon={Sparkles}
            label="Latest Quiz Accuracy"
            value={kpis.latestQuizAccuracyPercent != null ? `${kpis.latestQuizAccuracyPercent}%` : "—"}
            tone={
              kpis.latestQuizAccuracyPercent != null && kpis.latestQuizAccuracyPercent >= 70 ? "emerald" : "amber"
            }
          />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">7-Day Activity</h2>
        {loading ? (
          <p className="flex items-center gap-2 text-sm text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading...
          </p>
        ) : days.length === 0 ? (
          <p className="text-sm text-slate-500">No activity in the last 7 days.</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Time Spent</th>
                  <th className="px-4 py-2">Sessions</th>
                  <th className="px-4 py-2">Quiz Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {days.map((d) => (
                  <tr key={d.dateISO}>
                    <td className="px-4 py-2 font-medium text-slate-700">
                      {new Date(d.dateISO).toLocaleDateString("en-NZ", { weekday: "short", month: "short", day: "numeric" })}
                    </td>
                    <td className="px-4 py-2 text-slate-600">{d.durationMinutes} min</td>
                    <td className="px-4 py-2 text-slate-600">{d.completions}</td>
                    <td className="px-4 py-2 text-slate-600">
                      {d.quizTotal > 0 ? `${d.quizCorrect}/${d.quizTotal} (${Math.round((d.quizCorrect / d.quizTotal) * 100)}%)` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-800">
          <MessageSquareText className="h-5 w-5 text-violet-600" /> Socratic AI Chat Audit
        </h2>
        {loading ? (
          <p className="flex items-center gap-2 text-sm text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading...
          </p>
        ) : supabaseConfigured ? (
          <ChatAuditPanel sessions={cloud?.chatSessions ?? []} summary={cloud?.roadblockSummary ?? ""} studentName={studentName} />
        ) : (
          <p className="text-sm text-slate-500">Connect Supabase to audit tutor chat transcripts here.</p>
        )}
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-2 flex items-center gap-2 font-semibold text-slate-800">
            <Bell className="h-4 w-4 text-sky-600" /> Telegram Notification Test
          </p>
          <p className="mb-3 text-sm text-slate-500">Send a test message to confirm the bot is wired up correctly.</p>
          <button
            type="button"
            onClick={sendTelegramTest}
            disabled={telegramStatus === "sending"}
            className="flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {telegramStatus === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
            Send Test Message
          </button>
          {telegramStatus === "sent" && <p className="mt-2 text-xs font-medium text-emerald-600">Sent! Check Telegram.</p>}
          {telegramStatus === "error" && <p className="mt-2 text-xs font-medium text-rose-600">Couldn&apos;t send — check TELEGRAM_BOT_TOKEN/CHAT_ID.</p>}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="mb-2 flex items-center gap-2 font-semibold text-slate-800">
            <BadgeCheck className="h-4 w-4 text-emerald-600" /> Manual Sign-off
          </p>
          {unsignedAttempts.length === 0 ? (
            <p className="text-sm text-slate-500">Nothing pending — every recorded session is signed off.</p>
          ) : (
            <>
              <select
                value={signoffTarget}
                onChange={(e) => setSignoffTarget(e.target.value)}
                className="mb-3 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              >
                <option value="">Select a session...</option>
                {unsignedAttempts.map((a) => (
                  <option key={`${a.lessonId}-${a.dateISO}`} value={`${a.lessonId}::${a.dateISO}`}>
                    {a.topic} — {new Date(a.dateISO).toLocaleDateString("en-NZ")}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={manualSignOff}
                disabled={!signoffTarget || signoffStatus === "sending"}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {signoffStatus === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                Confirm Sign-off
              </button>
              {signoffStatus === "done" && <p className="mt-2 text-xs font-medium text-emerald-600">Signed off and notified.</p>}
              {signoffStatus === "error" && <p className="mt-2 text-xs font-medium text-rose-600">Something went wrong.</p>}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
