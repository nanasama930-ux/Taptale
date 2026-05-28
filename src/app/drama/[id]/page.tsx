"use client";

import { use, useState } from "react";
import Link from "next/link";
import { mockDramas } from "@/lib/mockData";
import { formatNumber, cn } from "@/lib/utils";
import { DramaCard } from "@/components/library/DramaCard";

function RelatedDramas({ currentId }: { currentId: string }) {
  const related = mockDramas.filter((d) => d.id !== currentId);
  return (
    <div className="p-4 grid grid-cols-3 gap-3">
      {related.map((d) => (
        <DramaCard key={d.id} drama={d} variant="grid" />
      ))}
    </div>
  );
}

function generateEpisodes(drama: (typeof mockDramas)[0]) {
  return Array.from({ length: drama.episodesCount }, (_, i) => ({
    id: `${drama.id}-ep-${i + 1}`,
    index: i + 1,
    isVip: drama.isVip && i >= 8,
  }));
}

export default function DramaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const drama = mockDramas.find((d) => d.id === id) || mockDramas[0];
  const episodes = generateEpisodes(drama);

  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);
  const [activeTab, setActiveTab] = useState<"episodes" | "related">("episodes");

  const statusColor =
    drama.status === "ongoing"
      ? "text-[#e8638c]"
      : drama.status === "completed"
      ? "text-[#2ecc71]"
      : "text-[#f39c12]";
  const statusLabel =
    drama.status === "ongoing"
      ? "Airing"
      : drama.status === "completed"
      ? "Completed"
      : "Coming Soon";

  return (
    <div className="h-full flex flex-col bg-[#0d0d0f] overflow-hidden">
      {/* Hero */}
      <div className="relative flex-shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={drama.cover}
          alt={drama.title}
          className="w-full h-52 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-[#0d0d0f]" />

        {/* Back button */}
        <Link
          href="/library"
          className="absolute top-4 left-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} className="w-5 h-5">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

        {/* Share button */}
        <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-4 h-4">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </button>
      </div>

      {/* Info section */}
      <div className="flex-shrink-0 px-4 -mt-4 pb-4">
        <div className="flex gap-1.5 mb-2 flex-wrap">
          {drama.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-[#e8638c] bg-[#e8638c]/10 px-2 py-0.5 rounded-full border border-[#e8638c]/20"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-white text-2xl font-bold mb-0.5">{drama.title}</h1>
        {drama.originalTitle && (
          <p className="text-[#5a5a6a] text-xs mb-3">{drama.originalTitle}</p>
        )}

        <div className="flex items-center gap-4 mb-3 text-xs flex-wrap">
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 24 24" fill="#f39c12" className="w-3.5 h-3.5">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span className="text-white font-semibold">{drama.rating}</span>
          </span>
          <span className="text-[#a0a0ac]">{formatNumber(drama.viewCount)} views</span>
          <span className={cn("font-medium", statusColor)}>● {statusLabel}</span>
          <span className="text-[#a0a0ac]">
            {drama.episodesCount} eps · {drama.country}
          </span>
        </div>

        <p className="text-[#e8638c] text-sm font-semibold mb-3">⚡ CP: {drama.cpName}</p>

        <div className="mb-4">
          <p
            className={cn(
              "text-[#a0a0ac] text-sm leading-relaxed",
              !isDescExpanded && "line-clamp-2"
            )}
          >
            {drama.synopsis}
          </p>
          <button
            onClick={() => setIsDescExpanded(!isDescExpanded)}
            className="text-[#e8638c] text-xs mt-1"
          >
            {isDescExpanded ? "Show less ↑" : "More ↓"}
          </button>
        </div>

        <div className="flex gap-2">
          <Link
            href="/feed"
            className="flex-1 flex items-center justify-center gap-2 bg-[#e8638c] text-white font-semibold text-sm py-3 rounded-xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Now
          </Link>
          <button
            onClick={() => setIsFollowed(!isFollowed)}
            className={cn(
              "flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border text-sm font-medium transition-all",
              isFollowed
                ? "bg-[#e8638c]/10 border-[#e8638c] text-[#e8638c]"
                : "bg-[#1a1a1f] border-[#2e2e38] text-[#a0a0ac]"
            )}
          >
            {isFollowed ? (
              <>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                Saved
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                Save
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0 flex border-b border-[#2e2e38] px-4">
        {(["episodes", "related"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-3 text-sm font-medium capitalize border-b-2 transition-all",
              activeTab === tab
                ? "text-[#e8638c] border-[#e8638c]"
                : "text-[#5a5a6a] border-transparent"
            )}
          >
            {tab === "episodes" ? `Episodes (${drama.episodesCount})` : "More Like This"}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "episodes" ? (
          <div className="p-4 grid grid-cols-5 gap-2">
            {episodes.map((ep) => (
              <button
                key={ep.id}
                className={cn(
                  "relative aspect-square rounded-lg flex items-center justify-center text-sm font-semibold border transition-all",
                  ep.index === 1
                    ? "bg-[#e8638c] text-white border-[#e8638c] shadow-[0_0_10px_rgba(232,99,140,0.4)]"
                    : ep.isVip
                    ? "bg-[#1a1a1f] text-[#f39c12] border-[#2e2e38]"
                    : "bg-[#1a1a1f] text-[#a0a0ac] border-[#2e2e38]"
                )}
              >
                {ep.index}
                {ep.isVip && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white text-[8px] font-bold px-1 py-0.5 rounded">
                    VIP
                  </span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <RelatedDramas currentId={drama.id} />
        )}
      </div>
    </div>
  );
}