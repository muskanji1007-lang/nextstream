"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Loader2, Plus, Sparkles, X } from "lucide-react";
import { CATEGORIES } from "@/data/videos";
import type { Video, VideoCategory } from "@/types/video";
import { getInitials, parseYouTubeUrl } from "@/lib/youtube";
import { useCustomVideos } from "@/context/CustomVideosContext";

interface AddVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SelectableCategory = Exclude<VideoCategory, "All">;

export function AddVideoModal({ isOpen, onClose }: AddVideoModalProps) {
  const { addCustomVideo } = useCustomVideos();

  const [urlInput, setUrlInput] = useState("");
  const [title, setTitle] = useState("");
  const [creatorName, setCreatorName] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [category, setCategory] = useState<SelectableCategory>("React");
  const [youtubeId, setYoutubeId] = useState<string | undefined>(undefined);
  const [playlistId, setPlaylistId] = useState<string | undefined>(undefined);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const selectableCategories = CATEGORIES.filter(
    (c): c is SelectableCategory => c !== "All"
  );

  const resetForm = () => {
    setUrlInput("");
    setTitle("");
    setCreatorName("");
    setThumbnail("");
    setCategory("React");
    setYoutubeId(undefined);
    setPlaylistId(undefined);
    setError(null);
  };

  const handleFetchMeta = async () => {
    setError(null);
    const parsed = parseYouTubeUrl(urlInput);
    if (!parsed) {
      setError(
        "Please paste a valid YouTube video or playlist link (e.g. youtube.com/watch?v=... or youtube.com/playlist?list=...)."
      );
      return;
    }

    setIsFetching(true);
    try {
      const response = await fetch(
        `/api/youtube-meta?url=${encodeURIComponent(urlInput.trim())}`
      );
      const data = (await response.json()) as {
        title?: string;
        authorName?: string;
        thumbnailUrl?: string;
        youtubeId?: string;
        playlistId?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Could not fetch video info from YouTube.");
        return;
      }

      setTitle(data.title ?? "");
      setCreatorName(data.authorName ?? "YouTube Creator");
      setThumbnail(data.thumbnailUrl ?? "");
      setYoutubeId(data.youtubeId);
      setPlaylistId(data.playlistId);
    } catch {
      setError("Network error while fetching YouTube metadata.");
    } finally {
      setIsFetching(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const parsed = parseYouTubeUrl(urlInput);
    const finalYoutubeId = youtubeId ?? parsed?.youtubeId;
    const finalPlaylistId = playlistId ?? parsed?.playlistId;

    if (!finalYoutubeId && !finalPlaylistId) {
      setError("Please enter a valid YouTube video or playlist URL first.");
      return;
    }

    const finalTitle = title.trim();
    if (!finalTitle) {
      setError("Please click Fetch Info or enter a title for this lesson.");
      return;
    }

    const finalCreator = creatorName.trim() || "YouTube Creator";
    const idSlug = `custom-${finalPlaylistId ?? finalYoutubeId}-${Date.now().toString(36)}`;

    const newVideo: Video = {
      id: idSlug,
      title: finalTitle,
      description: finalPlaylistId
        ? `Added YouTube playlist by ${finalCreator}. Use Prev / Next Episode controls in the player to watch all lessons in order.`
        : `Added YouTube lesson by ${finalCreator}.`,
      thumbnail:
        thumbnail ||
        (finalYoutubeId
          ? `https://i.ytimg.com/vi/${finalYoutubeId}/hqdefault.jpg`
          : "/thumbnails/nextjs-app-router.svg"),
      youtubeId: finalPlaylistId ? undefined : finalYoutubeId,
      playlistId: finalPlaylistId,
      isCustom: true,
      duration: finalPlaylistId ? "Playlist" : "YouTube",
      durationSeconds: 0,
      views: 1,
      viewsLabel: "Added by you",
      uploadedAt: finalCreator,
      category,
      creator: {
        name: finalCreator,
        role: "YouTube Creator",
        initials: getInitials(finalCreator),
        accentColor: "#3B4B6B",
      },
      chapters: [
        {
          time: "00:00",
          seconds: 0,
          title: finalPlaylistId ? "Start Playlist" : "Start Lesson",
          summary: finalTitle,
        },
      ],
      tags: ["custom", category.toLowerCase().replace(/\s+/g, "-")],
    };

    addCustomVideo(newVideo);
    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-video-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-[#262a34] bg-[#161920] p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#262a34] pb-3">
          <div>
            <h2
              id="add-video-title"
              className="text-base font-semibold text-[#f1f2f4]"
            >
              Add YouTube Video or Playlist
            </h2>
            <p className="mt-0.5 text-xs text-[#9298a5]">
              Paste any Chai aur Code, Apna College, or YouTube tutorial link.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#9298a5] hover:bg-[#1d212a] hover:text-[#f1f2f4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* URL + Fetch button */}
          <div>
            <label
              htmlFor="youtube-url-input"
              className="mb-1.5 block text-xs font-medium text-[#9298a5]"
            >
              YouTube Video or Playlist URL
            </label>
            <div className="flex gap-2">
              <input
                id="youtube-url-input"
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/playlist?list=..."
                className="h-9 flex-1 rounded-lg border border-[#262a34] bg-[#0f1115] px-3 text-sm text-[#f1f2f4] placeholder-[#6e7582] outline-none focus:border-[#4b5563]"
              />
              <button
                type="button"
                onClick={handleFetchMeta}
                disabled={isFetching || !urlInput.trim()}
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#1d212a] px-3 text-xs font-medium text-[#f1f2f4] transition-colors hover:border-[#3b4252] disabled:opacity-50"
              >
                {isFetching ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-[#d94848]" />
                )}
                <span>Fetch Info</span>
              </button>
            </div>
          </div>

          {thumbnail && (
            <div className="flex items-center gap-3 rounded-lg border border-[#262a34] bg-[#0f1115] p-2.5">
              <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded">
                <Image
                  src={thumbnail}
                  alt={title || "YouTube preview"}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded bg-[#d94848]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#d94848]">
                  {playlistId ? "PLAYLIST" : "VIDEO"}
                </span>
                <p className="mt-1 truncate text-xs font-medium text-[#f1f2f4]">
                  {title}
                </p>
                <p className="truncate text-[11px] text-[#9298a5]">
                  {creatorName}
                </p>
              </div>
            </div>
          )}

          {/* Editable Title */}
          <div>
            <label
              htmlFor="lesson-title-input"
              className="mb-1.5 block text-xs font-medium text-[#9298a5]"
            >
              Lesson / Playlist Title
            </label>
            <input
              id="lesson-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chai aur React Playlist"
              className="h-9 w-full rounded-lg border border-[#262a34] bg-[#0f1115] px-3 text-sm text-[#f1f2f4] placeholder-[#6e7582] outline-none focus:border-[#4b5563]"
            />
          </div>

          {/* Creator & Category */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="creator-name-input"
                className="mb-1.5 block text-xs font-medium text-[#9298a5]"
              >
                Creator / Channel
              </label>
              <input
                id="creator-name-input"
                type="text"
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                placeholder="Chai aur Code / Apna College"
                className="h-9 w-full rounded-lg border border-[#262a34] bg-[#0f1115] px-3 text-sm text-[#f1f2f4] placeholder-[#6e7582] outline-none focus:border-[#4b5563]"
              />
            </div>

            <div>
              <label
                htmlFor="category-select"
                className="mb-1.5 block text-xs font-medium text-[#9298a5]"
              >
                Topic Category
              </label>
              <select
                id="category-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as SelectableCategory)
                }
                className="h-9 w-full rounded-lg border border-[#262a34] bg-[#0f1115] px-3 text-sm text-[#f1f2f4] outline-none focus:border-[#4b5563]"
              >
                {selectableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-[#d94848]/40 bg-[#d94848]/10 px-3 py-2 text-xs text-[#f1f2f4]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 border-t border-[#262a34] pt-4">
            <button
              type="button"
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="rounded-lg border border-[#262a34] bg-[#0f1115] px-4 py-2 text-xs font-medium text-[#9298a5] hover:text-[#f1f2f4]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#d94848] px-4 py-2 text-xs font-semibold text-[#f1f2f4] transition-colors hover:bg-[#c53b3b]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add to NextStream
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
