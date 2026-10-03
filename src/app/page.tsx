import Link from "next/link";
import { ArrowRight, BookOpenText, Calculator, Clock, FlaskConical } from "lucide-react";
import { LESSONS, MODULES } from "@/data/curriculum";
import { WEEKLY_TIMETABLE } from "@/data/timetable";
import type { Subject } from "@/types/curriculum";

const SUBJECT_STYLE: Record<Subject, { icon: typeof BookOpenText; chip: string }> = {
  english: { icon: BookOpenText, chip: "bg-amber-50 text-amber-700 border-amber-200" },
  maths: { icon: Calculator, chip: "bg-sky-50 text-sky-700 border-sky-200" },
  stem: { icon: FlaskConical, chip: "bg-violet-50 text-violet-700 border-violet-200" },
};

export default function Home() {
  const lessonByDay = new Map(LESSONS.map((lesson) => [lesson.day, lesson]));

  return (
    <div className="mx-auto max-w-4xl">
      <section className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">Crab Pulsar Tutor</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Kia ora, Steve! 👋</h1>
        <p className="mt-1 text-sm font-medium italic text-slate-500">
          Auckland Mind, Global Edge — Year 7 Dual-Curriculum Quest
        </p>
        <p className="mt-2 max-w-xl text-slate-600">
          Here&apos;s your learning plan for Week 1 of Term 4, 2026 — 7.5 hours a week across English Writing
          and Maths &amp; STEM. Pick a day below to start a session.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-lg font-bold text-slate-800">This Week&apos;s Timetable</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {WEEKLY_TIMETABLE.map((entry) => {
            const lesson = lessonByDay.get(entry.day);
            const { icon: Icon, chip } = SUBJECT_STYLE[entry.subject];
            const ready = lesson?.status === "ready";

            const card = (
              <div
                className={`flex h-full flex-col gap-2 rounded-2xl border bg-white p-4 shadow-sm transition ${
                  ready ? "hover:-translate-y-0.5 hover:shadow-md" : "opacity-70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-400">{entry.day}</span>
                  <span className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${chip}`}>
                    <Icon className="h-3 w-3" />
                    {entry.subject}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{lesson?.title ?? entry.focus}</p>
                <div className="mt-auto flex items-center justify-between pt-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {entry.durationMinutes} min
                  </span>
                  {ready ? (
                    <span className="flex items-center gap-1 font-semibold text-sky-600">
                      Start <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  ) : (
                    <span className="font-medium text-slate-400">Coming soon</span>
                  )}
                </div>
              </div>
            );

            return ready && lesson ? (
              <Link key={entry.day} href={`/lesson/${lesson.id}`}>
                {card}
              </Link>
            ) : (
              <div key={entry.day}>{card}</div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-800">Maths Modules (Vietnam Grade 6 + NZ pacing)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => (
            <div key={module.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold text-slate-400">Module {module.order}</span>
              <p className="mt-1 font-semibold text-slate-800">{module.name}</p>
              <p className="text-xs text-slate-400">{module.vietnameseName}</p>
              <p className="mt-2 text-sm text-slate-600">{module.description}</p>
              <p className="mt-2 text-[11px] font-medium text-sky-600">{module.nzLevel}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
