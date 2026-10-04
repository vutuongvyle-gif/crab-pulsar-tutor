const MIN_VIEWS = 50_000;
const MIN_DURATION_SECONDS = 3 * 60;
const MAX_DURATION_SECONDS = 10 * 60;

/**
 * Examples named in the spec, plus the handful of real channels our seeded lessons actually use.
 * Matching is substring/case-insensitive, so e.g. "HOCMAI THCS" still matches "HOCMAI".
 */
const TRUSTED_CHANNELS = ["math antics", "mathantics", "khan academy", "don't memorise", "vtv7", "hocmai"];

function isTrustedChannel(channelTitle: string | null): boolean {
  if (!channelTitle) return false;
  const lower = channelTitle.toLowerCase();
  return TRUSTED_CHANNELS.some((c) => lower.includes(c));
}

interface RawVideoMetadata {
  title: string | null;
  channelTitle: string | null;
  viewCount: number | null;
  durationSeconds: number | null;
}

export interface VideoCurationResult {
  videoId: string;
  title: string | null;
  channelTitle: string | null;
  viewCount: number | null;
  durationSeconds: number | null;
  verifiedChannel: boolean;
  meetsViewThreshold: boolean;
  meetsDuration: boolean;
  /** True only when channel, view count, and duration all pass. */
  verified: boolean;
  /**
   * Best-effort embeddability probe via YouTube's oEmbed endpoint. `false` means the video is
   * deleted/private/embed-blocked (oEmbed returned 404), so the UI should skip the iframe and
   * show the concept-summary fallback instead. Defaults to `true` when the probe itself fails
   * (network blip, rate limit) so a transient error never hides a working video.
   */
  available: boolean;
  /** Where this metadata came from — useful for debugging/transparency, not shown to the student. */
  source: "youtube-api" | "curated-fallback" | "unavailable";
  reasons: string[];
  /** A pre-vetted backup video id to switch to if this one fails to embed. */
  fallbackVideoId?: string;
}

/**
 * Manually-verified metadata for the videos this app actually seeds (see src/data/curriculum.ts),
 * looked up for real (channel name via YouTube's oEmbed endpoint, view count + duration by
 * reading each watch page) rather than guessed. This is the fallback used whenever no
 * `YOUTUBE_API_KEY` is configured, so the quality badges still show honest, real numbers instead
 * of nothing. If a real API key is added, live data always takes priority over this table.
 */
const CURATED_METADATA: Record<string, RawVideoMetadata & { fallbackVideoId?: string }> = {
  "4fMipjAnlRk": {
    title: "Subject-verb agreement | Syntax | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 810_111,
    durationSeconds: 293,
    fallbackVideoId: "qXykcBGNvbk",
  },
  qXykcBGNvbk: {
    title: "Subjects and predicates | Syntax | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 770_916,
    durationSeconds: 153,
  },
  Ksu1lo312BM: {
    title: "Number sets | Fractions | Pre-Algebra | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 365_090,
    durationSeconds: 316,
    fallbackVideoId: "aqsIWLqlDhE",
  },
  aqsIWLqlDhE: {
    title: "Number sets 1 | Fractions | Pre-Algebra | Khan Academy",
    channelTitle: "Khan Academy",
    viewCount: 232_511,
    durationSeconds: 377,
  },
  dAgfnK528RA: {
    title: "Math Antics - Order Of Operations",
    channelTitle: "mathantics",
    viewCount: 9_757_707,
    durationSeconds: 579,
    fallbackVideoId: "SWRCjspjJko",
  },
  SWRCjspjJko: {
    title: "Order of operations",
    channelTitle: "Math Meeting",
    viewCount: 39_738,
    durationSeconds: 405,
  },
  CKgCahkAkQ8: {
    title: "Cấu trúc câu trong tiếng Anh | Ngữ Pháp Tiếng Anh Cơ Bản",
    channelTitle: "Imax Toeic Official",
    viewCount: 145_348,
    durationSeconds: 625,
  },
  HMOLi8zYJts: {
    title: "Toán Lớp 6 | Tập Hợp. Phần Tử Của Tập Hợp",
    channelTitle: "Thầy Giang - Học Toán Không Khó",
    viewCount: 25_364,
    durationSeconds: 351,
  },
  "6uYdXkS6Bwk": {
    title: "Bài 6. Thứ tự thực hiện phép tính. Toán lớp 6. SGK mới",
    channelTitle: "Học trực tuyến OLM",
    viewCount: 34_449,
    durationSeconds: 453,
  },
};

