"use client";

import { useState, useRef } from "react";
import { DramaCard } from "@/components/library/DramaCard";
import { mockDramas } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import type { Drama, DramaGenre } from "@/types";
import Link from "next/link";

const genreFilters: { id: DramaGenre | "all"; label: string; emoji: string }[] = [
  { id: "all", label: "All", emoji: "✨" },
  { id: "romance", label: "Romance", emoji: "💕" },
  { id: "historical", label: "Historical", emoji: "⚔️" },
  { id: "fantasy", label: "Fantasy", emoji: "🔮" },
  { id: "school", label: "School", emoji: "📚" },
  { id: "office", label: "Office", emoji: "💼" },
  { id: "thriller", label: "Thriller", emoji: "🔪" },
  { id: "comedy", label: "Comedy", emoji: "😂" },
];

type SortOption = "hot" | "new" | "rating";

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState<DramaGenre | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("hot");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredDramas = mockDramas
    .filter((d) => {
      const matchSearch =
        !search ||
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.cpName.toLowerCase().includes(search.toLowerCase()) ||
        d.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchGenre =
        activeGenre === "all" || d.genres.includes(activeGenre as DramaGenre);
      return matchSearch && matchGenre;
    })
    .sort((a, b) => {
      if (sortBy === "hot") return b.viewCount - a.viewCount;
      if (sortBy === "rating") return b.rating - a.rating;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const featuredDrama = mockDramas.find((d) => d.id === "d2") || mockDramas[0];
  const ongoingDramas = mockDramas.filter((d) => d.status === "ongoing");
  const isSearching = search.length > 0;

  return (
    <div className="h-full flex flex-col bg-[#0d0d0f]">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-2 bg-[#0d0d0f]">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-white text-xl font-bold">
            Drama <span className="gradient-text">Library</span>
          </h1>
          <button
            onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
            className="w-9 h-9 rounded-xl bg-[#1a1a1f] flex items-center justify-center"
          >
            {viewMode === "grid" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="#a0a0ac" strokeWidth={2} className="w-4 h-4">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="#a0a0ac" strokeWidth={2} className="w-4 h-4">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            )}
          </button>
        </div>

        {/* Search bar */}
        <div className="relative mb-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5a5a6a"
            strokeWidth={2}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dramas, CP names, tags..."
            className="w-full bg-[#1a1a1f] text-white placeholder-[#5a5a6a] text-sm pl-9 pr-10 py-2.5 rounded-xl border border-[#2e2e38] focus:outline-none focus:border-[#e8638c] transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5a5a6a]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          )}
        </div>

        {/* Genre filters */}
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {genreFilters.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveGenre(g.id)}
              className={cn(
                "flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                activeGenre === g.id
                  ? "bg-[#e8638c] text-white shadow-[0_0_12px_rgba(232,99,140,0.4)]"
                  : "bg-[#1a1a1f] text-[#a0a0ac] border border-[#2e2e38]"
              )}
            >
              <span>{g.emoji}</span>
              <span>{g.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {isSearching ? (
          /* Search results */
          <div className="px-4 pt-2 pb-6">
            <p className="text-[#5a5a6a] text-xs mb-3">
              {filteredDramas.length} results for &ldquo;{search}&rdquo;
            </p>
            {filteredDramas.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <span className="text-5xl">🔍</span>
                <p className="text-[#5a5a6a] text-sm">No dramas found</p>
                <p className="text-[#3a3a4a] text-xs">Try different keywords or tags</p>
              </div>
            ) : viewMode === "list" ? (
              <div className="divide-y divide-[#1a1a1f]">
                {filteredDramas.map((d) => (
                  <DramaCard key={d.id} drama={d} variant="list" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {filteredDramas.map((d) => (
                  <DramaCard key={d.id} drama={d} variant="grid" />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Default browse view */
          <div className="pb-6">
            {/* Sort tabs */}
            <div className="flex gap-4 px-4 py-3 border-b border-[#1a1a1f]">
              {(["hot", "new", "rating"] as SortOption[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s)}
                  className={cn(
                    "text-sm font-medium pb-1 border-b-2 transition-all capitalize",
                    sortBy === s
                      ? "text-[#e8638c] border-[#e8638c]"
                      : "text-[#5a5a6a] border-transparent"
                  )}
                >
                  {s === "hot" ? "🔥 Hot" : s === "new" ? "✨ New" : "⭐ Top"}
                </button>
              ))}
            </div>

            {/* Featured banner */}
            {activeGenre === "all" && (
              <div className="px-4 pt-4 pb-2">
                <p className="text-white font-semibold text-sm mb-2">
                  🎬 Editor&apos;s Pick
                </p>
                <DramaCard drama={featuredDrama} variant="banner" />
              </div>
            )}

            {/* Currently airing */}
            {activeGenre === "all" && ongoingDramas.length > 0 && (
              <div className="pt-4 pb-2">
                <div className="flex items-center justify-between px-4 mb-2">
                  <p className="text-white font-semibold text-sm flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#e8638c] animate-pulse" />
                    Airing Now
                  </p>
                  <button className="text-[#e8638c] text-xs">See all</button>
                </div>
                <div className="flex gap-3 pl-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                  {ongoingDramas.map((d) => (
                    <div key={d.id} className="flex-shrink-0 w-28">
                      <DramaCard drama={d} variant="grid" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* All dramas grid */}
            <div className="px-4 pt-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-white font-semibold text-sm">
                  {activeGenre === "all"
                    ? "All Dramas"
                    : genreFilters.find((g) => g.id === activeGenre)?.label + " Dramas"}
                </p>
                <span className="text-[#5a5a6a] text-xs">{filteredDramas.length} titles</span>
              </div>
              {viewMode === "list" ? (
                <div className="divide-y divide-[#1a1a1f]">
                  {filteredDramas.map((d) => (
                    <DramaCard key={d.id} drama={d} variant="list" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {filteredDramas.map((d) => (
                    <DramaCard key={d.id} drama={d} variant="grid" />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}