# NextStream

A clean, distraction-free developer learning and video streaming web application built from scratch with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Home Feed (`/`)**: Responsive video grid with live URL-synced search and topic category filtering (`Next.js`, `TypeScript`, `Tailwind CSS`, `React`, `Git & Workflow`).
- **Dynamic Watch Page (`/watch/[id]`)**: Interactive lesson player with play/pause, timeline scrubbing, playback speed (`1x`, `1.25x`, `1.5x`), notes overlay, clickable chapter timestamps, Like toggle, and Up Next suggestions.
- **Trending (`/trending`)**: Lessons ranked by view count.
- **Watch Later (`/saved`)**: Persistent saved lessons backed by `localStorage` via React Context.
- **Responsive Navigation**: Sticky top bar and collapsible sidebar (desktop toggle + mobile drawer).

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Studio Charcoal theme tokens and global styles
│   ├── layout.tsx           # Root layout, Google Fonts, WatchLaterProvider, AppShell
│   ├── page.tsx             # Home feed page (Server Component + Suspense)
│   ├── saved/page.tsx       # Watch Later page
│   ├── trending/page.tsx    # Trending page
│   └── watch/[id]/page.tsx  # Dynamic lesson watch page
├── components/              # Reusable UI components
├── context/                 # Client state & localStorage persistence
├── data/                    # Curated video dataset & helper queries
└── types/                   # TypeScript interfaces
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
