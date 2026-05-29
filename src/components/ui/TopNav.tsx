"use client";

import { useRouter } from "next/navigation";

interface TopNavProps {
  overlay?: boolean;
}

export function TopNav({ overlay = false }: TopNavProps) {
  const router = useRouter();

  return (
    <div
      style={
        overlay
          ? {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 30,
              pointerEvents: "none",
            }
          : {
              position: "relative",
              flexShrink: 0,
            }
      }
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "max(16px, calc(env(safe-area-inset-top, 0px) + 16px))",
          paddingLeft: "13px",
          paddingRight: "28px",
          paddingBottom: "12px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://p0.meituan.net/ingee/f41bb28fbafc2ab879bd468f65caa48215518.png"
          alt="TaleTap"
          style={{ width: "139px", height: "37px", objectFit: "contain", objectPosition: "left center", display: "block" }}
          draggable={false}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "28px", pointerEvents: "auto" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/4b0fc219ead5920b78a7bd0f8b40c16a15645.png"
            alt="Search"
            onClick={() => router.push("/library")}
            style={{ width: "72px", height: "72px", objectFit: "contain", display: "block", cursor: "pointer", flexShrink: 0, marginRight: "-50px" }}
            draggable={false}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://p0.meituan.net/ingee/6b1dc1b8f0ed8cefffd644619e8f87e915621.png"
            alt="Messages"
            style={{ width: "72px", height: "72px", objectFit: "contain", display: "block", cursor: "pointer", flexShrink: 0, marginRight: "-32px" }}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
