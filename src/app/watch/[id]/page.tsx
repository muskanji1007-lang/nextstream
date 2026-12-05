import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VIDEOS, getSuggestedVideos, getVideoById } from "@/data/videos";
import { WatchView } from "@/components/WatchView";

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return VIDEOS.map((video) => ({ id: video.id }));
}

export async function generateMetadata({
  params,
}: WatchPageProps): Promise<Metadata> {
  const { id } = await params;
  const video = getVideoById(id);

  if (!video) {
    return { title: "Video not found — NextStream" };
  }

  return {
    title: `${video.title} — NextStream`,
    description: video.description,
  };
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  const video = getVideoById(id);

  if (!video) {
    notFound();
  }

  const suggestedVideos = getSuggestedVideos(video.id);

  return <WatchView video={video} suggestedVideos={suggestedVideos} />;
}
