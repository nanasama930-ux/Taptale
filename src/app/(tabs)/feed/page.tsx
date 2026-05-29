"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { VideoCard } from "@/components/feed/VideoCard";
import { TopNav } from "@/components/ui/TopNav";
import { mockFeedItems } from "@/lib/mockData";
import type { FeedItem } from "@/types";

export default function FeedPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [items, setItems] = useState<FeedItem[]>(mockFeedItems);

  // IntersectionObserver to detect which video is in view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveIndex(index);
          }
        });
      },
      {
        root: container,
        threshold: 0.6,
      }
    );

    const slides = container.querySelectorAll("[data-index]");
    slides.forEach((slide) => observer.observe(slide));

    return () => observer.disconnect();
  }, [items]);

  // Infinite load: append more items when near the end
  const loadMore = useCallback(() => {
    // Cycle through mock data for demo
    setItems((prev) => [
      ...prev,
      ...mockFeedItems.map((item) => ({
        ...item,
        id: `${item.id}-${Date.now()}-${Math.random()}`,
      })),
    ]);
  }, []);

  useEffect(() => {
    if (activeIndex >= items.length - 2) {
      loadMore();
    }
  }, [activeIndex, items.length, loadMore]);

  return (
    <div className="relative w-full h-full bg-black">
      {/* Scroll container */}
      <div
        ref={containerRef}
        className="snap-container w-full h-full"
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            data-index={index}
            className="snap-item"
          >
            <VideoCard item={item} isActive={activeIndex === index} />
          </div>
        ))}
      </div>

      {/* 顶部蒙层：750×377 设计稿换算 → 宽100% 高196px，位于视频上方、TopNav 下方 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://p0.meituan.net/ingee/6a3bd54a61e9782faf2db134fc90c324109099.png"
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "196px",
          objectFit: "fill",
          objectPosition: "top center",
          zIndex: 10,
          opacity: 0.8,
          pointerEvents: "none",
          display: "block",
          /* 四周边缘渐隐：右侧和底部各留 40px 的渐变消融区，顶部和左侧保持实边 */
          WebkitMaskImage:
            "linear-gradient(to right, black 70%, transparent 100%), " +
            "linear-gradient(to bottom, black 70%, transparent 100%)",
          WebkitMaskComposite: "destination-in",
          maskImage:
            "linear-gradient(to right, black 70%, transparent 100%), " +
            "linear-gradient(to bottom, black 70%, transparent 100%)",
          maskComposite: "intersect",
        }}
        draggable={false}
      />

      {/* TopNav overlay */}
      <TopNav overlay />
    </div>
  );
}