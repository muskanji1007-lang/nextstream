"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Check,
  Clock,
  ThumbsUp,
} from "lucide-react";
import type { Video } from "@/types/video";
import { useWatchLater } from "@/context/WatchLaterContext";
import { VideoPlayer } from "@/components/VideoPlayer";
import { VideoNotes } from "@/components/VideoNotes";

interface WatchViewProps {
  video: Video;
  suggestedVideos: Video[];
}

export function WatchView({ video, suggestedVideos }: WatchViewProps) {
  const [currentTime, setCurrentTime] = useState(0);
  const [seekTarget, setSeekTarget] = useState<{
    seconds: number;
    token: number;
  } | null>(null);
  const [notesOpen, setNotesOpen] = useState(true);
  const { isSaved, toggleSaved, isLiked, toggleLiked } = useWatchLater();

  const saved = isSaved(video.id);
  const liked = isLiked(video.id);

  const handleJumpToTime = (seconds: number) => {
    setSeekTarget({ seconds, token: Date.now() });
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#9298a5] transition-colors hover:text-[#f1f2f4]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to lessons
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main player + info column */}
        <div className="space-y-5 lg:col-span-8">
          <VideoPlayer
            key={video.id}
            video={video}
            seekTarget={seekTarget}
            onTimeUpdate={setCurrentTime}
            notesOpen={notesOpen}
            onToggleNotes={() => setNotesOpen((prev) => !prev)}
          />

          {/* Title & actions */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#262a34] bg-[#161920] px-2.5 py-0.5 text-xs font-medium text-[#9298a5]">
                {video.category}
              </span>
              <span className="text-xs text-[#6e7582]">
                {video.viewsLabel} · {video.uploadedAt}
              </span>
            </div>

            <h1 className="text-xl font-semibold leading-snug tracking-tight text-[#f1f2f4] sm:text-2xl">
              {video.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#262a34] py-4">
              {/* Creator info */}
              <div className="flex items-center gap-3">
                <div
                  style={{ backgroundColor: video.creator.accentColor }}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-[#f1f2f4]"
                >
                  {video.creator.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#f1f2f4]">
                    {video.creator.name}
                  </p>
                  <p className="text-xs text-[#9298a5]">{video.creator.role}</p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleLiked(video.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                    liked
                      ? "border-[#d94848] bg-[#d94848] text-[#f1f2f4]"
                      : "border-[#262a34] bg-[#161920] text-[#f1f2f4] hover:border-[#3b4252]"
                  }`}
                >
                  <ThumbsUp className="h-4 w-4" />
                  <span>{liked ? "Liked" : "Like"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaved(video.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                    saved
                      ? "border-[#d94848] bg-[#d94848] text-[#f1f2f4]"
                      : "border-[#262a34] bg-[#161920] text-[#f1f2f4] hover:border-[#3b4252]"
                  }`}
                >
                  {saved ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      <span>Watch Later</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Functional Per-Video Notes */}
          {notesOpen && (
            <VideoNotes
              videoId={video.id}
              currentTime={currentTime}
              onJumpToTime={handleJumpToTime}
            />
          )}

          {/* Description */}
          <div className="rounded-xl border border-[#262a34] bg-[#161920] p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-[#f1f2f4]">
              About this lesson
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9298a5]">
              {video.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {video.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#0f1115] px-2.5 py-1 font-mono text-xs text-[#9298a5]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Chapters */}
          <div className="rounded-xl border border-[#262a34] bg-[#161920] p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#9298a5]" />
              <h2 className="text-sm font-semibold text-[#f1f2f4]">
                Chapters (click to jump)
              </h2>
            </div>

            <div className="space-y-2">
              {video.chapters.map((chapter) => (
                <button
                  key={chapter.time}
                  type="button"
                  onClick={() => handleJumpToTime(chapter.seconds)}
                  className="flex w-full items-start gap-3 rounded-lg border border-transparent bg-[#0f1115]/70 p-3 text-left transition-colors hover:border-[#262a34] hover:bg-[#1d212a]"
                >
                  <span className="mt-0.5 rounded bg-[#1d212a] px-2 py-0.5 font-mono text-xs font-medium text-[#d94848]">
                    {chapter.time}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#f1f2f4]">
                      {chapter.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9298a5]">
                      {chapter.summary}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Up Next */}
        <aside className="space-y-4 lg:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#9298a5]">
            Up Next
          </h2>

          <div className="space-y-3">
            {suggestedVideos.map((item) => (
              <Link
                key={item.id}
                href={`/watch/${item.id}`}
                className="group flex gap-3 rounded-xl border border-[#262a34] bg-[#161920] p-2.5 transition-colors hover:border-[#3b4252]"
              >
                <div className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-[#0f1115]">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute bottom-1 right-1 rounded bg-[#0f1115]/90 px-1 py-0.5 font-mono text-[10px] text-[#f1f2f4]">
                    {item.duration}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-xs font-semibold leading-snug text-[#f1f2f4] group-hover:text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#9298a5]">
                    {item.creator.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6e7582]">
                    {item.viewsLabel}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
