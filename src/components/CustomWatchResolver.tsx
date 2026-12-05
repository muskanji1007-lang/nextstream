"use client";

import Link from "next/link";
import { ArrowLeft, VideoOff } from "lucide-react";
import { VIDEOS } from "@/data/videos";
import { useCustomVideos } from "@/context/CustomVideosContext";
import { WatchView } from "@/components/WatchView";

export function CustomWatchResolver({ id }: { id: string }) {
  const { customVideos, getCustomVideoById } = useCustomVideos();
  const video = getCustomVideoById(id);

  if (!video) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-xl border border-[#262a34] bg-[#161920] px-6 py-16 text-center">
        <VideoOff className="h-10 w-10 text-[#6e7582]" />
        <h1 className="mt-4 text-lg font-semibold text-[#f1f2f4]">
          Lesson not found
        </h1>
        <p className="mt-1 text-sm text-[#9298a5]">
          This video may have been removed or the URL is invalid.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#d94848] px-4 py-2 text-sm font-medium text-[#f1f2f4] transition-colors hover:bg-[#c53b3b]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to lessons
        </Link>
      </div>
    );
  }

  const suggestedVideos = [...customVideos, ...VIDEOS].filter(
    (item) => item.id !== video.id
  );

  return <WatchView video={video} suggestedVideos={suggestedVideos} />;
}
