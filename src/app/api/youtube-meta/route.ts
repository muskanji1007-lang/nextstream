import { NextRequest, NextResponse } from "next/server";
import { parseYouTubeUrl } from "@/lib/youtube";

export async function GET(request: NextRequest) {
  const urlParam = request.nextUrl.searchParams.get("url") ?? "";
  const parsed = parseYouTubeUrl(urlParam);

  if (!parsed) {
    return NextResponse.json(
      { error: "Please enter a valid YouTube video or playlist URL." },
      { status: 400 }
    );
  }

  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      parsed.canonicalUrl
    )}&format=json`;

    const response = await fetch(oembedUrl, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            "This YouTube video or playlist could not be found or embedding is disabled.",
        },
        { status: 404 }
      );
    }

    const data = (await response.json()) as {
      title?: string;
      author_name?: string;
      thumbnail_url?: string;
    };

    return NextResponse.json({
      title: data.title ?? "Untitled YouTube Lesson",
      authorName: data.author_name ?? "YouTube Creator",
      thumbnailUrl:
        data.thumbnail_url ??
        (parsed.youtubeId
          ? `https://i.ytimg.com/vi/${parsed.youtubeId}/hqdefault.jpg`
          : "/thumbnails/nextjs-app-router.svg"),
      youtubeId: parsed.youtubeId,
      playlistId: parsed.playlistId,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch metadata from YouTube. Please try again." },
      { status: 502 }
    );
  }
}
