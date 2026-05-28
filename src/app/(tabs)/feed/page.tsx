"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { VideoCard } from "@/components/feed/VideoCard";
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

      {/* Top status bar area */}
      <div
        className="absolute top-0 left-0 right-0 z-30 pointer-events-none"
        style={{
          height: "env(safe-area-inset-top, 44px)",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
        }}
      />
    </div>
  );
}