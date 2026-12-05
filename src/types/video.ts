export type VideoCategory =
  | "All"
  | "Next.js"
  | "TypeScript"
  | "JavaScript"
  | "Tailwind CSS"
  | "React"
  | "Git & Workflow"
  | "DSA & Core";

export interface VideoChapter {
  time: string;
  seconds: number;
  title: string;
  summary: string;
}

export interface VideoNote {
  id: string;
  text: string;
  timestampSeconds: number | null;
  createdAt: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeId?: string;
  playlistId?: string;
  videoUrl?: string;
  isCustom?: boolean;
  duration: string;
  durationSeconds: number;
  views: number;
  viewsLabel: string;
  uploadedAt: string;
  category: Exclude<VideoCategory, "All">;
  creator: {
    name: string;
    role: string;
    initials: string;
    accentColor: string;
  };
  chapters: VideoChapter[];
  tags: string[];
}
