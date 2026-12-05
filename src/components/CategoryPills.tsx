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
                ? "border-[#d94848] bg-[#d94848] text-[#f1f2f4]"
                : "border-[#262a34] bg-[#161920] text-[#9298a5] hover:border-[#373d4c] hover:text-[#f1f2f4]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
