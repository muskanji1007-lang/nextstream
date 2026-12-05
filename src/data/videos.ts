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
    title: "Next.js Tutorial for Beginners: App Router & TypeScript",
    description:
      "Learn Next.js App Router fundamentals from scratch with TypeScript: folder-based routing, Server vs Client Components, data fetching, and styling modern full-stack React apps.",
    thumbnail: "https://i.ytimg.com/vi/ZVnjOPwW4ZA/maxresdefault.jpg",
    youtubeId: "ZVnjOPwW4ZA",
    duration: "1:01:36",
    durationSeconds: 3696,
    views: 1900000,
    viewsLabel: "1.9M views",
    uploadedAt: "Programming with Mosh",
    category: "Next.js",
    creator: {
      name: "Programming with Mosh",
      role: "Software Engineering Educator",
      initials: "PM",
      accentColor: "#3B4B6B",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Introduction & Next.js overview",
        summary: "What Next.js adds on top of React for routing and rendering.",
      },
      {
        time: "12:00",
        seconds: 720,
        title: "Routing & Navigation in App Router",
        summary: "Creating pages inside app/ and navigating with Link.",
      },
      {
        time: "24:00",
        seconds: 1440,
        title: "Client vs Server Components",
        summary: "When to keep components on the server and when to use 'use client'.",
      },
    ],
    tags: ["nextjs", "app-router", "typescript", "beginners"],
  },
  {
    id: "typescript-essentials",
    title: "TypeScript Tutorial for Beginners: Types, Interfaces & Functions",
    description:
      "A practical TypeScript walkthrough covering static typing, compiler setup, arrays, tuples, functions, objects, and interfaces so you can catch bugs before runtime.",
    thumbnail: "https://i.ytimg.com/vi/d56mG7DezGs/maxresdefault.jpg",
    youtubeId: "d56mG7DezGs",
    duration: "1:04:28",
    durationSeconds: 3868,
    views: 2100000,
    viewsLabel: "2.1M views",
    uploadedAt: "Programming with Mosh",
    category: "TypeScript",
    creator: {
      name: "Programming with Mosh",
      role: "Software Engineering Educator",
      initials: "PM",
      accentColor: "#2E4A5C",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Why TypeScript matters",
        summary: "Adding type safety and autocomplete on top of JavaScript.",
      },
      {
        time: "18:00",
        seconds: 1080,
        title: "Built-in types, arrays & functions",
        summary: "Annotating parameters, return types, and strict checks.",
      },
      {
        time: "36:00",
        seconds: 2160,
        title: "Objects, type aliases & unions",
        summary: "Structuring clean reusable data models for frontend apps.",
      },
    ],
    tags: ["typescript", "interfaces", "types", "javascript"],
  },
  {
    id: "tailwind-grid-system",
    title: "Tailwind CSS v4 Setup & Workflow with React and Vite",
    description:
      "See how Tailwind CSS v4 simplifies installation and configuration using @import \"tailwindcss\" and CSS-first theme tokens to build fast, responsive UI layouts.",
    thumbnail: "https://i.ytimg.com/vi/sHnG8tIYMB4/maxresdefault.jpg",
    youtubeId: "sHnG8tIYMB4",
    duration: "10:15",
    durationSeconds: 615,
    views: 120000,
    viewsLabel: "120K views",
    uploadedAt: "Lukas Web Dev",
    category: "Tailwind CSS",
    creator: {
      name: "Lukas | Web Dev",
      role: "Design & Frontend Developer",
      initials: "LW",
      accentColor: "#2C4B42",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "What changed in Tailwind v4",
        summary: "Zero-config setup and faster CSS builds.",
      },
      {
        time: "03:30",
        seconds: 210,
        title: "Installing & importing Tailwind",
        summary: "Using @import \"tailwindcss\" inside globals.css.",
      },
      {
        time: "06:45",
        seconds: 405,
        title: "Building responsive utility layouts",
        summary: "Structuring clean spacing, borders, and dark-mode surfaces.",
      },
    ],
    tags: ["tailwind", "css", "responsive", "ui-design"],
  },
  {
    id: "react-server-client",
    title: "React Tutorial for Beginners: Components, Props & State",
    description:
      "Master core React fundamentals — JSX, reusable components, passing props, managing state with hooks, and handling user events cleanly.",
    thumbnail: "https://i.ytimg.com/vi/SqcY0GlETPk/maxresdefault.jpg",
    youtubeId: "SqcY0GlETPk",
    duration: "1:20:03",
    durationSeconds: 4803,
    views: 2500000,
    viewsLabel: "2.5M views",
    uploadedAt: "Programming with Mosh",
    category: "React",
    creator: {
      name: "Programming with Mosh",
      role: "Software Engineering Educator",
      initials: "PM",
      accentColor: "#5A363D",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "How React components work",
        summary: "Breaking a UI into focused, reusable building blocks.",
      },
      {
        time: "22:00",
        seconds: 1320,
        title: "State & Event Handling",
        summary: "Updating UI interactively with useState and click handlers.",
      },
      {
        time: "45:00",
        seconds: 2700,
        title: "Passing Props & Composition",
        summary: "Sharing data and callbacks cleanly between parent and child.",
      },
    ],
    tags: ["react", "components", "hooks", "state"],
  },
  {
    id: "git-pr-workflow",
    title: "Git and GitHub for Beginners: Commits, Branches & Pull Requests",
    description:
      "A complete beginner-to-confident walkthrough of Git and GitHub: initializing repos, staging files, writing meaningful commits, creating branches, forking, and opening Pull Requests.",
    thumbnail: "https://i.ytimg.com/vi/RGOj5yH7evk/maxresdefault.jpg",
    youtubeId: "RGOj5yH7evk",
    duration: "1:08:29",
    durationSeconds: 4109,
    views: 4200000,
    viewsLabel: "4.2M views",
    uploadedAt: "freeCodeCamp.org",
    category: "Git & Workflow",
    creator: {
      name: "freeCodeCamp.org",
      role: "Open-Source Learning Community",
      initials: "FC",
      accentColor: "#57482B",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Git basics & repository setup",
        summary: "Initializing git, staging changes, and making clean commits.",
      },
      {
        time: "20:00",
        seconds: 1200,
        title: "Pushing code to GitHub",
        summary: "Connecting origin remotes and pushing branches safely.",
      },
      {
        time: "38:00",
        seconds: 2280,
        title: "Branching, Merging & Pull Requests",
        summary: "Collaborating with teams and open-source maintainers.",
      },
    ],
    tags: ["git", "github", "pull-request", "commits"],
  },
  {
    id: "nextjs-dynamic-routes",
    title: "Next.js in 100 Seconds & Full-Stack Routing Walkthrough",
    description:
      "A concise, high-signal breakdown of how Next.js handles static generation, server-side rendering, dynamic route segments, and production builds.",
    thumbnail: "https://i.ytimg.com/vi/Sklc_fQBmcs/maxresdefault.jpg",
    youtubeId: "Sklc_fQBmcs",
    duration: "11:46",
    durationSeconds: 706,
    views: 1600000,
    viewsLabel: "1.6M views",
    uploadedAt: "Fireship",
    category: "Next.js",
    creator: {
      name: "Fireship",
      role: "Developer Educator",
      initials: "FS",
      accentColor: "#353D54",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Next.js in 100 Seconds",
        summary: "Why Next.js powers modern React production apps.",
      },
      {
        time: "03:00",
        seconds: 180,
        title: "Dynamic Route Segments",
        summary: "Building parameterized URLs like /watch/[id] cleanly.",
      },
      {
        time: "07:00",
        seconds: 420,
        title: "Rendering strategies & builds",
        summary: "Combining static pre-rendering with dynamic client interactivity.",
      },
    ],
    tags: ["nextjs", "dynamic-routes", "ssr", "architecture"],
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
