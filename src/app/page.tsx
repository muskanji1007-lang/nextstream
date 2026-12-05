import { Suspense } from "react";
import { VideoFeed } from "@/components/VideoFeed";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="h-14 w-64 animate-pulse rounded-lg bg-[#161920]" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="aspect-video animate-pulse rounded-xl bg-[#161920]"
              />
            ))}
          </div>
        </div>
      }
    >
      <VideoFeed />
    </Suspense>
  );
}
