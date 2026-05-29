"use client";

import { useRef, useEffect, useState, useCallback, useId } from "react";
import Link from "next/link";
import type { FeedItem } from "@/types";
import { formatNumber } from "@/lib/utils";

interface VideoCardProps {
  item: FeedItem;
  isActive: boolean;
  /** 沉浸页模式：隐藏集数胶囊，底部信息块与右侧交互区底对齐 */
  hideEpisodeCapsule?: boolean;
}

/** 判断 URL 是否为 HLS 流 */
function isHlsUrl(url: string) {
  return url.includes(".m3u8");
}

/** 使用 hls.js 挂载 HLS 流到 video 元素 */
async function attachHls(video: HTMLVideoElement, src: string) {
  // 如果浏览器原生支持 HLS（Safari），直接赋值即可
  if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.src = src;
    return;
  }
  // 否则用 hls.js（Chrome / Firefox / Android）
  const Hls = (await import("hls.js")).default;
  if (Hls.isSupported()) {
    const hls = new Hls({
      // 预加载策略：只预加载 20s 的数据，节省带宽
      maxBufferLength: 20,
      maxMaxBufferLength: 30,
      // 低延迟首帧
      startLevel: -1, // 自动选清晰度
      abrEwmaDefaultEstimate: 1_500_000, // 默认按 1.5Mbps 估算
    });
    hls.loadSource(src);
    hls.attachMedia(video);
    // 挂载完成后存到 video 元素上，便于销毁
    (video as HTMLVideoElement & { _hls?: typeof hls })._hls = hls;
  }
}

/** 销毁 hls 实例 */
function detachHls(video: HTMLVideoElement) {
  const v = video as HTMLVideoElement & { _hls?: { destroy: () => void } };
  if (v._hls) {
    v._hls.destroy();
    delete v._hls;
  }
}

