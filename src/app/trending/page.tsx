import type { Metadata } from "next";
import { Flame } from "lucide-react";
import { getTrendingVideos } from "@/data/videos";
import { VideoCard } from "@/components/VideoCard";

export const metadata: Metadata = {
  title: "Trending — NextStream",
  description: "Most watched frontend and Next.js lessons on NextStream.",
};

export default function TrendingPage() {
  const trending = getTrendingVideos();

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262a34] bg-[#161920]">
          <Flame className="h-5 w-5 text-[#d94848]" />
        </span>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#f1f2f4]">
            Trending Lessons
          </h1>
          <p className="text-sm text-[#9298a5]">
            Ranked by total views across the developer community.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
        {trending.map((video, index) => (
          <VideoCard key={video.id} video={video} rank={index + 1} />
        ))}
      </div>
    </section>
  );
}
