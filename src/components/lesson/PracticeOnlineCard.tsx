"use client";

import { Clock, ExternalLink, ShieldCheck } from "lucide-react";
import { translate } from "@/lib/i18n";
import MathText from "@/components/MathText";
import type { PracticeLink } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/** The Practice stage's "Practice online" card — free external sites, each opening in a new tab. */
export default function PracticeOnlineCard({ links, locale }: { links: PracticeLink[]; locale: Locale }) {
  const isVi = locale === "vi";
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="font-semibold text-slate-800">{translate("practiceOnlineTitle", locale)}</p>
      <p className="mb-3 text-sm text-slate-600">{translate("practiceOnlineIntro", locale)}</p>
      <ol className="space-y-3">
        {links.map((link, i) => (
          <li key={link.url} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-slate-500">{i + 1}.</span>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline"
              >
                {link.name} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
              {link.noLogin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  <ShieldCheck className="h-3 w-3" aria-hidden /> {translate("practiceOnlineNoLogin", locale)}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-800">
                <Clock className="h-3 w-3" aria-hidden /> ~{link.minutes} {translate("practiceOnlineMinutes", locale)}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-700">
              <MathText text={isVi && link.taskVi ? link.taskVi : link.task} />
            </p>
            {link.note && <p className="mt-1 text-xs text-amber-800">⚠️ {isVi && link.noteVi ? link.noteVi : link.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
