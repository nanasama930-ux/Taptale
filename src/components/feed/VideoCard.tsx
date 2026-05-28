"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import type { FeedItem } from "@/types";
import { formatNumber } from "@/lib/utils";

interface VideoCardProps {
  item: FeedItem;
  isActive: boolean;
}

export function VideoCard({ item, isActive }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(item.drama.likeCount);
  const [showHeart, setShowHeart] = useState(false);

  // Auto play/pause based on visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isActive]);

  // Progress tracking
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress(video.currentTime / video.duration);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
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

  return (
    <div className="snap-item relative bg-black overflow-hidden" onDoubleClick={handleDoubleTap}>
      {/* Video */}
      <video
        ref={videoRef}
        src={item.episode.videoUrl}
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

      {/* Double-tap heart animation */}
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

      {/* Play/pause overlay */}
      {!isPlaying && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          onClick={togglePlay}
        >
          <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Top: drama title + mute */}
      <div className="absolute top-0 left-0 right-0 px-4 pt-4 flex items-start justify-between z-10">
        <Link href={`/drama/${item.drama.id}`} className="flex-1 mr-4">
          <span className="glass text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {item.drama.title} · Ep.{item.episode.index}
          </span>
        </Link>
        <button
          onClick={toggleMute}
          className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center"
        >
          {isMuted ? (
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>

      {/* Right sidebar: actions */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-10">
        {/* Like */}
        <button onClick={handleLike} className="flex flex-col items-center gap-1">
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-transform active:scale-90 ${
              isLiked ? "bg-[#e8638c]/20" : "bg-black/30"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill={isLiked ? "#e8638c" : "none"}
              stroke={isLiked ? "#e8638c" : "white"}
              strokeWidth={1.8}
              className="w-6 h-6"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium drop-shadow">
            {formatNumber(likeCount)}
          </span>
        </button>

        {/* Comment */}
        <Link href={`/drama/${item.drama.id}`} className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/30 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="w-6 h-6">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium drop-shadow">
            {formatNumber(Math.floor(item.drama.viewCount / 10))}
          </span>
        </Link>

        {/* Share */}
        <button className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-full bg-black/30 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="w-6 h-6">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium drop-shadow">Share</span>
        </button>

        {/* Drama thumbnail */}
        <Link href={`/drama/${item.drama.id}`}>
          <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-white/60 shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.drama.cover}
              alt={item.drama.title}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>
      </div>

      {/* Bottom: caption + tags */}
      <div className="absolute bottom-0 left-0 right-16 px-4 pb-6 z-10">
        <Link href={`/drama/${item.drama.id}`}>
          <p className="text-white font-semibold text-sm mb-1">@{item.drama.cpName}</p>
        </Link>
        {item.caption && (
          <p className="text-white/90 text-sm line-clamp-2 mb-2">{item.caption}</p>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag) => (
              <span key={tag} className="text-[#e8638c] text-xs font-medium">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom: progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-20">
        <div
          className="h-full bg-[#e8638c] transition-none"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}