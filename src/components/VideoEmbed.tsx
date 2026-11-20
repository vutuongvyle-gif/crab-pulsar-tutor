/// <reference types="youtube" />
"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, Film, Lock, ShieldCheck, Star } from "lucide-react";
import { useYouTubeIframeApi } from "@/lib/useYouTubeIframeApi";
import { extractYouTubeId } from "@/lib/youtube";
import { formatViewCount, type VideoCurationResult } from "@/lib/videoCuration";
import type { VideoResource } from "@/types/curriculum";

type Lang = "en" | "vi";

const DEFAULT_WATCH_THRESHOLD_PERCENT = 80;
const POLL_MS = 500;
const SEEK_SLACK_SECONDS = 3;

/** A source is a direct file (native <video>) if it's an http(s) URL or ends in .mp4. */
function isDirectVideoSource(src: string | null | undefined): src is string {
  if (!src) return false;
  return /^https?:\/\//i.test(src) || /\.mp4(\?|$)/i.test(src);
}

export default function VideoEmbed({
  video,
  onWatchedChange,
  onProgressPercent,
  watchThresholdPercent = DEFAULT_WATCH_THRESHOLD_PERCENT,
  preferredLang = "en",
  initialState,
  onStateChange,
}: {
  video: VideoResource;
  onWatchedChange?: (watched: boolean) => void;
  /** Furthest point reached in either language, as a 0-100 percentage — for parent telemetry. */
  onProgressPercent?: (percent: number) => void;
  /** 1-100 — parent-configurable via Admin Controls (see useEffectiveParentSettings). */
  watchThresholdPercent?: number;
  /** The global Language Switcher's locale — auto-selects the matching video tab (see src/lib/i18n.ts). */
  preferredLang?: Lang;
  /** Furthest position / watched flags to resume from after a disconnect. */
  initialState?: { maxReached: { en: number; vi: number }; watched: { en: boolean; vi: boolean } };
  /** Called every few seconds of playback (and when a language counts as watched) so the parent can persist it. */
  onStateChange?: (state: { maxReached: { en: number; vi: number }; watched: { en: boolean; vi: boolean } }) => void;
}) {
  const watchThreshold = Math.min(1, Math.max(0.01, watchThresholdPercent / 100));
  const idFor = (lang: Lang) => extractYouTubeId(lang === "en" ? video.videoUrlEn : video.videoUrlVi);
  const idEn = idFor("en");
  const idVi = idFor("vi");
  // Only honour preferredLang if that language actually has a video — a coming-soon lesson might
  // only have one language's URL populated.
  const initialLang: Lang = (preferredLang === "vi" ? idVi : idEn) ? preferredLang : idEn ? "en" : "vi";

  const apiReady = useYouTubeIframeApi();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YT.Player | null>(null);
  const playerCreatedRef = useRef(false);
  const langRef = useRef<Lang>(initialLang);
  const maxReachedRef = useRef<{ en: number; vi: number }>({ ...(initialState?.maxReached ?? { en: 0, vi: 0 }) });
  const watchedRef = useRef<{ en: boolean; vi: boolean }>({ ...(initialState?.watched ?? { en: false, vi: false }) });
  const lastReportedAtRef = useRef(0);
  const onStateChangeRef = useRef(onStateChange);
  onStateChangeRef.current = onStateChange;
  // The video id actually loaded per language — starts as the primary id, but can be swapped to
  // a curated fallback if the primary one fails to embed (see handlePlaybackError).
  const activeIdRef = useRef<{ en: string | null; vi: string | null }>({ en: idEn, vi: idVi });
  const curationRef = useRef<Partial<Record<Lang, VideoCurationResult>>>({});

  const [lang, setLang] = useState<Lang>(initialLang);
  // Mirrors the id the player *should* be showing. Kept in state so that if the YT player
  // object isn't ready yet (or lacks cueVideoById), a re-render can still swap the iframe src.
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(
    activeIdRef.current[initialLang] ?? activeIdRef.current.en ?? activeIdRef.current.vi
  );
  const [duration, setDuration] = useState(0);
  const [progressSeconds, setProgressSeconds] = useState(maxReachedRef.current[initialLang]);
  const [watched, setWatched] = useState<{ en: boolean; vi: boolean }>({ ...watchedRef.current });
  const [curation, setCuration] = useState<Partial<Record<Lang, VideoCurationResult>>>({});
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  // Set when the current source fails to load (bad embed, 404, network error). Drives the
  // fallback banner + concept-summary card instead of leaving a black player on screen.
  const [hasError, setHasError] = useState(false);

  const anyWatched = watched.en || watched.vi;
  const activeCuration = curation[lang];

  useEffect(() => {
    // No video at all (a coming-soon lesson): this component's own `watched` state always starts
    // false, and this effect always fires once on mount — without this guard it would immediately
    // clobber the parent's own correct "nothing to watch, don't block progress" default back to
    // false, permanently locking lessons that were never supposed to be gated on watch time.
    if (!idEn && !idVi) return;
    onWatchedChange?.(anyWatched);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anyWatched, idEn, idVi]);

  useEffect(() => {
    if (!onProgressPercent) return;
    const percent = duration > 0 ? Math.min(100, Math.round((progressSeconds / duration) * 100)) : 0;
    onProgressPercent(percent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressSeconds, duration]);

  useEffect(() => {
    curationRef.current = curation;
  }, [curation]);

  // Look up each language's video against the curation rules (trusted channel, >50k views,
  // 3-15 min) — see src/lib/videoCuration.ts. Best-effort: a failed fetch just means no badge.
  useEffect(() => {
    let cancelled = false;

    async function loadCuration(curLang: Lang, videoId: string) {
      try {
        const res = await fetch(`/api/curate-video?videoId=${encodeURIComponent(videoId)}`);
        if (!res.ok) return;
        const data: VideoCurationResult = await res.json();
        if (!cancelled) setCuration((prev) => ({ ...prev, [curLang]: data }));
      } catch {
        // No badge — not critical to the learning experience.
      }
    }

    if (idEn) loadCuration("en", idEn);
    if (idVi) loadCuration("vi", idVi);

    return () => {
      cancelled = true;
    };
  }, [idEn, idVi]);

  function handlePlaybackError() {
    const failedLang = langRef.current;
    const fallbackId = curationRef.current[failedLang]?.fallbackVideoId;
    const player = playerRef.current;
    if (!fallbackId || !player) {
      setFallbackNotice("This video isn't available right now, and no backup video is configured yet.");
      setHasError(true);
      return;
    }

    activeIdRef.current[failedLang] = fallbackId;
    maxReachedRef.current[failedLang] = 0;
    watchedRef.current = { ...watchedRef.current, [failedLang]: false };
    setWatched((prev) => ({ ...prev, [failedLang]: false }));
    setProgressSeconds(0);
    setFallbackNotice("This video couldn't play, so we've switched to a backup video.");
    setHasError(false);
    setCurrentVideoId(fallbackId);
    if (typeof player.loadVideoById === "function") {
      player.loadVideoById(fallbackId);
    }

    fetch(`/api/curate-video?videoId=${encodeURIComponent(fallbackId)}`)
      .then((res) => (res.ok ? (res.json() as Promise<VideoCurationResult>) : null))
      .then((data) => {
        if (data) setCuration((prev) => ({ ...prev, [failedLang]: data }));
      })
      .catch(() => {});
  }

  // Create the player once the IFrame API script is loaded.
  useEffect(() => {
    if (!apiReady || playerCreatedRef.current || !containerRef.current) return;
    const initialId = activeIdRef.current[initialLang] ?? activeIdRef.current.en ?? activeIdRef.current.vi;
    if (!initialId) return;

    playerCreatedRef.current = true;
    setCurrentVideoId(initialId);
    playerRef.current = new window.YT!.Player(containerRef.current, {
      videoId: initialId,
      width: 640,
      height: 360,
      playerVars: {
        controls: 1,
        disablekb: 1, // arrow-key seeking would bypass the anti-skip clamp below
        rel: 0,
        modestbranding: 1,
        // Resume at the furthest point already watched (0 for a fresh start).
        start: Math.floor(maxReachedRef.current[initialLang]),
      },
      events: {
        onReady: (e: YT.PlayerEvent) => {
          setDuration(e.target.getDuration());
          const iframe = e.target.getIframe();
          iframe.classList.add("h-full", "w-full");
        },
        onError: () => handlePlaybackError(),
      },
    });
    // playerCreatedRef guards this from ever running twice, so including initialLang here is
    // just for lint correctness — it can't change the already-created player.
  }, [apiReady, initialLang]);

  // Poll playback position: clamp forward seeks back to the furthest point actually watched,
  // and flag "watched" once 80% of the current language's video has been reached.
  useEffect(() => {
    if (!apiReady) return;
    const interval = setInterval(() => {
      const player = playerRef.current;
      if (!player || typeof player.getCurrentTime !== "function") return;

      let current: number;
      let total: number;
      try {
        current = player.getCurrentTime();
        total = player.getDuration();
      } catch {
        return;
      }
      if (!total) return;
      setDuration(total);

      const activeLang = langRef.current;
      const maxReached = maxReachedRef.current[activeLang];

      if (current > maxReached + SEEK_SLACK_SECONDS) {
        player.seekTo(maxReached, true);
        current = maxReached;
      } else {
        maxReachedRef.current[activeLang] = Math.max(maxReached, current);
      }

      setProgressSeconds(maxReachedRef.current[activeLang]);

      const fraction = maxReachedRef.current[activeLang] / total;
      if (fraction >= watchThreshold && !watchedRef.current[activeLang]) {
        watchedRef.current = { ...watchedRef.current, [activeLang]: true };
        setWatched((prev) => ({ ...prev, [activeLang]: true }));
        lastReportedAtRef.current = 0; // report the watched flip immediately
      }

      const nowMs = Date.now();
      if (nowMs - lastReportedAtRef.current >= 3000) {
        lastReportedAtRef.current = nowMs;
        onStateChangeRef.current?.({
          maxReached: { ...maxReachedRef.current },
          watched: { ...watchedRef.current },
        });
      }
    }, POLL_MS);

    return () => clearInterval(interval);
  }, [apiReady, watchThreshold]);

  useEffect(() => {
    return () => {
      playerRef.current?.destroy();
    };
  }, []);

  // Reactively follow the global Language Switcher while this page is open — switchLang() is a
  // no-op if that language has no video or is already active.
  useEffect(() => {
    switchLang(preferredLang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preferredLang]);

  function switchLang(next: Lang) {
    if (next === lang) return;
    const id = activeIdRef.current[next];
    if (!id) return;

    setLang(next);
    langRef.current = next;
    setProgressSeconds(maxReachedRef.current[next]);
    setFallbackNotice(null);
    setHasError(false);

    if (playerRef.current && typeof playerRef.current.cueVideoById === "function") {
      playerRef.current.cueVideoById(id, maxReachedRef.current[next]);
    } else {
      // Player not ready (or API object incomplete) — fall back to state so the iframe
      // re-renders with the new video id instead of throwing.
      setCurrentVideoId(id);
    }
  }

  if (!idEn && !idVi && video.externalUrl) {
    return (
      <div className="print:hidden flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
        <Film className="h-8 w-8 text-sky-600" />
        <p className="font-semibold text-slate-800">{video.title}</p>
        <a
          href={video.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
        >
          Watch on Khan Academy
        </a>
      </div>
    );
  }

  if (!idEn && !idVi) {
    return (
      <div className="print:hidden flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
        <Film className="h-8 w-8" />
        <p className="text-sm">Video coming soon</p>
      </div>
    );
  }

  const progressPercent = duration > 0 ? Math.min(100, Math.round((progressSeconds / duration) * 100)) : 0;

  return (
    <div className="print:hidden">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {idEn && idVi && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => switchLang("en")}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                lang === "en" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              🇬🇧 English Video
            </button>
            <button
              type="button"
              onClick={() => switchLang("vi")}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                lang === "vi" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              🇻🇳 Tiếng Việt Video
            </button>
          </div>
        )}
        {activeCuration?.verified && (
          <span className="flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Verified Quality • High Views
          </span>
        )}
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-50 p-4 text-center">
            <Film className="h-8 w-8 text-slate-300" />
            <p className="max-w-md text-sm font-medium text-slate-600">
              Video bài giảng đang được đồng bộ. Xem tóm tắt kiến thức cốt lõi dưới đây hoặc mở hướng dẫn trong Sách
              Bài Tập.
            </p>
          </div>
        ) : isDirectVideoSource(currentVideoId) ? (
          // Direct file source (e.g. an .mp4 URL) — use the native HTML5 player.
          <video
            key={currentVideoId}
            src={currentVideoId}
            controls
            className="h-full w-full rounded-xl"
            onError={() => setHasError(true)}
          />
        ) : apiReady ? (
          // Host div for the YT.Player API object. Must render unconditionally once apiReady is
          // true (not gated behind playerCreatedRef) — the "create player" effect below needs
          // containerRef.current to already exist, and refs only attach once their element is
          // actually rendered. Gating this on playerCreatedRef created a deadlock: the div (and
          // the ref it provides) never rendered until the player existed, but the player could
          // never be created without the ref — so the component got stuck on the plain <iframe>
          // fallback forever, meaning playback worked (native YouTube controls) but none of our
          // own watch-time tracking ever ran, leaving progress frozen at 0%.
          <div ref={containerRef} className="h-full w-full" />
        ) : (
          // Pre-API fallback: render a plain iframe so a language switch before the YT API
          // finishes loading still shows the correct video instead of a blank box.
          <iframe
            key={currentVideoId ?? "none"}
            src={currentVideoId ? `https://www.youtube-nocookie.com/embed/${currentVideoId}?rel=0` : undefined}
            title={video.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onError={() => setHasError(true)}
          />
        )}
      </div>

      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-sky-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <span className="font-medium text-slate-700">{lang === "vi" && video.titleVi ? video.titleVi : video.title}</span>
        <span className="flex items-center gap-3">
          {activeCuration?.viewCount != null && (
            <span className="flex items-center gap-1 font-medium text-amber-600">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {formatViewCount(activeCuration.viewCount)} views
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> ~{video.durationMinutes} min
          </span>
        </span>
      </div>

      {fallbackNotice && <p className="mt-2 text-xs font-medium text-amber-600">⚠️ {fallbackNotice}</p>}

      {anyWatched ? (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="h-4 w-4" /> Completed ({Math.round(watchThreshold * 100)}% Watched)
        </div>
      ) : (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700">
          <Lock className="h-4 w-4" /> Watch at least {Math.round(watchThreshold * 100)}% of a video to unlock the
          next step ({progressPercent}%)
        </div>
      )}
    </div>
  );
}
