import { NextRequest, NextResponse } from "next/server";

export interface PlaylistEpisodeMeta {
  videoId: string;
  title: string;
}

const PLAYLIST_ID_RE = /^[a-zA-Z0-9_-]{10,}$/;
const VIDEO_ID_RE = /^[a-zA-Z0-9_-]{11}$/;

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

async function fetchOEmbedTitle(videoId: string): Promise<PlaylistEpisodeMeta> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(
        `https://www.youtube.com/watch?v=${videoId}`
      )}&format=json`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) {
      return { videoId, title: `Video ${videoId}` };
    }
    const data = (await res.json()) as { title?: string };
    return { videoId, title: data.title ?? `Video ${videoId}` };
  } catch {
    return { videoId, title: `Video ${videoId}` };
  }
}

export async function GET(request: NextRequest) {
  const listId = request.nextUrl.searchParams.get("list") ?? "";
  if (!PLAYLIST_ID_RE.test(listId)) {
    return NextResponse.json(
      { error: "Invalid YouTube playlist ID." },
      { status: 400 }
    );
  }

  const extraIdsRaw = request.nextUrl.searchParams.get("extraIds") ?? "";
  const extraIds = extraIdsRaw
    .split(",")
    .map((id) => id.trim())
    .filter((id) => VIDEO_ID_RE.test(id))
    .slice(0, 25);

  try {
    const rssResponse = await fetch(
      `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(listId)}`,
      { next: { revalidate: 3600 } }
    );

    const items: PlaylistEpisodeMeta[] = [];
    const seen = new Set<string>();

    if (rssResponse.ok) {
      const xml = await rssResponse.text();
      const entryRegex =
        /<entry>[\s\S]*?<yt:videoId>([^<]+)<\/yt:videoId>[\s\S]*?<title>([^<]+)<\/title>[\s\S]*?<\/entry>/g;

      let match: RegExpExecArray | null;
      while ((match = entryRegex.exec(xml)) !== null) {
        const videoId = match[1].trim();
        const title = decodeXmlEntities(match[2].trim());
        if (VIDEO_ID_RE.test(videoId) && !seen.has(videoId)) {
          seen.add(videoId);
          items.push({ videoId, title });
        }
      }
    }

    const missingIds = extraIds.filter((id) => !seen.has(id));
    if (missingIds.length > 0) {
      const resolved = await Promise.all(missingIds.map(fetchOEmbedTitle));
      for (const item of resolved) {
        if (!seen.has(item.videoId)) {
          seen.add(item.videoId);
          items.push(item);
        }
      }
    }

    return NextResponse.json({ items });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch playlist episodes." },
      { status: 502 }
    );
  }
}
