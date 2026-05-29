"use client";

/**
 * 话题详情页
 * - 顶导切图铺满左右边距间区域（width:100%，高度auto等比）
 * - 底部 TabBar 在此页隐藏（通过 zIndex 覆盖层遮住）
 * - POST 按钮距页面底部 24px（fixed bottom:24px）
 */

import { useRouter } from "next/navigation";

const SCALE = 390 / 750;
const s = (dp: number) => Math.round(dp * SCALE);

export default function TopicDetailPage() {
  const router = useRouter();

  const postFabWidth = s(128) * 2;
  const postFabHeight = s(66) * 2;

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
      {/* ── 全页切图（最底层，可滚动） ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflowY: "scroll",
          WebkitOverflowScrolling: "touch",
          overscrollBehaviorY: "auto",
          zIndex: 1,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/3ed17e6d9588bd8244eb2b3cec82ece02702044.png"
          alt="Topic Detail"
          style={{
            width: "100%",
            display: "block",
          }}
          draggable={false}
        />
      </div>

      {/* ── 顶导（浮在切图上方，铺满左右边距间区域） ── */}
      <div
        style={{
          position: "absolute",
          top: `${s(24)}px`,
          left: "16px",
          right: "16px",
          zIndex: 10,
          pointerEvents: "auto",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/28b329e10e2fddd8b2843027664f33b039186.png"
          alt="Topic Nav"
          onClick={() => router.push("/community?tab=topics")}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            cursor: "pointer",
          }}
          draggable={false}
        />
      </div>

      {/* ── POST 悬浮按钮（距页面底部 24px） ── */}
      <button
        style={{
          position: "fixed",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 56,
          width: `${postFabWidth}px`,
          height: `${postFabHeight}px`,
          padding: 0,
          border: "none",
          background: "none",
          cursor: "pointer",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/aa2c36f4aca4f0dab2ff6b3fcc16146f21168.png"
          alt="Post"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
          draggable={false}
        />
      </button>
    </div>
  );
}
