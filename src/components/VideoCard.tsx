"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Check } from "lucide-react";
import type { Video } from "@/types/video";
import { useWatchLater } from "@/context/WatchLaterContext";

interface VideoCardProps {
  video: Video;
  rank?: number;
}

export function VideoCard({ video, rank }: VideoCardProps) {
  const { isSaved, toggleSaved } = useWatchLater();
  const saved = isSaved(video.id);

  return (
    <article className="group flex flex-col">
      {/* Thumbnail link */}
      <Link
        href={`/watch/${video.id}`}
        className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#262a34] bg-[#161920] transition-colors group-hover:border-[#3b4252]"
      >
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />

        {typeof rank === "number" && (
          <span className="absolute left-2.5 top-2.5 rounded-md border border-[#2e3442] bg-[#0f1115]/90 px-2 py-0.5 font-mono text-xs font-semibold text-[#f1f2f4]">
            #{rank}
          </span>
        )}

        <span className="absolute bottom-2.5 right-2.5 rounded bg-[#0f1115]/90 px-1.5 py-0.5 font-mono text-xs font-medium text-[#f1f2f4]">
          {video.duration}
        </span>
      </Link>

      {/* Card details */}
      <div className="mt-3 flex items-start gap-3">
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

          <p className="mt-1 text-xs text-[#9298a5]">{video.creator.name}</p>

          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6e7582]">
            <span>{video.viewsLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleSaved(video.id)}
          aria-label={saved ? "Remove from Watch Later" : "Save to Watch Later"}
          title={saved ? "Saved in Watch Later" : "Save to Watch Later"}
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
            saved
              ? "border-[#d94848]/40 bg-[#d94848]/15 text-[#f1f2f4]"
              : "border-transparent text-[#6e7582] hover:border-[#262a34] hover:bg-[#161920] hover:text-[#f1f2f4]"
          }`}
        >
          {saved ? (
            <Check className="h-4 w-4 text-[#d94848]" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>
      </div>
    </article>
  );
}
