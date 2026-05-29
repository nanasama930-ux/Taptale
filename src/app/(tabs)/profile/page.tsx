"use client";

/**
 * Me 页面
 * 结构：
 *   1. 全页切图：宽度铺满屏幕，从最顶部开始，支持上下滑动 + 弹簧回弹
 *   2. 顶导：absolute 悬浮在全页切图顶部，距顶 24px，左右边距 16px
 *   3. 底 Tab：由 TabsLayout 的 <TabBar /> 提供，fixed 吸底不变
 */

export default function ProfilePage() {
  return (
    <div
      style={{
        position: "relative",
        height: "100%",
        overflow: "hidden",
        background: "#0d0d0f",
      }}
    >
      {/* ── 全页切图滚动区域（铺满，弹簧回弹）── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflowY: "scroll",
          WebkitOverflowScrolling: "touch",
          overscrollBehavior: "contain",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/d36b8b8f097326d043d79dbb6cc1eb1c2817234.png"
          alt="Profile Content"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
          draggable={false}
        />
      </div>

      {/* ── 顶导（悬浮叠在切图上方）── */}
      <div
        style={{
          position: "absolute",
          top: "24px",
          left: "16px",
          right: "16px",
          zIndex: 20,
          pointerEvents: "none",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/3e07b1455a40157e435be799003b606a39849.png"
          alt="Me Navigation"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
          draggable={false}
        />
      </div>
    </div>
  );
}
