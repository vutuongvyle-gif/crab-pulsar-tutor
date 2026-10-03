import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import StudentPortalBadge from "@/components/StudentPortalBadge";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 -translate-x-1/3 rounded-full bg-amber-400/10 blur-3xl" />

      <main className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center px-6 py-16 text-center">
        <div className="relative mb-6 flex h-10 w-10 items-center justify-center">
          <span className="absolute h-3 w-3 rounded-full bg-sky-400" />
          <span className="absolute h-3 w-3 animate-ping rounded-full bg-sky-400/70" />
          <span className="absolute h-8 w-8 rounded-full border border-sky-400/30" />
          <span className="absolute h-10 w-10 rounded-full border border-sky-400/10" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">Crab Pulsar Tutor</p>
        <h1 className="mt-3 bg-gradient-to-br from-white via-sky-100 to-sky-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          Auckland Mind, Global Edge
        </h1>
        <p className="mt-2 text-base italic text-slate-400">Year 7 Dual-Curriculum Quest</p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left backdrop-blur">
          <p className="flex items-center gap-2 text-sm font-semibold text-sky-300">
            <Sparkles className="h-4 w-4" /> Origin Story
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Inspired by the Crab Pulsar — one of the most energetic, rhythmic, and persistent neutron stars in deep
            space. A beacon of curiosity, precision, and relentless exploration for young scientific minds.
          </p>
        </div>

        <div className="mt-8 grid w-full gap-4 sm:grid-cols-2">
          <Link
            href="/student"
            className="group flex flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition hover:border-sky-500/50 hover:bg-slate-900"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-sky-400">
              <UserRound className="h-5 w-5" />
            </span>
            <span className="mt-4 font-semibold text-slate-100">Steve&apos;s Portal (Student)</span>
            <span className="mt-1 text-xs text-slate-400">One-click entry to today&apos;s scheduled lesson.</span>
            <StudentPortalBadge />
            <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-sky-400 group-hover:text-sky-300">
              Start learning <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="/parent-dashboard"
            className="group flex flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition hover:border-violet-500/50 hover:bg-slate-900"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="mt-4 font-semibold text-slate-100">Parent / Teacher Portal</span>
            <span className="mt-1 text-xs text-slate-400">Serena & Loc — protected by a 4-digit PIN.</span>
            <span className="mt-3 inline-block rounded-full border border-slate-700 px-2 py-0.5 text-[10px] font-medium text-slate-400">
              🔒 PIN required
            </span>
            <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-violet-400 group-hover:text-violet-300">
              Enter dashboard <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <p className="mt-12 text-xs text-slate-500">Built with passion by Serena Le — LocVy Project (Auckland, 2026)</p>
      </main>
    </div>
  );
}
