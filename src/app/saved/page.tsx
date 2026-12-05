"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { VIDEOS } from "@/data/videos";
import { useWatchLater } from "@/context/WatchLaterContext";
import { useCustomVideos } from "@/context/CustomVideosContext";
import { VideoCard } from "@/components/VideoCard";
import type { Video } from "@/types/video";

export default function SavedPage() {
  const { savedIds } = useWatchLater();
  const { customVideos } = useCustomVideos();

  const allVideos = [...customVideos, ...VIDEOS];
  const savedVideos = savedIds
    .map((id) => allVideos.find((video) => video.id === id))
    .filter((video): video is Video => Boolean(video));

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262a34] bg-[#161920]">
            <Bookmark className="h-5 w-5 text-[#d94848]" />
          </span>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-[#f1f2f4]">
              Watch Later
            </h1>
            <p className="text-sm text-[#9298a5]">
              Lessons saved in your browser so you can pick up anytime.
            </p>
          </div>
        </div>

        <span className="rounded-md border border-[#262a34] bg-[#161920] px-2.5 py-1 font-mono text-xs text-[#9298a5]">
          {savedVideos.length} saved
        </span>
      </div>

      {savedVideos.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {savedVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#262a34] bg-[#161920] px-6 py-16 text-center">
          <Bookmark className="h-10 w-10 text-[#6e7582]" />
          <h2 className="mt-4 text-base font-semibold text-[#f1f2f4]">
            Your Watch Later list is empty
          </h2>
          <p className="mt-1 max-w-sm text-sm text-[#9298a5]">
            Click the bookmark icon on any lesson card to save it here for later.
          </p>
          <Link
            href="/"
            className="mt-5 rounded-lg bg-[#d94848] px-4 py-2 text-sm font-medium text-[#f1f2f4] transition-colors hover:bg-[#c53b3b]"
          >
            Browse lessons
          </Link>
        </div>
      )}
    </section>
  );
}
