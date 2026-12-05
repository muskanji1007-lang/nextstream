"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Captions,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { Video } from "@/types/video";

interface VideoPlayerProps {
  video: Video;
  currentTime: number;
  onTimeChange: (seconds: number) => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VideoPlayer({
  video,
  currentTime,
  onTimeChange,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [speedIndex, setSpeedIndex] = useState(0);

  const speed = SPEED_OPTIONS[speedIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const intervalMs = Math.round(1000 / speed);
    const timer = setInterval(() => {
      onTimeChange(
        currentTime + 1 >= video.durationSeconds ? 0 : currentTime + 1
      );
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, speed, currentTime, video.durationSeconds, onTimeChange]);

  const activeChapter = useMemo(() => {
    const sorted = [...video.chapters].sort((a, b) => b.seconds - a.seconds);
    return (
      sorted.find((ch) => currentTime >= ch.seconds) ?? video.chapters[0]
    );
  }, [video.chapters, currentTime]);

  const progressPercent = Math.min(
    100,
    (currentTime / video.durationSeconds) * 100
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[#262a34] bg-[#111318]">
      {/* Viewport */}
      <div
        onClick={() => setIsPlaying((prev) => !prev)}
        className="relative aspect-video w-full cursor-pointer select-none overflow-hidden bg-[#0c0e12]"
      >
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          priority
          className={`object-cover transition-opacity duration-300 ${
            isPlaying ? "opacity-35" : "opacity-85"
          }`}
        />

        {/* Active lesson overlay while playing */}
        {isPlaying && activeChapter && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <span className="rounded border border-[#2e3442] bg-[#161920]/90 px-2.5 py-1 font-mono text-xs text-[#9ba1ae]">
              Playing · {activeChapter.time}
            </span>
            <h2 className="mt-3 max-w-xl text-lg font-semibold text-[#f1f3f5] sm:text-2xl">
              {activeChapter.title}
            </h2>
            {showCaptions && (
              <p className="mt-3 max-w-lg rounded-lg border border-[#262a34] bg-[#0f1115]/90 px-4 py-2 text-sm text-[#d1d5db]">
                {activeChapter.summary}
              </p>
            )}
          </div>
        )}

        {/* Center play button when paused */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/35">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-[#161920]/95 text-[#f1f3f5] shadow-lg transition-transform hover:scale-105">
              <Play className="ml-0.5 h-7 w-7 fill-current" />
            </span>
          </div>
        )}
      </div>

      {/* Controls bar */}
      <div className="border-t border-[#262a34] bg-[#161920] px-4 py-3">
        {/* Progress scrubber */}
        <div className="mb-2.5 flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={video.durationSeconds}
            value={currentTime}
            onChange={(e) => onTimeChange(Number(e.target.value))}
            aria-label="Seek video timeline"
            style={{
              background: `linear-gradient(to right, #d94848 ${progressPercent}%, #262a34 ${progressPercent}%)`,
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#d94848]"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          {/* Left controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d212a] text-[#f1f3f5] transition-colors hover:bg-[#262b36]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onTimeChange(0);
                setIsPlaying(false);
              }}
              aria-label="Restart video"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#9ba1ae] transition-colors hover:bg-[#1d212a] hover:text-[#f1f3f5]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? "Unmute" : "Mute"}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#9ba1ae] transition-colors hover:bg-[#1d212a] hover:text-[#f1f3f5]"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <span className="font-mono text-xs text-[#9ba1ae]">
              {formatSeconds(currentTime)} / {video.duration}
            </span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCaptions((prev) => !prev)}
              aria-label="Toggle lesson notes captions"
              className={`flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                showCaptions
                  ? "border-[#3b4252] bg-[#1d212a] text-[#f1f3f5]"
                  : "border-transparent text-[#9ba1ae] hover:bg-[#1d212a]"
              }`}
            >
              <Captions className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Notes</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setSpeedIndex((prev) => (prev + 1) % SPEED_OPTIONS.length)
              }
              aria-label="Change playback speed"
              className="h-8 rounded-lg border border-[#262a34] bg-[#0f1115] px-2.5 font-mono text-xs font-medium text-[#f1f3f5] transition-colors hover:border-[#3b4252]"
            >
              {speed}x
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
