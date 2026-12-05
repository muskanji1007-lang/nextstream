export interface ParsedYouTubeLink {
  youtubeId?: string;
  playlistId?: string;
  canonicalUrl: string;
}

const YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{11}$/;
const PLAYLIST_ID_RE = /^[a-zA-Z0-9_-]{10,}$/;

export function parseYouTubeUrl(input: string): ParsedYouTubeLink | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let url: URL;
  try {
    url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  const isYouTubeHost =
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtu.be" ||
    host === "youtube-nocookie.com";

  if (!isYouTubeHost) return null;

  let youtubeId: string | undefined;
  let playlistId: string | undefined;

  const listParam = url.searchParams.get("list");
  if (listParam && PLAYLIST_ID_RE.test(listParam)) {
    playlistId = listParam;
  }

  if (host === "youtu.be") {
    const candidate = url.pathname.split("/").filter(Boolean)[0];
    if (candidate && YOUTUBE_ID_RE.test(candidate)) {
      youtubeId = candidate;
    }
  } else {
    const vParam = url.searchParams.get("v");
    if (vParam && YOUTUBE_ID_RE.test(vParam)) {
      youtubeId = vParam;
    } else {
      const segments = url.pathname.split("/").filter(Boolean);
      if (
        segments.length >= 2 &&
        (segments[0] === "embed" ||
          segments[0] === "shorts" ||
          segments[0] === "live") &&
        YOUTUBE_ID_RE.test(segments[1])
      ) {
        youtubeId = segments[1];
      }
    }
  }

  if (!youtubeId && !playlistId) {
    return null;
  }

  const canonicalUrl = playlistId && !youtubeId
    ? `https://www.youtube.com/playlist?list=${playlistId}`
    : `https://www.youtube.com/watch?v=${youtubeId}`;

  return { youtubeId, playlistId, canonicalUrl };
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "YT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}
