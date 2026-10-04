"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import StudentLoginModal from "@/components/StudentLoginModal";
import { useT } from "@/lib/i18n";

export default function LandingPage() {
  const t = useT();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url('/images/crab-nebula-bg.jpg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/75 to-slate-950/95" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 -translate-x-1/3 rounded-full bg-amber-400/10 blur-3xl" />

      <main className="relative mx-auto flex min-h-screen max-w-4xl flex-col items-center px-6 py-16 text-center">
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
        <p className="mt-2 text-base italic text-slate-400">{t("studentSlogan")}</p>

        <div className="mx-auto mt-10 w-full max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left backdrop-blur">
          <p className="flex items-center gap-2 text-sm font-semibold text-sky-300">
            <Sparkles className="h-4 w-4" /> {t("landingOriginStory")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{t("landingOriginStoryBody")}</p>
        </div>

        <div className="mx-auto mt-10 grid w-full max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setLoginOpen(true)}
            className="group flex h-full flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition hover:border-sky-500/50 hover:bg-slate-900"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-xl">
              🧑‍🚀
            </span>
            <span className="mt-4 font-semibold text-slate-100">{t("landingStudentAccessTitle")}</span>
            <span className="mt-1 text-xs text-slate-400">{t("landingStudentAccessSubtitle")}</span>
            <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-sky-400 group-hover:text-sky-300">
              {t("landingEnterStudentPortal")} <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <Link
            href="/parent-dashboard"
            className="group flex h-full flex-col items-start rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition hover:border-violet-500/50 hover:bg-slate-900"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/10 text-violet-400">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="mt-4 font-semibold text-slate-100">{t("landingParentPortalTitle")}</span>
            <span className="mt-1 text-xs text-slate-400">{t("landingParentPortalSubtitle")}</span>
            <span className="mt-3 inline-block rounded-full border border-slate-700 px-2 py-0.5 text-[10px] font-medium text-slate-400">
              {t("landingPinRequired")}
            </span>
            <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-violet-400 group-hover:text-violet-300">
              {t("landingEnterDashboard")} <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        <p className="mt-12 text-xs text-slate-500">Built with passion by Serena Le — LocVy Project (Auckland, 2026)</p>
      </main>

      {loginOpen && <StudentLoginModal onClose={() => setLoginOpen(false)} />}
    </div>
  );
}
