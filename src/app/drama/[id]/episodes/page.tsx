"use client";

import { use, useRef, useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { VideoCard } from "@/components/feed/VideoCard";
import { generateDramaFeedItems } from "@/lib/mockData";
import type { FeedItem } from "@/types";

export default function DramaEpisodesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const allItems = generateDramaFeedItems(id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [items, setItems] = useState<FeedItem[]>(allItems.slice(0, 10));
  const containerRef = useRef<HTMLDivElement>(null);

  // 选集浮层状态（同评论浮层交互）
  const [showEpisodeSheet, setShowEpisodeSheet] = useState(false);
  const [episodeSheetVisible, setEpisodeSheetVisible] = useState(false);
  // 切图原始尺寸 1125×1043
  const SHEET_RATIO = 1043 / 1125;

  const openEpisodeSheet = useCallback(() => {
    setShowEpisodeSheet(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setEpisodeSheetVisible(true));
    });
  }, []);

  const closeEpisodeSheet = useCallback(() => {
    setEpisodeSheetVisible(false);
    setTimeout(() => setShowEpisodeSheet(false), 350);
  }, []);

  // IntersectionObserver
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
      { root: container, threshold: 0.6 }
    );

    const slides = container.querySelectorAll("[data-index]");
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [items]);

  // 懒加载更多集数
  const loadMore = useCallback(() => {
    setItems((prev) => {
      const nextStart = prev.length;
      const nextBatch = allItems.slice(nextStart, nextStart + 10);
      if (nextBatch.length === 0) return prev;
      return [...prev, ...nextBatch];
    });
  }, [allItems]);

  useEffect(() => {
    if (activeIndex >= items.length - 2) {
      loadMore();
    }
  }, [activeIndex, items.length, loadMore]);

  // 顶部安全区高度（与 TopNav paddingTop 保持一致）
  const NAV_TOP = "max(34px, calc(env(safe-area-inset-top, 16px) + 18px))";

  return (
    <div className="relative w-full h-full bg-black">
      {/* Scroll container */}
      <div ref={containerRef} className="snap-container w-full h-full">
        {items.map((item, index) => (
          <div key={item.id} data-index={index} className="snap-item">
            <VideoCard item={item} isActive={activeIndex === index} hideEpisodeCapsule />
          </div>
        ))}
      </div>

      {/* 顶部蒙层 */}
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

      {/* ── 顶部导航栏：返回切图 + 右侧两个按钮 ── */}
      <div
        style={{
          position: "absolute",
          top: NAV_TOP,
          left: 0,
          right: 0,
          zIndex: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingLeft: "16px",
          paddingRight: "28px",
          height: "72px",
          pointerEvents: "none",
        }}
      >
        {/* 返回按钮切图 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/84459c570af6c8c639c72679c2d722b916379.png"
          alt="Back"
          onClick={() => router.back()}
          draggable={false}
          style={{
            width: "160px",
            height: "72px",
            objectFit: "contain",
            objectPosition: "left center",
            display: "block",
            cursor: "pointer",
            pointerEvents: "auto",
            flexShrink: 0,
            marginLeft: "-20px",
          }}
        />

        {/* 右侧两个按钮（复用 TopNav 的搜索+消息切图） */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            pointerEvents: "auto",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/4b0fc219ead5920b78a7bd0f8b40c16a15645.png"
            alt="Search"
            draggable={false}
            style={{
              width: "72px",
              height: "72px",
              objectFit: "contain",
              display: "block",
              cursor: "pointer",
              flexShrink: 0,
              marginRight: "-50px",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/6b1dc1b8f0ed8cefffd644619e8f87e915621.png"
            alt="Messages"
            draggable={false}
            style={{
              width: "72px",
              height: "72px",
              objectFit: "contain",
              display: "block",
              cursor: "pointer",
              flexShrink: 0,
              marginRight: "-32px",
            }}
          />
        </div>
      </div>

      {/* ── 底部按钮组：选集 + 全屏，水平居中，距底 24px ── */}
      <div
        style={{
          position: "absolute",
          bottom: "24px",
          left: 0,
          right: 0,
          zIndex: 40,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          pointerEvents: "none",
        }}
      >
        {/* 选集按钮 280x40 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/bb4553889d3602cd71809979d70e98247693.png"
          alt="选集"
          draggable={false}
          onClick={openEpisodeSheet}
          style={{
            width: "280px",
            height: "40px",
            objectFit: "contain",
            display: "block",
            cursor: "pointer",
            pointerEvents: "auto",
            flexShrink: 0,
          }}
        />
        {/* 全屏按钮 40x40 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/e5fea02a928c3941e10a3200618ff20517273.png"
          alt="全屏"
          draggable={false}
          style={{
            width: "80px",
            height: "80px",
            objectFit: "contain",
            display: "block",
            cursor: "pointer",
            pointerEvents: "auto",
            flexShrink: 0,
            marginLeft: "-20px",
          }}
        />
      </div>
      {/* 选集浮层 — fixed 定位，从页面底部滑入，覆盖底导及视频下方黑色区域 */}
      {showEpisodeSheet && (
        <div
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: episodeSheetVisible ? 0 : `calc(-100vw * ${SHEET_RATIO})`,
            width: "100%",
            height: `calc(100vw * ${SHEET_RATIO})`,
            transition: "bottom 0.35s cubic-bezier(0.4,0,0.2,1)",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/a2b482a6c4ec7a5a13b01dfb0357d3c7304606.png"
            alt="选集"
            draggable={false}
            style={{ width: "100%", height: "100%", objectFit: "fill", display: "block" }}
          />
          {/* 关闭按钮：透明热区覆盖在切图右上角 × 位置 */}
          <button
            onClick={closeEpisodeSheet}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              width: "32px",
              height: "32px",
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 41,
              padding: 0,
              opacity: 0,
            }}
            aria-label="Close episode sheet"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth={2.5} style={{ width: "20px", height: "20px" }}>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
