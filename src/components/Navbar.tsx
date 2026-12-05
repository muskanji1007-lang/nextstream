"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Bookmark, Menu, Play, Plus, Search, X } from "lucide-react";
import { useWatchLater } from "@/context/WatchLaterContext";
import { AddVideoModal } from "@/components/AddVideoModal";

interface NavbarProps {
  onToggleSidebar: () => void;
}

function SearchInput({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/");
    }
  };

  const handleClear = () => {
    setQuery("");
    router.push("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex w-full max-w-md items-center"
      role="search"
    >
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6e7582]" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Next.js, TypeScript, Git..."
        aria-label="Search videos"
        className="h-9 w-full rounded-lg border border-[#262a34] bg-[#0f1115] pl-10 pr-9 text-sm text-[#f1f2f4] placeholder-[#6e7582] outline-none transition-colors focus:border-[#4b5563]"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 rounded p-0.5 text-[#9298a5] hover:bg-[#1d212a] hover:text-[#f1f2f4]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
}

function SearchForm() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  return <SearchInput key={urlQuery} initialQuery={urlQuery} />;
}

export function Navbar({ onToggleSidebar }: NavbarProps) {
  const { savedIds } = useWatchLater();
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#262a34] bg-[#161920]/95 px-4 backdrop-blur-sm lg:px-6">
        {/* Left: Menu trigger + Brand logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#9298a5] transition-colors hover:bg-[#1d212a] hover:text-[#f1f2f4]"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#f1f2f4] transition-opacity hover:opacity-90"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#d94848] text-white">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <span className="text-base font-semibold tracking-tight">
              NextStream
            </span>
          </Link>
        </div>

        {/* Center: Search bar wrapped in Suspense for Next.js App Router */}
        <div className="flex flex-1 justify-center">
          <Suspense
            fallback={
              <div className="h-9 w-full max-w-md rounded-lg border border-[#262a34] bg-[#0f1115]" />
            }
          >
            <SearchForm />
          </Suspense>
        </div>

        {/* Right: Add YouTube + Watch Later shortcut */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            aria-label="Add YouTube video or playlist"
            className="flex h-9 items-center gap-1.5 rounded-lg bg-[#d94848] px-3 text-xs font-semibold text-[#f1f2f4] transition-colors hover:bg-[#c53b3b]"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Video</span>
          </button>

          <Link
            href="/saved"
            className="flex h-9 items-center gap-2 rounded-lg border border-[#262a34] bg-[#1d212a] px-3 text-sm font-medium text-[#f1f2f4] transition-colors hover:border-[#373d4c] hover:bg-[#242934]"
          >
            <Bookmark className="h-4 w-4 text-[#d94848]" />
            <span className="hidden md:inline">Watch Later</span>
            {savedIds.length > 0 && (
              <span className="rounded bg-[#2b303c] px-1.5 py-0.5 font-mono text-xs text-[#f1f2f4]">
                {savedIds.length}
              </span>
            )}
          </Link>
        </div>
      </header>

      <AddVideoModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
    </>
  );
}
