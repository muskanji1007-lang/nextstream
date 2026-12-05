"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, Check, ListVideo, Play, Trash2 } from "lucide-react";
import type { Video } from "@/types/video";
import { useWatchLater } from "@/context/WatchLaterContext";
import { useCustomVideos } from "@/context/CustomVideosContext";

interface VideoCardProps {
  video: Video;
  rank?: number;
}

export function VideoCard({ video, rank }: VideoCardProps) {
  const { isSaved, toggleSaved } = useWatchLater();
  const { removeCustomVideo } = useCustomVideos();
  const [imgFailed, setImgFailed] = useState(false);
  const saved = isSaved(video.id);

  const fallbackThumb = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : "/thumbnails/nextjs-app-router.svg";

  return (
    <article className="group flex flex-col rounded-xl border border-[#262a34] bg-[#161920] p-3 transition-colors hover:border-[#3b4252]">
      {/* Thumbnail link */}
      <Link
        href={`/watch/${video.id}`}
        className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#262a34] bg-[#0f1115]"
      >
        <Image
          src={imgFailed ? fallbackThumb : video.thumbnail}
          alt={video.title}
          fill
          onError={() => setImgFailed(true)}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Subtle play icon on hover */}
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d94848] text-[#f1f2f4]">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </span>

        {typeof rank === "number" ? (
          <span className="absolute left-2 top-2 rounded-md border border-[#2e3442] bg-[#0f1115]/90 px-2 py-0.5 font-mono text-xs font-semibold text-[#f1f2f4]">
            #{rank}
          </span>
        ) : (
          video.playlistId && (
            <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md border border-[#2e3442] bg-[#0f1115]/90 px-2 py-0.5 font-mono text-[11px] font-medium text-[#f1f2f4]">
              <ListVideo className="h-3 w-3 text-[#d94848]" />
              Playlist
            </span>
          )
        )}

        <span className="absolute bottom-2 right-2 rounded bg-[#0f1115]/90 px-1.5 py-0.5 font-mono text-xs font-medium text-[#f1f2f4]">
          {video.duration}
        </span>
      </Link>

      {/* Card details */}
      <div className="mt-3 flex flex-1 items-start gap-3">
        {/* Creator avatar */}
        <div
          style={{ backgroundColor: video.creator.accentColor }}
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#f1f2f4]"
          aria-hidden="true"
        >
          {video.creator.initials}
        </div>

        <div className="min-w-0 flex-1">
          <Link
            href={`/watch/${video.id}`}
            className="line-clamp-2 text-sm font-semibold leading-snug text-[#f1f2f4] transition-colors hover:text-white"
          >
            {video.title}
          </Link>

          <p className="mt-1.5 text-xs font-medium text-[#9298a5]">
            {video.creator.name}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#6e7582]">
            <span className="rounded border border-[#262a34] bg-[#0f1115] px-1.5 py-0.5 text-[11px] text-[#9298a5]">
              {video.category}
            </span>
            <span>{video.viewsLabel}</span>
          </div>
        </div>

        <div className="mt-0.5 flex shrink-0 items-center gap-1">
          {video.isCustom && (
            <button
              type="button"
              onClick={() => removeCustomVideo(video.id)}
              aria-label="Remove custom video"
              title="Remove added video"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-[#6e7582] transition-colors hover:border-[#262a34] hover:bg-[#0f1115] hover:text-[#d94848]"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => toggleSaved(video.id)}
            aria-label={saved ? "Remove from Watch Later" : "Save to Watch Later"}
            title={saved ? "Saved in Watch Later" : "Save to Watch Later"}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              saved
                ? "border-[#d94848]/40 bg-[#d94848]/15 text-[#f1f2f4]"
                : "border-transparent text-[#6e7582] hover:border-[#262a34] hover:bg-[#0f1115] hover:text-[#f1f2f4]"
            }`}
          >
            {saved ? (
              <Check className="h-4 w-4 text-[#d94848]" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
