"use client";

import Link from "next/link";
import type { Drama } from "@/types";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DramaCardProps {
  drama: Drama;
  variant?: "grid" | "list" | "banner";
}

export function DramaCard({ drama, variant = "grid" }: DramaCardProps) {
  if (variant === "list") {
    return (
      <Link href={`/drama/${drama.id}`} className="flex gap-3 p-2">
        <div className="relative w-20 h-[108px] rounded-lg overflow-hidden flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={drama.cover}
            alt={drama.title}
            className="w-full h-full object-cover"
          />
          {drama.isVip && (
            <span className="absolute top-1 left-1 bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
              VIP
            </span>
          )}
          {drama.status === "ongoing" && (
            <span className="absolute bottom-1 right-1 bg-[#e8638c] text-white text-[9px] font-medium px-1 py-0.5 rounded">
              HOT
            </span>
          )}
        </div>
        <div className="flex-1 py-1">
          <h3 className="text-white font-semibold text-sm line-clamp-1 mb-0.5">
            {drama.title}
          </h3>
          <p className="text-[#a0a0ac] text-xs mb-2 line-clamp-2">{drama.synopsis}</p>
          <div className="flex items-center gap-3 text-[11px] text-[#5a5a6a]">
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" fill="#f39c12" className="w-3 h-3">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              {drama.rating}
            </span>
            <span>{formatNumber(drama.viewCount)} views</span>
            <span>
              {drama.status === "completed"
                ? `${drama.episodesCount} eps`
                : `Ep ${Math.floor(drama.episodesCount / 2)} / ${drama.episodesCount}`}
            </span>
          </div>
          <div className="flex gap-1 mt-2 flex-wrap">
            {drama.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] text-[#e8638c] bg-[#e8638c]/10 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "banner") {
    return (
      <Link href={`/drama/${drama.id}`} className="block relative rounded-2xl overflow-hidden aspect-[16/9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={drama.cover}
          alt={drama.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex gap-1 mb-2">
            {drama.genres.slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-[10px] text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full capitalize"
              >
                {g}
              </span>
            ))}
          </div>
          <h3 className="text-white font-bold text-lg leading-tight mb-1">
            {drama.title}
          </h3>
          <p className="text-white/80 text-xs line-clamp-2">{drama.synopsis}</p>
        </div>
        {drama.isVip && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white text-xs font-bold px-2 py-1 rounded-lg">
            VIP
          </div>
        )}
      </Link>
    );
  }

  // Grid variant (default)
  return (
    <Link href={`/drama/${drama.id}`} className="block">
      <div className="relative rounded-xl overflow-hidden aspect-[2/3] mb-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={drama.cover}
          alt={drama.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {drama.isVip && (
          <span className="absolute top-2 left-2 bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
            VIP
          </span>
        )}
        {drama.status === "ongoing" && (
          <div className="absolute top-2 right-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8638c] animate-pulse" />
            <span className="text-white text-[10px] font-medium">Updating</span>
          </div>
        )}
        <div className="absolute bottom-2 right-2 flex items-center gap-1">
          <svg viewBox="0 0 24 24" fill="#f39c12" className="w-3 h-3">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
          <span className="text-white text-xs font-medium">{drama.rating}</span>
        </div>
      </div>
      <p className={cn("text-white text-xs font-medium line-clamp-1")}>{drama.title}</p>
      <p className="text-[#5a5a6a] text-[10px] mt-0.5">
        {drama.cpName} · {drama.episodesCount} eps
      </p>
    </Link>
  );
}