"use client";

import { Clock, ExternalLink, Film, Search } from "lucide-react";
import { extractYouTubeId } from "@/lib/youtube";
import { translate } from "@/lib/i18n";
import type { CuratedMedia } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

/**
 * Extra curated videos that can't go in the embedded player (non-YouTube pages such as NASA/ESA).
 * Entries with no URL yet are skipped — nothing is shown for them.
 *
 * Lessons imported from the JSON lesson format carry a teacher-only `verification` note on their
 * media; those render every item as a full card instead (see MediaCards).
 */
export default function MediaLinks({ media, locale }: { media: CuratedMedia[]; locale: Locale }) {
  if (media.some((m) => m.verification !== undefined)) return <MediaCards media={media} locale={locale} />;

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

/**
 * Student-facing video cards: platform, title, what to look for, verified time range (hidden when
 * unknown) and a link. Items without a verified URL fall back to a search link. The
 * `verification` note is teacher-only and is never rendered here.
 */
function MediaCards({ media, locale }: { media: CuratedMedia[]; locale: Locale }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
        <Film className="h-4 w-4 text-sky-600" aria-hidden /> {translate("mediaVideosTitle", locale)}
      </p>
      <ul className="grid gap-3 md:grid-cols-3">
        {media.map((m) => {
          const href = m.url ?? `https://www.youtube.com/results?search_query=${encodeURIComponent(m.searchQuery)}`;
          return (
            <li key={m.searchQuery} className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="w-fit rounded-full bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-800">{m.platform}</span>
              <p className="mt-2 text-sm font-semibold text-slate-800">{m.title}</p>
              {m.visualFocus && <p className="mt-1 text-sm text-slate-600">{m.visualFocus}</p>}
              {m.timestampRange && (
                <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> {m.timestampRange}
                </p>
              )}
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
              >
                {m.url ? <ExternalLink className="h-3.5 w-3.5" aria-hidden /> : <Search className="h-3.5 w-3.5" aria-hidden />}
                {m.url ? translate("mediaWatch", locale) : translate("mediaSearchFor", locale)}
                <span className="sr-only">: {m.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
