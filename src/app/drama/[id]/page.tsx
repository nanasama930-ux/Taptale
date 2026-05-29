"use client";

import { use, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";

/**
 * 剧集详情页
 *
 * 图层顺序（从下到上）：
 *   1. 全页切图       — 宽度铺满，默认吸顶，支持上下滑动 + 弹簧回弹
 *   2. 背景蒙层       — 375×82，固定位置（吸底，覆盖切图下半部分标题区）
 *   3. 顶导切图       — 343×36，distance-to-top 24px，左右各 16px
 *   4. 底部按钮切图   — 280×100，水平居中，距底 24px
 */
export default function DramaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id } = use(params);
  const router = useRouter();

  // ── 弹簧回弹滚动容器 ────────────────────────────────────────────────────────
  // 原理：用一个可滚动 div 包裹超高内容，滚动到顶/底时 CSS scroll-behavior + overscroll-behavior
  // 实现弹簧感 (iOS Safari 自带 -webkit-overflow-scrolling: touch 弹性滚动)
  const scrollRef = useRef<HTMLDivElement>(null);

  // 拖拽开始位置（用于 PC 端模拟弹性回弹）
  const dragStartY = useRef<number | null>(null);
  const dragStartScrollTop = useRef<number>(0);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragStartY.current = e.clientY;
    dragStartScrollTop.current = scrollRef.current?.scrollTop ?? 0;
  }, []);

  const onPointerUp = useCallback(() => {
    dragStartY.current = null;
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* ══ 层1：全页切图 — 可上下滑动，弹簧回弹 ══ */}
      <div
        ref={scrollRef}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          position: "absolute",
          inset: 0,
          overflowY: "auto",
          overflowX: "hidden",
          // iOS 弹性滚动（弹簧效果）
          WebkitOverflowScrolling: "touch",
          // 允许顶/底弹性回弹（iOS 原生支持，Android Chrome 也支持）
          overscrollBehaviorY: "contain",
          scrollbarWidth: "none",
          zIndex: 1,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/b2ffff13ba76e8371bbff1be9df836a42943973.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            // 默认吸顶：图片从顶部开始展示
            objectFit: "fill",
            userSelect: "none",
            WebkitUserSelect: "none",
          }}
        />
      </div>

      {/* 层2：背景蒙层（暂时移除） */}

      {/* ══ 层3：顶导切图 343×36，距顶 24px，左右各 16px ══ */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://p0.meituan.net/ingee/31e1594f718ce397bd7f100dc5bcae1339309.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        onClick={() => router.back()}
        style={{
          position: "absolute",
          top: "max(24px, calc(env(safe-area-inset-top, 0px) + 24px))",
          left: "16px",
          // 宽度铺满左右各 16px 边距，高度等比自适应（不压扁）
          width: "calc(100% - 32px)",
          height: "auto",
          display: "block",
          cursor: "pointer",
          pointerEvents: "auto",
          zIndex: 3,
        }}
      />

      {/* ══ 层4（最顶）：底部按钮 280×100，水平居中，距底 24px ══ */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://p0.meituan.net/ingee/47b6365164da8c0386d4e195a9f1e87d74372.png"
        alt="Play"
        draggable={false}
        onClick={() => router.push(`/drama/${id}/episodes`)}
        style={{
          position: "absolute",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "280px",
          height: "100px",
          objectFit: "fill",
          display: "block",
          cursor: "pointer",
          pointerEvents: "auto",
          zIndex: 4,
        }}
      />
    </div>
  );
}
