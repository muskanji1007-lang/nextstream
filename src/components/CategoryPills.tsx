"use client";

import { CATEGORIES } from "@/data/videos";
import type { VideoCategory } from "@/types/video";

interface CategoryPillsProps {
  selected: VideoCategory;
  onSelect: (category: VideoCategory) => void;
}

export function CategoryPills({ selected, onSelect }: CategoryPillsProps) {
  return (
    <div
      className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Filter videos by topic"
    >
      {CATEGORIES.map((category) => {
        const isSelected = selected === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(category)}
            className={`shrink-0 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isSelected
                ? "border-[#f1f3f5] bg-[#f1f3f5] text-[#0f1115]"
                : "border-[#262a34] bg-[#161920] text-[#9ba1ae] hover:border-[#373d4c] hover:text-[#f1f3f5]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