export function VideoCard({ item, isActive, hideEpisodeCapsule = false }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(item.drama.likeCount);
  const [showHeart, setShowHeart] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteCount, setFavoriteCount] = useState(item.drama.likeCount);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showComments, setShowComments] = useState(false);
  const [commentsVisible, setCommentsVisible] = useState(false);
  const gradientId = useId();

  // 切图原始尺寸 1125×1338，浮层高度 = 100vw × (1338/1125)
  const SHEET_RATIO = 1338 / 1125;

  const src = item.episode.videoUrl;

  // 挂载视频源（支持 HLS 和普通 MP4）
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHlsUrl(src)) {
      attachHls(video, src);
    } else {
      video.src = src;
    }

    return () => {
      if (isHlsUrl(src)) detachHls(video);
    };
  }, [src]);

  // 根据是否激活自动播放 / 暂停
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      const play = video.play();
      if (play !== undefined) {
        play.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isActive]);

  // 进度 & 缓冲状态监听
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      if (video.duration) setProgress(video.currentTime / video.duration);
    };
    const onWaiting = () => setIsBuffering(true);
    const onCanPlay = () => setIsBuffering(false);
    const onPlaying = () => {
      setIsPlaying(true);
      setIsBuffering(false);
    };
    const onPause = () => setIsPlaying(false);

    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const handleDoubleTap = useCallback(() => {
    setIsLiked(true);
    setLikeCount((n) => n + 1);
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 900);
  }, []);

  const handleLike = useCallback(() => {
    setIsLiked((prev) => {
      setLikeCount((n) => (prev ? n - 1 : n + 1));
      return !prev;
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2000);
  }, []);

  const handleFavorite = useCallback(() => {
    setIsFavorited((prev) => {
      const next = !prev;
      setFavoriteCount((n) => (prev ? n - 1 : n + 1));
      showToast(next ? "Added to favorites" : "Removed from favorites");
      return next;
    });
  }, [showToast]);

  /** 根据触摸/鼠标 clientX 计算进度并 seek */
  const seekToClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    const video = videoRef.current;
    if (!track || !video || !video.duration) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    video.currentTime = ratio * video.duration;
    setProgress(ratio);
  }, []);

  const handleTrackPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.stopPropagation(); // 防止事件穿透到 video onClick
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      seekToClientX(e.clientX);
    },
    [seekToClientX]
  );

  const handleTrackPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      seekToClientX(e.clientX);
    },
    [isDragging, seekToClientX]
  );

  const handleTrackPointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const openComments = useCallback(() => {
    setShowComments(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setCommentsVisible(true));
    });
  }, []);

  const closeComments = useCallback(() => {
    setCommentsVisible(false);
    setTimeout(() => setShowComments(false), 350);
  }, []);

  // 等比缩放比例：目标高度 = 100vh - 浮层高度，scale = 目标高度 / 100vh
  // 浮层高度 = 100vw × SHEET_RATIO，即 scale = 1 - (100vw × SHEET_RATIO) / 100vh
  // 用 CSS calc 表达：scale = calc(1 - 100vw * SHEET_RATIO / 100vh)
  // 但 transform: scale() 不支持 calc，需在 JS 里用 window.innerWidth / window.innerHeight 计算
  // 这里用内联 CSS 变量 + 响应式方案：打开时实时读取视口尺寸
  const scaleStyle: React.CSSProperties = commentsVisible
    ? {
        transform: `scale(${(typeof window !== "undefined" ? (window.innerHeight - window.innerWidth * SHEET_RATIO) / window.innerHeight : 1 - SHEET_RATIO * (390 / 844))})`,
        transformOrigin: "top center",
        transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
      }
    : {
        transform: "scale(1)",
        transformOrigin: "top center",
        transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
      };

  return (
    <div
      className="snap-item relative bg-black overflow-hidden"
    >
      {/* 视频及所有叠层内容包裹层 — 整体等比缩放，从顶部收缩 */}
      <div
        style={{ position: "absolute", inset: 0, ...scaleStyle }}
        onDoubleClick={handleDoubleTap}
      >
      {/* Video element — src 由 useEffect 动态注入 */}
      <video
        ref={videoRef}
        poster={item.episode.thumbnail}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        onClick={togglePlay}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 pointer-events-none" />

      {/* Toast 提示 */}
      {toastMsg && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 50,
            background: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            color: "#FFFFFF",
            fontFamily: "var(--font-poppins), Poppins, sans-serif",
            fontSize: "13px",
            fontWeight: 400,
            lineHeight: "20px",
            padding: "8px 16px",
            borderRadius: "999px",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {toastMsg}
        </div>
      )}

      {/* 底部蒙层：高度 231px，从透明渐变到 rgba(0,0,0,0.4)，位于视频上方、内容下方 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "231px",
          background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 100%)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Double-tap heart */}
      {showHeart && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <svg
            viewBox="0 0 24 24"
            fill="#e8638c"
            className="w-24 h-24 opacity-90 animate-[ping_0.4s_ease-out_forwards]"
            style={{ filter: "drop-shadow(0 0 20px rgba(232,99,140,0.8))" }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      )}

      {/* 缓冲转圈 */}
      {isBuffering && isActive && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-10 h-10 border-3 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      )}

      {/* 暂停遮罩 */}
      {!isPlaying && !isBuffering && (
        <div
          className="absolute inset-0 flex items-center justify-center z-10"
          onClick={togglePlay}
        >
          <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}


      {/* Right sidebar: 交互按钮 */}
      <div
        style={{
          position: "absolute",
          right: "16px",
          bottom: "131px",
          width: "32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          rowGap: "16px",
          zIndex: 10,
        }}
      >
        {/* 收藏 Favorite */}
        <button
          onClick={handleFavorite}
          style={{ flexShrink: 0, width: "32px", height: "52px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "none", border: "none", padding: 0, cursor: "pointer" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              isFavorited
                ? "https://p0.meituan.net/ingee/0c7fbb6bcaad4bf7732abdd228a011423468.png"
                : "https://p0.meituan.net/ingee/d9f28574d979dacf2a0f09cf018965b82604.png"
            }
            alt="Favorite"
            draggable={false}
            style={{ width: "30px", height: "30px", objectFit: "contain", flexShrink: 0 }}
          />
          <span
            style={{
              flexShrink: 0,
              color: "#FFFFFF",
              fontFamily: "var(--font-poppins), Poppins, sans-serif",
              fontSize: "12px",
              lineHeight: "20px",
              fontWeight: 400,
              letterSpacing: "0.004em",
              textAlign: "center",
              whiteSpace: "nowrap",
              width: "32px",
            }}
          >
            {formatNumber(favoriteCount)}
          </span>
        </button>

        {/* 评论 Comment */}
        <button
          onClick={openComments}
          style={{ flexShrink: 0, width: "32px", height: "52px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "none", border: "none", padding: 0, cursor: "pointer" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/ab1705a46be88c03b09f800408016b211264.png"
            alt="Comment"
            draggable={false}
            style={{ width: "30px", height: "30px", objectFit: "contain", flexShrink: 0 }}
          />
          <span
            style={{
              flexShrink: 0,
              color: "#FFFFFF",
              fontFamily: "var(--font-poppins), Poppins, sans-serif",
              fontSize: "12px",
              lineHeight: "20px",
              fontWeight: 400,
              letterSpacing: "0.004em",
              textAlign: "center",
              whiteSpace: "nowrap",
              width: "32px",
            }}
          >
            {formatNumber(Math.floor(item.drama.viewCount / 10))}
          </span>
        </button>

        {/* 下载 Download */}
        <button
          style={{ flexShrink: 0, width: "32px", height: "52px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "none", border: "none", padding: 0, cursor: "pointer" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/91701e9daee1f6d97cfb9c666206371d1371.png"
            alt="Download"
            draggable={false}
            style={{ width: "30px", height: "30px", objectFit: "contain", flexShrink: 0 }}
          />
          <span
            style={{
              flexShrink: 0,
              color: "#FFFFFF",
              fontFamily: "var(--font-poppins), Poppins, sans-serif",
              fontSize: "12px",
              lineHeight: "20px",
              fontWeight: 400,
              letterSpacing: "0.004em",
              textAlign: "center",
              whiteSpace: "nowrap",
              width: "32px",
            }}
          >
            Save
          </span>
        </button>

        {/* 分享 Share */}
        <button
          style={{ flexShrink: 0, width: "32px", height: "52px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "none", border: "none", padding: 0, cursor: "pointer" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/61a1037c67baf93e49468d62249a654a1089.png"
            alt="Share"
            draggable={false}
            style={{ width: "30px", height: "30px", objectFit: "contain", flexShrink: 0 }}
          />
          <span
            style={{
              flexShrink: 0,
              color: "#FFFFFF",
              fontFamily: "var(--font-poppins), Poppins, sans-serif",
              fontSize: "12px",
              lineHeight: "20px",
              fontWeight: 400,
              letterSpacing: "0.004em",
              textAlign: "center",
              whiteSpace: "nowrap",
              width: "32px",
            }}
          >
            Share
          </span>
        </button>

      </div>

      {/* Bottom: 剧集信息 */}
      <div
        style={{
          position: "absolute",
          bottom: hideEpisodeCapsule ? "131px" : "131px",
          left: "16px",
          right: "80px", // 右侧留给交互按钮
          zIndex: 15,
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {/* 第一块：剧名区域（标题行与副标题间距 2px） */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>

          {/* 行1：New 标签 + 剧名 + 箭头 */}
          <Link href={`/drama/${item.drama.id}`} style={{ textDecoration: "none" }}>
             <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "2px" }}>
              {/* New 标签切图 */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://p0.meituan.net/ingee/1cfedb4c6b92f7c025209c6b02fa18773895.png"
                alt="New"
                style={{ flexShrink: 0, width: "32px", height: "16px", objectFit: "contain", marginRight: "4px" }}
                draggable={false}
              />

               {/* 剧名 */}
               <span
                 style={{
                   color: "#FFFFFF",
                   fontFamily: "var(--font-poppins), Poppins, sans-serif",
                   fontSize: "16px",
                   lineHeight: "20px",
                   fontWeight: 700,
                   whiteSpace: "nowrap",
                   overflow: "hidden",
                   textOverflow: "ellipsis",
                   maxWidth: "calc(100% - 80px)",
                 }}
               >
                 {item.drama.title.toUpperCase()}
               </span>

               {/* 箭头切图 */}
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img
                 src="https://p0.meituan.net/ingee/7bdb73c651fe04e82a780a74c0690c2c362.png"
                 alt=""
                 draggable={false}
                 style={{ width: "16px", height: "16px", flexShrink: 0, objectFit: "contain" }}
               />
            </div>
          </Link>

          {/* 行2：Tags（· 分隔） */}
          {item.drama.tags && item.drama.tags.length > 0 && (
             <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
              {item.drama.tags.slice(0, 3).map((tag, idx) => (
                 <div key={tag} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.7)",
                      fontFamily: "var(--font-poppins), Poppins, sans-serif",
                      fontSize: "12px",
                      lineHeight: "20px",
                      fontWeight: 400,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tag}
                  </span>
                  {idx < Math.min(item.drama.tags.length, 3) - 1 && (
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px" }}>·</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 第二块：集数胶囊（沉浸页模式下隐藏） */}
        {!hideEpisodeCapsule && <Link href={`/drama/${item.drama.id}/episodes`} style={{ textDecoration: "none" }}>
          <div
            style={{
               display: "inline-flex",
              flexDirection: "row",
              alignItems: "center",
               gap: "6px",
               height: "28px",
               borderRadius: "999px",
               padding: "0 12px",
               background: "rgba(255,255,255,0.16)",
               backdropFilter: "blur(10px)",
               WebkitBackdropFilter: "blur(10px)",
               border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
             {/* EP.x */}
             <span
               style={{
                 color: "#FFFFFF",
                 fontFamily: "var(--font-poppins), Poppins, sans-serif",
                 fontSize: "12px",
                 lineHeight: "20px",
                 fontWeight: 400,
                 whiteSpace: "nowrap",
               }}
             >
               EP.{item.episode.index}
             </span>

            {/* 分隔线 */}
            <div
              style={{
                width: "1px",
                height: "14px",
                background: "rgba(255,255,255,0.4)",
                flexShrink: 0,
              }}
            />

             {/* x in total */}
             <span
               style={{
                 color: "#FFFFFF",
                 fontFamily: "var(--font-poppins), Poppins, sans-serif",
                 fontSize: "12px",
                 lineHeight: "20px",
                 fontWeight: 400,
                 whiteSpace: "nowrap",
               }}
             >
               {item.drama.episodesCount} in total
             </span>

             {/* 右箭头切图 */}
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img
               src="https://p0.meituan.net/ingee/18d69c495652dad3fccb35333ce310b6438.png"
               alt=""
               draggable={false}
               style={{ width: "12px", height: "12px", flexShrink: 0, objectFit: "contain" }}
             />
          </div>
        </Link>}
      </div>

      </div>{/* end scaleWrapper */}

      {/* ── 底部进度条 —— 在缩放层外，固定在容器底部 ──
          位置：距页面底部 111px（TabBar顶部87px + 间距24px）
          左右边距各 32px；整轨高 12px 白色10%；已播放部分白色10%→50%渐变
          进度按钮 40x40 切图，垂直居中于轨道，水平跟随进度右端
      */}
      <div
        style={{
          position: "absolute",
          bottom: "90px",
          left: "20px",
          right: "20px",
          height: "40px", // 扩大触摸热区，轨道/按钮垂直居中
          zIndex: 30,
          display: "flex",
          alignItems: "center",
          touchAction: "none",
          cursor: "grab",
        }}
        ref={trackRef}
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handleTrackPointerMove}
        onPointerUp={handleTrackPointerUp}
        onPointerCancel={handleTrackPointerUp}
      >
        {/* SVG 渐变定义 */}
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.50)" />
            </linearGradient>
          </defs>
        </svg>

        {/* 整轨（白色 10%） */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            height: "6px",
            borderRadius: "3px",
            background: "rgba(255,255,255,0.10)",
          }}
        />

        {/* 已播放部分（左→右渐变 10%→50%） */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            height: "6px",
            borderRadius: "3px",
            width: `${progress * 100}%`,
            background: `url(#${gradientId})`,
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.10), rgba(255,255,255,0.50))`,
          }}
        />

        {/* 进度按钮：垂直居中于轨道，水平位置跟随进度右端 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/222efa587ed7123f2b9481a5b7ffac146736.png"
          alt=""
          draggable={false}
          style={{
            position: "absolute",
              width: "20px",
              height: "20px",
              top: "50%",
              // left: progress * 100% 减去按钮半宽 10px，需用 calc
              left: `calc(${progress * 100}% - 10px)`,
            transform: "translateY(-50%)",
            pointerEvents: "none",
            userSelect: "none",
          }}
        />
      </div>

      {/* 评论浮层 — fixed 定位，从页面底部滑入，覆盖底导及视频下方黑色区域 */}
      {showComments && (
        <div
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: commentsVisible ? 0 : `calc(-100vw * ${SHEET_RATIO})`,
            width: "100%",
            height: `calc(100vw * ${SHEET_RATIO})`,
            transition: "bottom 0.35s cubic-bezier(0.4,0,0.2,1)",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/7b0fcb2088d5c01967cbcab8c09d8cb9247904.png"
            alt="comments"
            draggable={false}
            style={{ width: "100%", height: "100%", objectFit: "fill", display: "block" }}
          />
          {/* 关闭按钮：覆盖在切图右上角 × 位置 */}
          <button
            onClick={closeComments}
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
            aria-label="Close comments"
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