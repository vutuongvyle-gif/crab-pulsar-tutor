"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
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

/** "MM:SS - MM:SS" → seconds, or null when absent/malformed. */
function parseRange(range: string | undefined): { start: number; end: number } | null {
  const m = range?.match(/^(\d{2}):(\d{2}) - (\d{2}):(\d{2})$/);
  if (!m) return null;
  return { start: +m[1] * 60 + +m[2], end: +m[3] * 60 + +m[4] };
}

/** Privacy-enhanced YouTube embed, starting at the verified section when one is set. */
function embedSrc(videoId: string, range: string | undefined): string {
  const params = new URLSearchParams({ rel: "0" });
  const r = parseRange(range);
  if (r && r.start > 0) {
    params.set("start", String(r.start));
    params.set("end", String(r.end));
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
}

/**
 * Student-facing videos as tabs, one per video: YouTube videos play embedded (from the verified
 * time range, if any); pages that can't be embedded (e.g. ESA, Oak) get an "Open" button, and
 * items without a verified URL a search link. The `verification` note is teacher-only and is
 * never rendered here.
 */
function MediaCards({ media, locale }: { media: CuratedMedia[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const current = media[Math.min(active, media.length - 1)];
  const videoId = current.url ? extractYouTubeId(current.url) : null;
  const href = current.url ?? `https://www.youtube.com/results?search_query=${encodeURIComponent(current.searchQuery)}`;

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = media.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <p className="mb-3 flex items-center gap-2 font-semibold text-slate-800">
        <Film className="h-4 w-4 text-sky-600" aria-hidden /> {translate("mediaVideosTitle", locale)}
      </p>
      <div
        role="tablist"
        aria-label={translate("mediaVideosTitle", locale)}
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-2"
      >
        {media.map((m, i) => (
          <button
            key={m.searchQuery}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            id={`${baseId}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-xl border-2 px-3 py-1.5 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 ${
              i === active ? "border-sky-600 bg-sky-50 text-sky-900" : "border-slate-200 bg-white text-slate-700 hover:border-sky-300"
            }`}
          >
            <span className="block text-xs font-medium text-slate-500">{m.platform}</span>
            {translate("mediaVideoTab", locale)} {i + 1}
          </button>
        ))}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="pt-4">
        {videoId ? (
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-900">
            <iframe
              key={videoId}
              src={embedSrc(videoId, current.timestampRange)}
              title={current.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <Film className="h-8 w-8 text-sky-600" aria-hidden />
            <p className="text-sm text-slate-700">
              {translate(current.url ? "mediaCannotEmbed" : "mediaNoLinkYet", locale)}
            </p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
            >
              {current.url ? <ExternalLink className="h-3.5 w-3.5" aria-hidden /> : <Search className="h-3.5 w-3.5" aria-hidden />}
              {current.url ? `${translate("mediaOpenOn", locale)} ${current.platform}` : translate("mediaSearchFor", locale)}
              <span className="sr-only">: {current.title}</span>
            </a>
          </div>
        )}
        <p className="mt-3 text-sm font-semibold text-slate-800">{current.title}</p>
        {current.visualFocus && <p className="mt-1 text-sm text-slate-600">{current.visualFocus}</p>}
        {current.timestampRange && (
          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {current.timestampRange}
          </p>
        )}
        {videoId && (
          <a
            href={current.url!}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ExternalLink className="h-3 w-3" aria-hidden /> {translate("mediaOpenOn", locale)} YouTube
            <span className="sr-only">: {current.title}</span>
          </a>
        )}
      </div>
    </div>
  );
}
