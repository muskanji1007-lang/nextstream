import { Video, VideoCategory } from "@/types/video";

export const CATEGORIES: VideoCategory[] = [
  "All",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "React",
  "Git & Workflow",
];

export const VIDEOS: Video[] = [
  {
    id: "nextjs-app-router",
    title: "Next.js App Router Explained: Layouts, Pages & File-Based Routing",
    description:
      "Learn how the Next.js App Router maps folders inside src/app directly to URLs, how layout.tsx wraps child pages without re-rendering, and how to organize components cleanly in a real frontend project.",
    thumbnail: "/thumbnails/nextjs-app-router.svg",
    duration: "14:20",
    durationSeconds: 860,
    views: 48200,
    viewsLabel: "48.2K views",
    uploadedAt: "3 days ago",
    category: "Next.js",
    creator: {
      name: "Ananya Verma",
      role: "Frontend Engineer",
      initials: "AV",
      accentColor: "#3B4B6B",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Folder-to-URL mapping in src/app",
        summary: "Every folder with a page.tsx file automatically becomes a route.",
      },
      {
        time: "04:15",
        seconds: 255,
        title: "Shared UI with layout.tsx",
        summary: "Keep your Navbar and fonts persistent while navigating between pages.",
      },
      {
        time: "09:40",
        seconds: 580,
        title: "Organizing components & data",
        summary: "Separate UI components, TypeScript types, and mock/API data clearly.",
      },
    ],
    tags: ["app-router", "routing", "layouts", "beginners"],
  },
  {
    id: "typescript-essentials",
    title: "TypeScript for React & Next.js: Interfaces, Props & Type Safety",
    description:
      "Stop guessing what props a component expects. In this lesson we define TypeScript interfaces for real UI data, type component props cleanly, and catch typos before they reach the browser.",
    thumbnail: "/thumbnails/typescript-essentials.svg",
    duration: "18:05",
    durationSeconds: 1085,
    views: 31900,
    viewsLabel: "31.9K views",
    uploadedAt: "1 week ago",
    category: "TypeScript",
    creator: {
      name: "Rohan Mehta",
      role: "Staff UI Developer",
      initials: "RM",
      accentColor: "#2E4A5C",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Why interfaces matter in UI code",
        summary: "Describe the exact shape of objects like Video, User, and Chapter.",
      },
      {
        time: "06:30",
        seconds: 390,
        title: "Typing React component props",
        summary: "Use TypeScript props so your editor autocompletes every field.",
      },
      {
        time: "12:50",
        seconds: 770,
        title: "Union types for filters & status",
        summary: "Restrict category values so invalid strings fail at compile time.",
      },
    ],
    tags: ["typescript", "interfaces", "props", "react"],
  },
  {
    id: "tailwind-grid-system",
    title: "Building Clean Responsive Grids with Tailwind CSS (No Messy CSS)",
    description:
      "Design balanced video card grids, crisp 1px borders, and mobile-first breakpoints with Tailwind CSS. Focus on spacing, typography hierarchy, and restrained colors that look like a real product.",
    thumbnail: "/thumbnails/tailwind-grid-system.svg",
    duration: "11:45",
    durationSeconds: 705,
    views: 27400,
    viewsLabel: "27.4K views",
    uploadedAt: "2 weeks ago",
    category: "Tailwind CSS",
    creator: {
      name: "Meera Nair",
      role: "Design Engineer",
      initials: "MN",
      accentColor: "#2C4B42",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Mobile-first responsive grids",
        summary: "Scale smoothly from grid-cols-1 on mobile to grid-cols-3 on desktop.",
      },
      {
        time: "04:50",
        seconds: 290,
        title: "Aspect ratio thumbnails",
        summary: "Keep every card aligned using aspect-video and object-cover.",
      },
      {
        time: "08:30",
        seconds: 510,
        title: "Restrained dark-theme contrast",
        summary: "Use subtle surface levels and 1px borders instead of heavy shadows.",
      },
    ],
    tags: ["tailwind", "css-grid", "responsive", "ui-design"],
  },
  {
    id: "react-server-client",
    title: "Server vs Client Components in Next.js: When to Add 'use client'",
    description:
      "One of the most important concepts in modern Next.js: understanding what runs on the server by default and when you actually need 'use client' for hooks like useState, useEffect, and onClick.",
    thumbnail: "/thumbnails/react-server-client.svg",
    duration: "16:10",
    durationSeconds: 970,
    views: 64500,
    viewsLabel: "64.5K views",
    uploadedAt: "5 days ago",
    category: "React",
    creator: {
      name: "Kabir Malhotra",
      role: "Full-Stack Mentor",
      initials: "KM",
      accentColor: "#5A363D",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Default Server Components",
        summary: "Why pages in Next.js App Router run on the server without extra setup.",
      },
      {
        time: "05:45",
        seconds: 345,
        title: "Adding interactivity with 'use client'",
        summary: "When search inputs, buttons, and localStorage require a Client Component.",
      },
      {
        time: "11:20",
        seconds: 680,
        title: "Keeping Client boundaries small",
        summary: "Pass server-fetched data into focused interactive child components.",
      },
    ],
    tags: ["server-components", "use-client", "hooks", "architecture"],
  },
  {
    id: "git-pr-workflow",
    title: "GitHub Open-Source Workflow: Fork, Branch, Commit & Pull Request",
    description:
      "A practical walkthrough of how developers collaborate on GitHub: forking a repository, creating feature branches, writing clean commits, and opening Pull Requests that maintainers love to merge.",
    thumbnail: "/thumbnails/git-pr-workflow.svg",
    duration: "12:50",
    durationSeconds: 770,
    views: 53100,
    viewsLabel: "53.1K views",
    uploadedAt: "4 days ago",
    category: "Git & Workflow",
    creator: {
      name: "Ananya Verma",
      role: "Frontend Engineer",
      initials: "AV",
      accentColor: "#57482B",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Fork vs Clone explained",
        summary: "Why you fork someone else's repo before cloning to your machine.",
      },
      {
        time: "04:40",
        seconds: 280,
        title: "Feature branches & atomic commits",
        summary: "Keep each change focused on a dedicated branch with clear commit messages.",
      },
      {
        time: "09:10",
        seconds: 550,
        title: "Opening a clean Pull Request",
        summary: "Write clear PR descriptions and respond to review comments smoothly.",
      },
    ],
    tags: ["git", "github", "pull-request", "open-source"],
  },
  {
    id: "nextjs-dynamic-routes",
    title: "Dynamic Routes [id] in Next.js: Building a Video Watch Page",
    description:
      "Turn a static grid into a multi-page web app using Next.js dynamic route segments like src/app/watch/[id]/page.tsx, Link navigation, notFound() handling, and generateStaticParams.",
    thumbnail: "/thumbnails/nextjs-dynamic-routes.svg",
    duration: "15:30",
    durationSeconds: 930,
    views: 39800,
    viewsLabel: "39.8K views",
    uploadedAt: "6 days ago",
    category: "Next.js",
    creator: {
      name: "Rohan Mehta",
      role: "Staff UI Developer",
      initials: "RM",
      accentColor: "#353D54",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Creating [id] folder routes",
        summary: "How Next.js captures URL segments via async params.",
      },
      {
        time: "06:10",
        seconds: 370,
        title: "Navigating with next/link",
        summary: "Instant client-side transitions without full browser page reloads.",
      },
      {
        time: "11:00",
        seconds: 660,
        title: "Handling missing videos with notFound()",
        summary: "Safely show a clean 404 state when an invalid video ID is visited.",
      },
    ],
    tags: ["dynamic-routes", "next-link", "watch-page", "params"],
  },
];

export function getVideoById(id: string): Video | undefined {
  return VIDEOS.find((video) => video.id === id);
}

export function getSuggestedVideos(currentId: string): Video[] {
  return VIDEOS.filter((video) => video.id !== currentId);
}

export function getTrendingVideos(): Video[] {
  return [...VIDEOS].sort((a, b) => b.views - a.views);
}
