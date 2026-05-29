"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type CommunityTab = "for-you" | "following" | "topics";

/**
 * CPS 页面 — For You
 *
 * 图层从下到上：底Tab > Post悬浮按钮 > 顶导 > 筛选 > 全页切图
 *
 * 尺寸换算 (设计稿750px → 实际390px，比例≈0.52)：
 *   顶边距 65  → 34px
 *   左边距 16  → 16px (直接沿用绝对px，与其他页一致)
 *   选中文字 40px → 21px
 *   未选中文字 32px → 17px
 *   行高 40px → 21px
 *   选中条 24×6 → 12.5×3px
 *   右侧按钮 86×36 → 45×19px
 *   筛选 408×29 → 212×15px（宽度不限，高度15px）
 *   Post按钮 132×66 → 69×34px
 */

const SCALE = 390 / 750;

// 设计稿px → 实际px
const s = (dp: number) => Math.round(dp * SCALE);

function CommunityContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as CommunityTab) || "for-you";
  const [activeTab, setActiveTab] = useState<CommunityTab>(initialTab);
  const router = useRouter();

  // URL 参数变化时同步 tab（从话题详情页返回时触发）
  useEffect(() => {
    const tab = searchParams.get("tab") as CommunityTab;
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const tabs: { id: CommunityTab; label: string }[] = [
    { id: "for-you", label: "For You" },
    { id: "following", label: "Following" },
    { id: "topics", label: "Topics" },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#0d0d0f",
      }}
    >
      {/* ─────────────────────────────────────────────
          层1 (最底)：全页切图 — 铺满宽度，支持上下滑动
          图层顺序：zIndex 1（最底）
      ───────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflowY: "scroll",
          WebkitOverflowScrolling: "touch",
          /* 弹簧回弹效果（iOS Safari 支持） */
          overscrollBehaviorY: "auto",
          zIndex: 1,
        }}
      >
        {/* 全页切图 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
           src={
              activeTab === "for-you"
                ? "https://p0.meituan.net/ingee/5e6b15141ba7fbdd1abd0d7c991f10f93209374.png"
               : activeTab === "following"
               ? "https://p0.meituan.net/ingee/006c9e181f0657e1b68b21451195e2932635096.png"
                : "https://p0.meituan.net/ingee/c2dca42f9808f757b5ef8e8327ce61c12443221.png"
           }
           alt="CPS Page"
          style={{
            width: "100%",
            display: "block",
            objectFit: "cover",
          }}
           draggable={false}
         />
         {/* Topics 页热区：铺满切图，点击跳转话题详情页 */}
         {activeTab === "topics" && (
           <div
             onClick={() => router.push("/community/topic")}
             style={{
               position: "absolute",
               top: "22%",
               left: "16px",
               right: "16px",
               height: "63%",
               cursor: "pointer",
              zIndex: 2,
            }}
          />
        )}
      </div>

      {/* ─────────────────────────────────────────────
          层2：顶导
          左侧 Tab 区 + 右侧按钮切图
          距页面左边距 16px，顶边距 65dp→34px
          zIndex 10
      ───────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* 顶导内容行 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: `max(${s(65)}px, calc(env(safe-area-inset-top, 16px) + ${s(65) - 16}px))`,
            paddingLeft: "16px",
            paddingRight: "16px",
            pointerEvents: "auto",
          }}
        >
          {/* ── 左侧 Tab 区 ── */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: `${s(6)}px`,
                  }}
                >
                  {/* Tab 文字 */}
                  <span
                    style={{
                      fontFamily: "'Poppins', -apple-system, sans-serif",
                      fontWeight: isActive ? 600 : 400,
                      fontSize: isActive ? `${s(40)}px` : `${s(32)}px`,
                      lineHeight: `${s(40)}px`,
                      color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.6)",
                      transition: "all 200ms ease",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tab.label}
                  </span>
                  {/* 选中条切图 */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://p0.meituan.net/ingee/3c22949b4db8788d1b7b61ad35a3d1601259.png"
                    alt=""
                    style={{
                      width: `${s(24) * 2}px`,
                      height: `${s(6) * 2}px`,
                      objectFit: "contain",
                      display: "block",
                      opacity: isActive ? 1 : 0,
                      transition: "opacity 200ms ease",
                    }}
                    draggable={false}
                  />
                </button>
              );
            })}
          </div>

          {/* ── 右侧按钮切图 ── */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/22520c6b770c77dd795832773bb57fb430106.png"
            alt="Action"
            style={{
              width: `${Math.round(s(86) * 3 * 0.8 * 1.1)}px`,
              height: "auto",
              display: "block",
              cursor: "pointer",
              flexShrink: 0,
              marginRight: "-16px",
            }}
            draggable={false}
          />
        </div>
      </div>

      {/* ─────────────────────────────────────────────
          层3：筛选条 — 在顶导下方 16dp 处
          大小 408×29dp → 约 212×15px，支持左右滑动
          距左边距 16px
          zIndex 9（在顶导下方）
      ───────────────────────────────────────────── */}
      {activeTab === "for-you" && <FilterBar activeTab={activeTab} />}

      {/* ─────────────────────────────────────────────
          层4：Post 悬浮按钮 — 页面水平居中，距底 Tab 上方 8px
          大小 132×66dp → 约 69×34px
          底 Tab 高度约 62px，底部间距 24px，所以 bottom ≈ 24+62+8 = 94px
          zIndex 40（在底 Tab=50 下方，需高于其他内容）
      ───────────────────────────────────────────── */}
      <PostFab />
    </div>
  );
}

