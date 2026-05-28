"use client";

import { useState } from "react";
import { PostCard } from "@/components/community/PostCard";
import { mockPosts, mockTopics } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";

type CommunityTab = "for-you" | "following" | "topics";

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<CommunityTab>("for-you");
  const [showCompose, setShowCompose] = useState(false);
  const [composeText, setComposeText] = useState("");

  const tabs: { id: CommunityTab; label: string }[] = [
    { id: "for-you", label: "For You" },
    { id: "following", label: "Following" },
    { id: "topics", label: "Topics" },
  ];

  return (
    <div className="h-full flex flex-col bg-[#0d0d0f] relative">
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-4 pb-0 bg-[#0d0d0f]">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-white text-xl font-bold">
            CP <span className="gradient-text">Community</span>
          </h1>
          <button className="relative w-9 h-9 rounded-xl bg-[#1a1a1f] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="#a0a0ac" strokeWidth={2} className="w-5 h-5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#e8638c] rounded-full border-2 border-[#0d0d0f]" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#1a1a1f]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 py-3 text-sm font-medium border-b-2 transition-all",
                activeTab === tab.id
                  ? "text-[#e8638c] border-[#e8638c]"
                  : "text-[#5a5a6a] border-transparent"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "for-you" && (
          <>
            {/* Hot topics strip */}
            <div className="px-4 py-3 border-b border-[#1a1a1f]">
              <p className="text-white text-xs font-semibold mb-2">🔥 Trending</p>
              <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                {mockTopics.filter((t) => t.isHot).map((topic) => (
                  <button
                    key={topic.id}
                    className="flex-shrink-0 flex items-center gap-2 bg-[#1a1a1f] border border-[#2e2e38] rounded-full px-3 py-1.5"
                  >
                    {topic.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={topic.cover}
                        alt=""
                        className="w-4 h-4 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-xs">🏷️</span>
                    )}
                    <span className="text-white text-xs font-medium">{topic.name}</span>
                    <span className="text-[#5a5a6a] text-[10px]">{formatNumber(topic.postCount)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Posts */}
            {mockPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </>
        )}

        {activeTab === "following" && (
          <div className="flex flex-col items-center justify-center py-20 px-6 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#e8638c]/10 flex items-center justify-center mb-2">
              <svg viewBox="0 0 24 24" fill="#e8638c" className="w-8 h-8">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
              </svg>
            </div>
            <p className="text-white font-semibold text-base">Follow your faves</p>
            <p className="text-[#5a5a6a] text-sm text-center leading-relaxed">
              Follow other fans to see their posts, edits, and CP discussions here.
            </p>
            <button className="px-6 py-2.5 bg-[#e8638c] text-white rounded-full text-sm font-semibold">
              Discover Fans
            </button>
          </div>
        )}

        {activeTab === "topics" && (
          <div className="p-4 flex flex-col gap-3">
            {/* Search topics */}
            <div className="relative">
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
                type="text"
                placeholder="Search topics..."
                className="w-full bg-[#1a1a1f] text-white placeholder-[#5a5a6a] text-sm pl-9 pr-4 py-2.5 rounded-xl border border-[#2e2e38] focus:outline-none focus:border-[#e8638c]"
              />
            </div>

            <p className="text-white font-semibold text-sm">All Topics</p>

            {mockTopics.map((topic) => (
              <div
                key={topic.id}
                className="flex items-center gap-3 p-3 bg-[#1a1a1f] rounded-xl border border-[#2e2e38]"
              >
                {topic.cover ? (
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={topic.cover} alt="" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-[#e8638c]/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏷️</span>
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold">{topic.name}</p>
                  <p className="text-[#5a5a6a] text-xs">
                    {formatNumber(topic.postCount)} posts · {formatNumber(topic.participantCount)} fans
                  </p>
                </div>
                {topic.isHot && (
                  <span className="text-xs bg-[#e8638c]/10 text-[#e8638c] px-2 py-1 rounded-full font-medium">
                    🔥 Hot
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Compose FAB */}
      <button
        onClick={() => setShowCompose(true)}
        className="absolute bottom-4 right-4 w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-20"
        style={{
          background: "linear-gradient(135deg, #e8638c, #9b59b6)",
          boxShadow: "0 4px 20px rgba(232,99,140,0.5)",
        }}
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
        </svg>
      </button>

      {/* Compose modal */}
      {showCompose && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-30 flex items-end">
          <div className="w-full bg-[#1a1a1f] rounded-t-3xl p-4 pb-8">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setShowCompose(false)}
                className="text-[#5a5a6a] text-sm"
              >
                Cancel
              </button>
              <p className="text-white font-semibold">New Post</p>
              <button
                className={cn(
                  "text-sm font-semibold px-4 py-1.5 rounded-full transition-all",
                  composeText.length > 0
                    ? "bg-[#e8638c] text-white"
                    : "bg-[#2e2e38] text-[#5a5a6a]"
                )}
                disabled={composeText.length === 0}
              >
                Post
              </button>
            </div>

            <div className="flex gap-3 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=sakura&backgroundColor=b6e3f4"
                alt="You"
                className="w-9 h-9 rounded-full border border-[#2e2e38]"
              />
              <textarea
                value={composeText}
                onChange={(e) => setComposeText(e.target.value)}
                placeholder="Share your thoughts about this CP... 💕"
                className="flex-1 bg-transparent text-white text-sm placeholder-[#5a5a6a] resize-none outline-none min-h-[100px]"
                autoFocus
              />
            </div>

            {/* Compose actions */}
            <div className="flex gap-3 border-t border-[#2e2e38] pt-3">
              <button className="flex items-center gap-1.5 text-[#e8638c] text-xs font-medium">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                Photo
              </button>
              <button className="flex items-center gap-1.5 text-[#e8638c] text-xs font-medium">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
                Topic
              </button>
              <button className="flex items-center gap-1.5 text-[#e8638c] text-xs font-medium">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4M12 16h.01" />
                </svg>
                Spoiler tag
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}