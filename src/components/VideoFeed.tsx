"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { CATEGORIES, VIDEOS } from "@/data/videos";
import type { VideoCategory } from "@/types/video";
import { useCustomVideos } from "@/context/CustomVideosContext";
import { CategoryPills } from "@/components/CategoryPills";
import { VideoCard } from "@/components/VideoCard";

export function VideoFeed() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { customVideos } = useCustomVideos();

  const rawCategory = searchParams.get("category") ?? "All";
  const selectedCategory: VideoCategory = CATEGORIES.includes(
    rawCategory as VideoCategory
  )
    ? (rawCategory as VideoCategory)
    : "All";

  const query = (searchParams.get("q") ?? "").trim().toLowerCase();

  const handleSelectCategory = (category: VideoCategory) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
  };

  const filteredVideos = useMemo(() => {
    const allVideos = [...customVideos, ...VIDEOS];
    return allVideos.filter((video) => {
      const matchesCategory =
        selectedCategory === "All" || video.category === selectedCategory;
      const matchesQuery =
        !query ||
        video.title.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query) ||
        video.creator.name.toLowerCase().includes(query) ||
        video.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [customVideos, selectedCategory, query]);

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#f1f2f4]">
            {query ? `Results for "${searchParams.get("q")}"` : "Explore Lessons"}
          </h1>
          <p className="mt-1 text-sm text-[#9298a5]">
            Learn. Explore. Stream. Curated tutorials in a distraction-free environment.
          </p>
        </div>

        <span className="self-start rounded-md border border-[#262a34] bg-[#161920] px-2.5 py-1 font-mono text-xs text-[#9298a5] sm:self-auto">
          {filteredVideos.length} {filteredVideos.length === 1 ? "video" : "videos"}
        </span>
      </div>

      <CategoryPills
        selected={selectedCategory}
        onSelect={handleSelectCategory}
      />

      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#262a34] bg-[#161920] px-6 py-16 text-center">
          <SearchX className="h-10 w-10 text-[#6e7582]" />
          <h2 className="mt-4 text-base font-semibold text-[#f1f2f4]">
            No matching videos found
          </h2>
          <p className="mt-1 max-w-sm text-sm text-[#9298a5]">
            Try clearing your search query or switching back to all topics.
          </p>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="mt-5 rounded-lg bg-[#d94848] px-4 py-2 text-sm font-medium text-[#f1f2f4] transition-colors hover:bg-[#c53b3b]"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
