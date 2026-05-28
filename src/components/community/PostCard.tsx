"use client";

import { useState } from "react";
import type { Post } from "@/types";
import { formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked ?? false);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  const handleLike = () => {
    setIsLiked((prev) => {
      setLikeCount((n) => (prev ? n - 1 : n + 1));
      return !prev;
    });
  };

  return (
    <div className="bg-[#0d0d0f] border-b border-[#1a1a1f] px-4 py-4">
      {/* Author row */}
      <div className="flex items-center gap-2.5 mb-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.author.avatar}
          alt={post.author.displayName}
          className="w-9 h-9 rounded-full border border-[#2e2e38]"
        />
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-white text-sm font-semibold">{post.author.displayName}</span>
            {post.author.subscriptionTier === "premium" && (
              <span className="bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                PRO
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#5a5a6a]">
            <span>@{post.author.username}</span>
            <span>·</span>
            <span>{timeAgo(post.createdAt)}</span>
            {post.topic && (
              <>
                <span>·</span>
                <span className="text-[#e8638c]">{post.topic.name}</span>
              </>
            )}
          </div>
        </div>
        <button className="w-7 h-7 flex items-center justify-center text-[#5a5a6a]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <p className="text-[#e0e0e8] text-sm leading-relaxed mb-3 whitespace-pre-line">
        {post.content}
      </p>

      {/* Images */}
      {post.images && post.images.length > 0 && (
        <div
          className={cn(
            "mb-3 gap-1.5",
            post.images.length === 1
              ? "block"
              : "grid grid-cols-2"
          )}
        >
          {post.images.map((img, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={img}
              alt=""
              className={cn(
                "rounded-xl object-cover w-full",
                post.images!.length === 1 ? "max-h-64" : "aspect-square"
              )}
            />
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-5 pt-1">
        {/* Like */}
        <button
          onClick={handleLike}
          className={cn(
            "flex items-center gap-1.5 text-xs font-medium transition-colors",
            isLiked ? "text-[#e8638c]" : "text-[#5a5a6a]"
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isLiked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.8}
            className="w-4 h-4"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          {formatNumber(likeCount)}
        </button>

        {/* Comment */}
        <button className="flex items-center gap-1.5 text-xs font-medium text-[#5a5a6a]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {formatNumber(post.commentCount)}
        </button>

        {/* Share */}
        <button className="flex items-center gap-1.5 text-xs font-medium text-[#5a5a6a]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
          {formatNumber(post.shareCount)}
        </button>

        <div className="flex-1" />

        {/* Bookmark */}
        <button className="text-[#5a5a6a]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}