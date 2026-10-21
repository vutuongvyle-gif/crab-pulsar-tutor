"use client";

import { ExternalLink } from "lucide-react";
import { extractYouTubeId } from "@/lib/youtube";
import type { CuratedMedia } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/**
 * Extra curated videos that can't go in the embedded player (non-YouTube pages such as NASA/ESA).
 * Entries with no URL yet are skipped — nothing is shown for them.
 */
export default function MediaLinks({ media, locale }: { media: CuratedMedia[]; locale: Locale }) {
  const links = media.filter((m) => m.url && !extractYouTubeId(m.url));
  if (links.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="mb-2 font-semibold text-slate-800">{locale === "vi" ? "Video bổ sung" : "More videos"}</p>
      <ul className="space-y-2 text-sm">
        {links.map((m) => (
          <li key={m.url}>
            <a
              href={m.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-1.5 font-medium text-sky-700 hover:underline"
            >
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                {m.title} <span className="font-normal text-slate-400">· {m.platform}</span>
              </span>
            </a>
            {m.visualFocus && <p className="ml-5 text-xs text-slate-500">{m.visualFocus}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
