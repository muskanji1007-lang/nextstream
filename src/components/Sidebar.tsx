"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Flame, FolderCode, Home, X } from "lucide-react";
import { CATEGORIES } from "@/data/videos";
import { useWatchLater } from "@/context/WatchLaterContext";

interface SidebarProps {
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/trending", label: "Trending", icon: Flame },
  { href: "/saved", label: "Watch Later", icon: Bookmark },
];

export function Sidebar({
  desktopOpen,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { savedIds } = useWatchLater();

  const topicCategories = CATEGORIES.filter((cat) => cat !== "All");

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-black/55 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-14 z-40 h-[calc(100vh-3.5rem)] w-56 shrink-0 border-r border-[#262a34] bg-[#161920] transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${
          desktopOpen
            ? "lg:sticky lg:block lg:translate-x-0"
            : "lg:hidden"
        }`}
      >
        <div className="flex h-full flex-col justify-between p-3">
          <div className="space-y-6">
            {/* Mobile close button */}
            <div className="flex items-center justify-between px-2 lg:hidden">
              <span className="text-xs font-medium uppercase tracking-wider text-[#6e7582]">
                Navigation
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="rounded p-1 text-[#9298a5] hover:bg-[#1d212a] hover:text-[#f1f2f4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Primary navigation */}
            <nav aria-label="Main navigation" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onCloseMobile}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-[#262a34] bg-[#1d212a] text-[#f1f2f4]"
                        : "border-transparent text-[#9298a5] hover:bg-[#1d212a]/60 hover:text-[#f1f2f4]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? "text-[#d94848]" : "text-[#9298a5]"
                        }`}
                      />
                      {item.label}
                    </span>
                    {item.href === "/saved" && savedIds.length > 0 && (
                      <span className="rounded bg-[#262a34] px-1.5 py-0.5 font-mono text-xs text-[#9298a5]">
                        {savedIds.length}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Topic shortcuts */}
            <div className="border-t border-[#262a34] pt-4">
              <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-[#6e7582]">
                Topics
              </p>
              <div className="space-y-1">
                {topicCategories.map((topic) => (
                  <Link
                    key={topic}
                    href={`/?category=${encodeURIComponent(topic)}`}
                    onClick={onCloseMobile}
                    className="flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm text-[#9298a5] transition-colors hover:bg-[#1d212a]/60 hover:text-[#f1f2f4]"
                  >
                    <FolderCode className="h-3.5 w-3.5 text-[#6e7582]" />
                    <span>{topic}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#262a34] px-3 pt-3 text-xs text-[#6e7582]">
            <p className="font-medium text-[#9298a5]">NextStream</p>
            <p className="mt-0.5">Learn. Explore. Stream.</p>
          </div>
        </div>
      </aside>
    </>
  );
}
