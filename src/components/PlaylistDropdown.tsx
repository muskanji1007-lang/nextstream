"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ListVideo, Play } from "lucide-react";

export interface PlaylistEpisodeItem {
  index: number;
  videoId: string;
  title: string;
}

interface PlaylistDropdownProps {
  episodes: PlaylistEpisodeItem[];
  currentIndex: number;
  disabled?: boolean;
  onSelectEpisode: (index: number) => void;
}

export function PlaylistDropdown({
  episodes,
  currentIndex,
  disabled = false,
  onSelectEpisode,
}: PlaylistDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const activeEpisode = episodes[currentIndex];
  const totalCount = episodes.length;

  return (
    <div ref={dropdownRef} className="relative min-w-0 flex-1 sm:max-w-md">
      <button
        type="button"
        disabled={disabled || totalCount === 0}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Choose playlist lecture"
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#262a34] bg-[#161920] px-3 py-1.5 text-left text-xs transition-colors hover:border-[#3b4252] disabled:opacity-50"
      >
        <span className="flex min-w-0 items-center gap-2">
          <ListVideo className="h-4 w-4 shrink-0 text-[#d94848]" />
          <span className="shrink-0 rounded bg-[#1d212a] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#f1f2f4]">
            {totalCount > 0 ? `${currentIndex + 1} / ${totalCount}` : "Playlist"}
          </span>
          <span className="truncate font-medium text-[#f1f2f4]">
            {activeEpisode?.title ?? "Loading episodes..."}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#9298a5] transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && totalCount > 0 && (
        <div
          role="listbox"
          aria-label="Playlist lectures"
          className="absolute left-0 top-full z-40 mt-1.5 max-h-72 w-full min-w-[280px] overflow-y-auto rounded-xl border border-[#262a34] bg-[#161920] p-1.5 shadow-2xl sm:w-[440px]"
        >
          <div className="mb-1 flex items-center justify-between border-b border-[#262a34] px-2.5 py-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9298a5]">
              Playlist Episodes
            </span>
            <span className="font-mono text-[11px] text-[#6e7582]">
              {totalCount} videos
            </span>
          </div>

          <div className="space-y-0.5">
            {episodes.map((ep) => {
              const isActive = ep.index === currentIndex;
              return (
                <button
                  key={`${ep.videoId}-${ep.index}`}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    onSelectEpisode(ep.index);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                    isActive
                      ? "bg-[#d94848]/15 text-[#f1f2f4]"
                      : "text-[#9298a5] hover:bg-[#1d212a] hover:text-[#f1f2f4]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-semibold ${
                        isActive
                          ? "bg-[#d94848] text-[#f1f2f4]"
                          : "bg-[#0f1115] text-[#9298a5]"
                      }`}
                    >
                      {isActive ? (
                        <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                      ) : (
                        ep.index + 1
                      )}
                    </span>
                    <span className="truncate font-medium">{ep.title}</span>
                  </span>

                  {isActive && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#d94848]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
