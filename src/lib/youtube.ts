/** Pulls the video id out of a youtube.com/youtu.be URL, or passes through a bare id. */
export function extractYouTubeId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1) || null;
    }
    if (url.hostname.includes("youtube.com")) {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      if (url.pathname.startsWith("/embed/")) return url.pathname.split("/embed/")[1] || null;
    }
    return null;
  } catch {
    // Not a parseable URL — assume the caller already passed a bare video id.
    return trimmed;
  }
}
