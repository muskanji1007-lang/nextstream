import { Video, VideoCategory } from "@/types/video";

export const CATEGORIES: VideoCategory[] = [
  "All",
  "Next.js",
  "React",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Git & Workflow",
  "DSA & Core",
];

export const VIDEOS: Video[] = [
  {
    id: "piyush-garg-nextjs-playlist",
    title: "NextJS Master Course (17 Lectures Playlist)",
    description:
      "Piyush Garg's complete Next.js playlist in Hindi covering SSR, CSR, Static Site Generation, Routing, API Routes, Authentication, and real-world deployment.",
    thumbnail: "https://i.ytimg.com/vi/PiN5Op_Lnmw/hqdefault.jpg",
    playlistId: "PLinedj3B30sDP2CHN5P0lDD64yYZ0Nn4J",
    duration: "17 Lectures",
    durationSeconds: 0,
    views: 2400000,
    viewsLabel: "2.4M views",
    uploadedAt: "Piyush Garg",
    category: "Next.js",
    creator: {
      name: "Piyush Garg",
      role: "Full-Stack Educator · Hindi",
      initials: "PG",
      accentColor: "#353D54",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Playlist Lecture 1",
        summary: "Use Next / Prev Episode buttons in the player to switch between all 17 Next.js lectures.",
      },
    ],
    tags: ["piyush-garg", "nextjs", "hindi", "playlist", "ssr"],
  },
  {
    id: "chai-aur-react-playlist",
    title: "Chai aur React (Full Playlist with Projects)",
    description:
      "Hitesh Choudhary's complete Hindi React JS playlist covering JSX, Hooks, Custom Hooks, Context API, Redux Toolkit, and real-world projects.",
    thumbnail: "https://i.ytimg.com/vi/vz1RlUyrc3w/hqdefault.jpg",
    playlistId: "PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige",
    duration: "Playlist",
    durationSeconds: 0,
    views: 3400000,
    viewsLabel: "3.4M views",
    uploadedAt: "Chai aur Code",
    category: "React",
    creator: {
      name: "Chai aur Code",
      role: "Hitesh Choudhary · Hindi",
      initials: "CC",
      accentColor: "#5A363D",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Playlist Episode 1",
        summary: "Use Next / Prev Episode buttons in the player to switch videos in this series.",
      },
    ],
    tags: ["chai-aur-code", "react", "hindi", "playlist", "projects"],
  },
  {
    id: "chai-aur-js-playlist",
    title: "Chai aur JavaScript | हिन्दी (Complete JS Series)",
    description:
      "Learn JavaScript deeply in Hindi — variables, memory, scope, DOM manipulation, events, promises, async/await, and object-oriented JS.",
    thumbnail: "https://i.ytimg.com/vi/Hr5iLG7sUa0/hqdefault.jpg",
    playlistId: "PLu71SKxNbfoBuX3f4EOACle2y-tRC5Q37",
    duration: "Playlist",
    durationSeconds: 0,
    views: 5100000,
    viewsLabel: "5.1M views",
    uploadedAt: "Chai aur Code",
    category: "JavaScript",
    creator: {
      name: "Chai aur Code",
      role: "Hitesh Choudhary · Hindi",
      initials: "CC",
      accentColor: "#57482B",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Playlist Episode 1",
        summary: "Navigate between all episodes in the JavaScript Hindi series directly from the player.",
      },
    ],
    tags: ["chai-aur-code", "javascript", "hindi", "playlist"],
  },
  {
    id: "apna-college-dsa-playlist",
    title: "Complete C++ DSA Course | Data Structures & Algorithms Playlist",
    description:
      "Shradha Khapra's structured DSA placement playlist from Apna College covering arrays, recursion, sorting, linked lists, trees, and graphs.",
    thumbnail: "https://i.ytimg.com/vi/VTLCoHnyACE/hqdefault.jpg",
    playlistId: "PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt",
    duration: "Playlist",
    durationSeconds: 0,
    views: 6800000,
    viewsLabel: "6.8M views",
    uploadedAt: "Apna College",
    category: "DSA & Core",
    creator: {
      name: "Apna College",
      role: "Shradha Khapra · Hindi",
      initials: "AC",
      accentColor: "#3B4B6B",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Playlist Lecture 1",
        summary: "Step through the complete C++ & DSA series using the player's Prev/Next Episode controls.",
      },
    ],
    tags: ["apna-college", "shradha-khapra", "dsa", "cpp", "playlist"],
  },
  {
    id: "apna-college-git-github",
    title: "Complete Git and GitHub Tutorial for Beginners",
    description:
      "Shradha Khapra explains Git init, commits, branching, merging, forking, and Pull Requests step by step in Hindi/Hinglish.",
    thumbnail: "https://i.ytimg.com/vi/Ez8F0nW6S-w/hqdefault.jpg",
    youtubeId: "Ez8F0nW6S-w",
    duration: "1:15:30",
    durationSeconds: 4530,
    views: 4900000,
    viewsLabel: "4.9M views",
    uploadedAt: "Apna College",
    category: "Git & Workflow",
    creator: {
      name: "Apna College",
      role: "Shradha Khapra · Hindi",
      initials: "AC",
      accentColor: "#2E4A5C",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "What is Git & GitHub",
        summary: "Version control basics and setting up your first repository.",
      },
      {
        time: "22:00",
        seconds: 1320,
        title: "Commits, Branches & Merging",
        summary: "Tracking changes cleanly and working across branches.",
      },
      {
        time: "48:00",
        seconds: 2880,
        title: "Forking & Pull Requests",
        summary: "How open-source collaboration works on GitHub.",
      },
    ],
    tags: ["apna-college", "shradha-khapra", "git", "github", "pull-request"],
  },
  {
    id: "apna-college-javascript-pro",
    title: "JavaScript Tutorial for Beginners to Pro (Projects & Notes)",
    description:
      "Shradha Khapra's full JavaScript course covering variables, functions, DOM, events, callbacks, promises, async/await, and mini projects.",
    thumbnail: "https://i.ytimg.com/vi/VlPiVmYuoqw/hqdefault.jpg",
    youtubeId: "VlPiVmYuoqw",
    duration: "11:47:00",
    durationSeconds: 42420,
    views: 7400000,
    viewsLabel: "7.4M views",
    uploadedAt: "Apna College",
    category: "JavaScript",
    creator: {
      name: "Apna College",
      role: "Shradha Khapra · Hindi",
      initials: "AC",
      accentColor: "#2C4B42",
    },
    chapters: [
      {
        time: "00:00",
        seconds: 0,
        title: "Variables, Data Types & Operators",
        summary: "Building your JavaScript foundation from scratch.",
      },
      {
        time: "03:30:00",
        seconds: 12600,
        title: "Functions, Arrays & DOM",
        summary: "Making web pages interactive using JavaScript.",
      },
      {
        time: "08:00:00",
        seconds: 28800,
        title: "Async JS, Promises & APIs",
        summary: "Fetching real data from APIs with async/await.",
      },
    ],
    tags: ["apna-college", "shradha-khapra", "javascript", "dom", "projects"],
  },
  {
    id: "nextjs-app-router",
    title: "Next.js Tutorial for Beginners: App Router & TypeScript",
    description:
      "Learn Next.js App Router fundamentals from scratch with TypeScript: folder-based routing, Server vs Client Components, data fetching, and styling modern full-stack React apps.",
    thumbnail: "https://i.ytimg.com/vi/ZVnjOPwW4ZA/maxresdefault.jpg",
    youtubeId: "ZVnjOPwW4ZA",
    duration: "1:02:55",
    durationSeconds: 3775,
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
    duration: "06:18",
    durationSeconds: 378,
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
    ],
    tags: ["tailwind", "css", "responsive", "ui-design"],
  },
  {
    id: "nextjs-dynamic-routes",
    title: "Next.js in 100 Seconds & Full-Stack Routing Walkthrough",
    description:
      "A concise, high-signal breakdown of how Next.js handles static generation, server-side rendering, dynamic route segments, and production builds.",
    thumbnail: "https://i.ytimg.com/vi/Sklc_fQBmcs/maxresdefault.jpg",
    youtubeId: "Sklc_fQBmcs",
    duration: "11:52",
    durationSeconds: 712,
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