/**
 * Best-effort embeddability probe. YouTube's oEmbed endpoint returns 200 for embeddable videos
 * and 404 for deleted/private/embed-disabled ones. Returns `true` on any non-404 outcome
 * (including network errors) so a transient failure never hides a working video — the iframe's
 * own `onError` handler remains the second line of defense for the cases oEmbed can't catch.
 */
async function checkOEmbedAvailable(videoId: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`,
      { method: "GET" }
    );
    return res.status !== 404;
  } catch {
    return true;
  }
}

function parseIsoDuration(iso?: string): number | null {
  if (!iso) return null;
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!match) return null;
  const [, h, m, s] = match;
  return Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0);
}

interface YouTubeApiVideoItem {
  snippet?: { title?: string; channelTitle?: string };
  statistics?: { viewCount?: string };
  contentDetails?: { duration?: string };
}

async function fetchFromYouTubeApi(videoId: string): Promise<RawVideoMetadata | null> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?id=${encodeURIComponent(videoId)}&part=snippet,statistics,contentDetails&key=${apiKey}`
    );
    if (!res.ok) return null;

    const data = (await res.json()) as { items?: YouTubeApiVideoItem[] };
    const item = data.items?.[0];
    if (!item) return null;

    return {
      title: item.snippet?.title ?? null,
      channelTitle: item.snippet?.channelTitle ?? null,
      viewCount: item.statistics?.viewCount ? Number(item.statistics.viewCount) : null,
      durationSeconds: parseIsoDuration(item.contentDetails?.duration),
    };
  } catch {
    return null;
  }
}

/**
 * Validates a YouTube video against the curation rules: a trusted educational channel, >50,000
 * views, and a 3–10 minute runtime. Prefers a live YouTube Data API v3 lookup (`YOUTUBE_API_KEY`);
 * without one, falls back to `CURATED_METADATA` for videos this app already knows about, and
 * reports `source: "unavailable"` (never throws) for anything else.
 */
export async function curateVideo(videoId: string): Promise<VideoCurationResult> {
  const [live, available] = await Promise.all([fetchFromYouTubeApi(videoId), checkOEmbedAvailable(videoId)]);
  const curated = CURATED_METADATA[videoId];
  const data: RawVideoMetadata | undefined = live ?? curated;
  const source: VideoCurationResult["source"] = live ? "youtube-api" : curated ? "curated-fallback" : "unavailable";

  if (!data) {
    return {
      videoId,
      title: null,
      channelTitle: null,
      viewCount: null,
      durationSeconds: null,
      verifiedChannel: false,
      meetsViewThreshold: false,
      meetsDuration: false,
      verified: false,
      available,
      source,
      reasons: ["No YOUTUBE_API_KEY configured and no cached metadata for this video."],
    };
  }

  const verifiedChannel = isTrustedChannel(data.channelTitle);
  const meetsViewThreshold = (data.viewCount ?? 0) > MIN_VIEWS;
  const meetsDuration =
    data.durationSeconds != null && data.durationSeconds >= MIN_DURATION_SECONDS && data.durationSeconds <= MAX_DURATION_SECONDS;

  const reasons: string[] = [];
  if (!verifiedChannel) reasons.push(`Channel "${data.channelTitle ?? "unknown"}" is not on the trusted-channel allowlist.`);
  if (!meetsViewThreshold) reasons.push(`View count (${data.viewCount ?? "unknown"}) is below the ${MIN_VIEWS.toLocaleString()} threshold.`);
  if (!meetsDuration) reasons.push(`Duration (${data.durationSeconds ?? "unknown"}s) is outside the 3–10 minute window.`);

  return {
    videoId,
    title: data.title,
    channelTitle: data.channelTitle,
    viewCount: data.viewCount,
    durationSeconds: data.durationSeconds,
    verifiedChannel,
    meetsViewThreshold,
    meetsDuration,
    verified: verifiedChannel && meetsViewThreshold && meetsDuration,
    available,
    source,
    reasons,
    fallbackVideoId: curated?.fallbackVideoId,
  };
}

/** "1234" -> "1.2K", "9757707" -> "9.8M" — for the "⭐ 1.2M views" badge. */
export function formatViewCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}
