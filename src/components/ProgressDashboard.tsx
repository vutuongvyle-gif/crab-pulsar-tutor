"use client";

import type { ComponentType } from "react";
import { AlertCircle, CalendarCheck, Flame, Trophy, Zap } from "lucide-react";
import { useProgressStore } from "@/store/progressStore";
import { completedLessonIds, computeBadges, computeStreak, computeWeakTopics, computeXP } from "@/lib/progress";
import { LESSONS } from "@/data/curriculum";
import { useRequireActiveStudent } from "@/lib/useActiveStudent";
import { useT } from "@/lib/i18n";

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <Icon className="h-5 w-5 text-sky-600" />
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs font-medium text-slate-400">{label}</p>
    </div>
  );
}

export default function ProgressDashboard() {
  const activeStudent = useRequireActiveStudent();
  const attemptsByStudent = useProgressStore((s) => s.attemptsByStudent);
  const attempts = activeStudent ? (attemptsByStudent[activeStudent.id] ?? []) : [];
  const t = useT();

  if (!activeStudent) return null;

  const streak = computeStreak(attempts);
  const weakTopics = computeWeakTopics(attempts);
  const badges = computeBadges(attempts);
  const xp = computeXP(attempts);
  const doneIds = completedLessonIds(attempts);
  const readyLessons = LESSONS.filter((l) => l.status === "ready");
  const completedReadyCount = readyLessons.filter((l) => doneIds.has(l.id)).length;
  const recent = [...attempts].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).slice(0, 8);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section>
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">{t("progressHeading")}</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          {t("progressKeepItUp")} {activeStudent.name}! 🚀
        </h1>
        <p className="mt-2 text-sm text-slate-600">{t("progressSavedNote")}</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={CalendarCheck}
          label={t("progressLessonsCompleted")}
          value={`${completedReadyCount} / ${readyLessons.length}`}
        />
        <StatCard icon={Flame} label={t("progressCurrentStreak")} value={`${streak} ${t("landingDaysStreak")}`} />
        <StatCard icon={Trophy} label={t("progressBadgesEarned")} value={`${badges.length}`} />
        <StatCard icon={Zap} label="XP" value={xp.toLocaleString("en-NZ")} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">{t("progressBadges")}</h2>
        {badges.length === 0 ? (
          <p className="text-sm text-slate-500">{t("progressNoBadgesYet")}</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {badges.map((b) => (
              <div key={b.id} className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <p className="font-semibold text-amber-900">{b.label}</p>
                  <p className="text-xs text-amber-700">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">{t("progressTopicsToRevisit")}</h2>
        {weakTopics.length === 0 ? (
          <p className="text-sm text-slate-500">{t("progressNoWeakSpots")}</p>
        ) : (
          <div className="space-y-2">
            {weakTopics.map((w) => (
              <div
                key={w.topic}
                className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-rose-900">
                  <AlertCircle className="h-4 w-4 text-rose-500" /> {w.topic}
                </span>
                <span className="text-sm font-semibold text-rose-600">{w.accuracyPercent}%</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">{t("progressRecentActivity")}</h2>
        {recent.length === 0 ? (
          <p className="text-sm text-slate-500">{t("progressNoSessions")}</p>
        ) : (
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {recent.map((a) => (
              <div key={`${a.lessonId}-${a.dateISO}`} className="flex items-center justify-between px-4 py-3 text-sm">
                <div>
                  <p className="font-medium text-slate-800">{a.topic}</p>
                  <p className="text-xs text-slate-400">
                    {new Date(a.dateISO).toLocaleDateString("en-NZ", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {a.subject}
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {a.quiz ? `${a.quiz.correct}/${a.quiz.total}` : "—"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
