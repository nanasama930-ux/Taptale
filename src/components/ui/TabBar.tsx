"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * 底部悬浮胶囊 TabBar
 *
 * 设计稿（750px）→ 实际（390px）换算：
 *   容器：520×120 → 270×62px，圆角 60 → 31px
 *   选中背景：124×100 → 64×52px，圆角 999
 *   选中背景距胶囊左边距：12px（设计稿原值）
 *   Icon：48×48 → 25×25px
 *   文字：20px → 10px（Poppins Regular）
 *   Icon 与文字间距：4 → 2px（垂直方向）
 *   底部边距：48 → 25px
 */

const tabs = [
  {
    href: "/feed",
    label: "Home",
    icon: "https://p0.meituan.net/ingee/bddd6f31c3901ce33aaf7ccb27af01eb1212.png",
  },
  {
    href: "/library",
    label: "Drama",
    icon: "https://p0.meituan.net/ingee/e84bbbe8e6d8555f5b671b88d58b35c1995.png",
  },
  {
    href: "/community",
    label: "CPS",
    icon: "https://p0.meituan.net/ingee/1adb7ffde198311a22f3235b43b31eed911.png",
  },
  {
    href: "/profile",
    label: "Me",
    icon: "https://p0.meituan.net/ingee/365ac1734825fed2a5945eda9f72765a1002.png",
  },
];

export function TabBar() {
  const pathname = usePathname();

  // 话题详情页隐藏底 TabBar
  if (pathname.startsWith("/community/topic")) return null;

  return (
    /*
     * 悬浮容器：fixed 定位，距底 25px，水平居中
     * 渐变描边：外层 div padding:1px + 暖金色渐变背景
     */
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 50,
        width: "256px",
        padding: "1px",
        borderRadius: "31px",
        background:
          "linear-gradient(135deg, rgba(255,200,80,0.6) 0%, rgba(255,140,20,0.15) 40%, rgba(80,60,40,0.3) 100%)",
      }}
    >
      {/* 内层深色背景容器 */}
      <div
        style={{
          width: "100%",
          height: "62px",
          borderRadius: "30px",
          background: "rgba(255, 255, 255, 0.04)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          display: "flex",
          alignItems: "center",
          /*
           * 布局策略：
           * - 第一个 Tab（选中态）左边距 12px，宽 64px
           * - 剩余 3 个 Tab 均分剩余空间
           * 使用 paddingLeft:12px + 第一项固定宽，其余 flex:1 实现
           * 但因为选中项可能是任意一个，用 gap + 固定宽度更稳定：
           * 整体 paddingLeft:12px paddingRight:12px，Tab 间距均分
           */
          /* 左右 padding 与选中背景上下间距保持一致：(62-52)/2 = 5px */
          paddingLeft: "5px",
          paddingRight: "5px",
          gap: "0px",
        }}
      >
        {tabs.map((tab) => {
          const isActive = pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              style={{
                /*
                 * 选中项：固定宽 64px，撑起橙色背景
                 * 未选中项：flex:1 均分剩余空间，仅显示 icon
                 * transition 让背景色、透明度平滑过渡（150ms）
                 */
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                gap: "2px",
                transition: "background 150ms ease, opacity 150ms ease, width 150ms ease",
                ...(isActive
                  ? {
                      flexShrink: 0,
                      width: "64px",
                      height: "52px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(145deg, #FF9A00 0%, #FF5500 100%)",
                      opacity: 1,
                    }
                  : {
                      flexShrink: 1,
                      flex: 1,
                      height: "52px",
                      borderRadius: "999px",
                      background: "transparent",
                      opacity: 0.45,
                    }),
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tab.icon}
                alt={tab.label}
                style={{
                  width: "25px",
                  height: "25px",
                  objectFit: "contain",
                  display: "block",
                  flexShrink: 0,
                  /* icon 本身无额外过渡，父级 opacity 统一控制 */
                }}
                draggable={false}
              />
              {/* 文字：选中时显示，未选中时隐藏（opacity + 不占空间用 max-height） */}
              <span
                style={{
                  fontFamily: "'Poppins', -apple-system, sans-serif",
                  fontSize: "10px",
                  fontWeight: 400,
                  lineHeight: "10px",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  /* 用 opacity + max-height 实现平滑出现/消失 */
                  opacity: isActive ? 1 : 0,
                  maxHeight: isActive ? "12px" : "0px",
                  overflow: "hidden",
                  transition: "opacity 150ms ease, max-height 150ms ease",
                }}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}