/** 筛选条组件 */
function FilterBar({ activeTab: _activeTab }: { activeTab: string }) {
  // 顶导高度估算：paddingTop(34) + tab文字行高(21) + 选中条(3) + gap(3) + paddingBottom(12) ≈ 73px
  // 筛选距顶导下方 16dp → 8px
  // 实际 top = 34 + 21 + 3 + 3 + 8 + 16 = ~85px，这里用动态计算更准确：
  // paddingTop = max(34, safe-area+18) ≈ 34px
  // top导内容高 ≈ s(40)+s(6)+s(6) = 21+3+3 = 27px
  // top = 34 + 27 + s(16) = 34 + 27 + 8 = ~69px
  // 但更稳妥：直接在 CSS 里算
  const topNavContentHeight = Math.round(40 * (390 / 750)) + Math.round(6 * (390 / 750)) + Math.round(6 * (390 / 750));
  const topNavPaddingTop = Math.max(Math.round(65 * (390 / 750)), 34);
  const filterTop = topNavPaddingTop + topNavContentHeight + Math.round(16 * (390 / 750)) + 32;

  return (
    <div
      style={{
        position: "absolute",
        top: `${filterTop}px`,
        left: "16px",
        right: 0,
        zIndex: 9,
        pointerEvents: "auto",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          overflowX: "scroll",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
        }}
      >
        {/* 筛选切图 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/ff09456c4cae8063cfec3f5702c9587434732.png"
          alt="Filter"
          style={{
            height: `${Math.round(29 * (390 / 750)) * 2}px`,
            width: "auto",
            maxWidth: "none",
            display: "block",
            objectFit: "contain",
            objectPosition: "left center",
          }}
          draggable={false}
        />
      </div>
    </div>
  );
}

/** Post 悬浮按钮 */
function PostFab() {
  // 底 Tab bar 参数（来自 TabBar.tsx）：
  //   bottom: 24px，高度: 62px，外层 padding: 1px
  //   所以 TabBar 上边距 = 24 + 62 + 1*2 = 88px from bottom
  //   Post按钮距 TabBar 上方 8px → bottom = 24 + 62 + 2 + 8 = 96px
  const tabBarBottom = 24; // px
  const tabBarOuterHeight = 62 + 2; // 62px内容 + 1px*2 padding
  const fabBottomOffset = tabBarBottom + tabBarOuterHeight + 8;

  const fabWidth = Math.round(132 * (390 / 750)) * 2;
  const fabHeight = Math.round(66 * (390 / 750)) * 2;

  return (
    <button
      style={{
        position: "fixed",
        bottom: `${fabBottomOffset}px`,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 40,
        width: `${fabWidth}px`,
        height: `${fabHeight}px`,
        padding: 0,
        border: "none",
        background: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://p0.meituan.net/ingee/9ba21fdbe61a8fae6e95ea806018943721155.png"
        alt="Post"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
        }}
        draggable={false}
      />
    </button>
  );
}

export default function CommunityPage() {
  return (
    <Suspense fallback={<div style={{ width: "100%", height: "100%", background: "#0d0d0f" }} />}>
      <CommunityContent />
    </Suspense>
  );
}
