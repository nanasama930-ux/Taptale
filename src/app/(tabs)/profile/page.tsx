"use client";

import { useState } from "react";
import { currentUser, mockWatchHistory, mockDramas } from "@/lib/mockData";
import { cn, formatNumber } from "@/lib/utils";
import Link from "next/link";

type ProfileTab = "history" | "favorites" | "posts";

const subscriptionPlans = [
  {
    id: "basic",
    name: "Basic",
    price: "$4.99",
    period: "/mo",
    color: "from-[#3498db] to-[#2980b9]",
    features: ["HD streaming", "10 VIP eps/month", "Ad-free"],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$9.99",
    period: "/mo",
    color: "from-[#e8638c] to-[#9b59b6]",
    features: ["4K streaming", "Unlimited VIP", "Ad-free", "Download offline", "Early access"],
    isPopular: true,
  },
];

const settingsItems = [
  { icon: "🔔", label: "Notifications", href: "#" },
  { icon: "🌐", label: "Language", value: "English", href: "#" },
  { icon: "📱", label: "Download Settings", href: "#" },
  { icon: "🔒", label: "Privacy & Security", href: "#" },
  { icon: "💬", label: "Help & Support", href: "#" },
  { icon: "📄", label: "Terms & Privacy Policy", href: "#" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("history");
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("premium");

  const user = currentUser;
  const isPremium = user.subscriptionTier === "premium";

  const tabs: { id: ProfileTab; label: string; emoji: string }[] = [
    { id: "history", label: "History", emoji: "🕐" },
    { id: "favorites", label: "Saved", emoji: "❤️" },
    { id: "posts", label: "Posts", emoji: "📝" },
  ];

  return (
    <div className="h-full flex flex-col bg-[#0d0d0f] overflow-y-auto">
      {/* Hero / Profile header */}
      <div className="relative">
        {/* Background gradient */}
        <div
          className="h-32"
          style={{
            background:
              "linear-gradient(135deg, rgba(232,99,140,0.3) 0%, rgba(155,89,182,0.3) 100%)",
          }}
        />

        {/* Settings button */}
        <Link
          href="#"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-5 h-5">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        </Link>

        {/* Avatar */}
        <div className="px-4 -mt-10 pb-4 flex items-end justify-between">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.avatar}
              alt={user.displayName}
              className="w-20 h-20 rounded-2xl border-4 border-[#0d0d0f] bg-[#1a1a1f]"
            />
            {isPremium && (
              <span className="absolute -bottom-1 -right-1 bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                PRO
              </span>
            )}
          </div>
          <button className="px-4 py-1.5 bg-[#1a1a1f] border border-[#2e2e38] text-white text-sm font-medium rounded-full">
            Edit Profile
          </button>
        </div>

        {/* User info */}
        <div className="px-4 pb-4">
          <h2 className="text-white text-xl font-bold">{user.displayName}</h2>
          <p className="text-[#5a5a6a] text-sm mb-2">@{user.username}</p>
          {user.bio && <p className="text-[#a0a0ac] text-sm mb-3">{user.bio}</p>}

          {/* Stats */}
          <div className="flex gap-6">
            <div>
              <p className="text-white font-bold text-base">{formatNumber(user.followersCount)}</p>
              <p className="text-[#5a5a6a] text-xs">Followers</p>
            </div>
            <div>
              <p className="text-white font-bold text-base">{formatNumber(user.followingCount)}</p>
              <p className="text-[#5a5a6a] text-xs">Following</p>
            </div>
            <div>
              <p className="text-white font-bold text-base">{mockWatchHistory.length}</p>
              <p className="text-[#5a5a6a] text-xs">Dramas</p>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription card */}
      <div className="px-4 mb-4">
        {isPremium ? (
          <div
            className="rounded-2xl p-4"
            style={{
              background: "linear-gradient(135deg, rgba(232,99,140,0.15) 0%, rgba(155,89,182,0.15) 100%)",
              border: "1px solid rgba(232,99,140,0.3)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-base flex items-center gap-2">
                  ✨ Premium Member
                </p>
                <p className="text-[#a0a0ac] text-xs mt-0.5">
                  Expires {user.subscriptionExpiry}
                </p>
              </div>
              <span className="text-[#e8638c] text-xs font-medium bg-[#e8638c]/10 px-3 py-1.5 rounded-full">
                Active
              </span>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowSubscribeModal(true)}
            className="w-full rounded-2xl p-4 text-left"
            style={{
              background: "linear-gradient(135deg, #e8638c 0%, #9b59b6 100%)",
            }}
          >
            <p className="text-white font-bold text-base mb-0.5">Unlock Premium ✨</p>
            <p className="text-white/80 text-xs">
              Watch all VIP episodes, 4K quality, download offline
            </p>
            <p className="text-white font-semibold text-sm mt-2">From $4.99/mo →</p>
          </button>
        )}
      </div>

      {/* Content tabs */}
      <div className="flex-shrink-0 flex border-b border-[#1a1a1f] px-4 bg-[#0d0d0f]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex-1 py-3 text-sm font-medium border-b-2 transition-all flex items-center justify-center gap-1.5",
              activeTab === tab.id
                ? "text-[#e8638c] border-[#e8638c]"
                : "text-[#5a5a6a] border-transparent"
            )}
          >
            <span>{tab.emoji}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1">
        {activeTab === "history" && (
          <div className="divide-y divide-[#1a1a1f]">
            {mockWatchHistory.map((item) => (
              <Link
                key={item.id}
                href={`/drama/${item.drama.id}`}
                className="flex gap-3 p-4 items-center"
              >
                <div className="relative w-16 h-[88px] rounded-lg overflow-hidden flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.drama.cover}
                    alt={item.drama.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Progress bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                    <div
                      className="h-full bg-[#e8638c]"
                      style={{ width: `${item.progress * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold line-clamp-1 mb-0.5">
                    {item.drama.title}
                  </p>
                  <p className="text-[#5a5a6a] text-xs mb-1">
                    {item.drama.cpName}
                  </p>
                  <p className="text-[#a0a0ac] text-xs">
                    Watched up to Ep.{item.lastEpisodeIndex}
                    {item.progress === 1 ? " · Completed ✓" : ` · ${Math.round(item.progress * 100)}%`}
                  </p>
                </div>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#e8638c] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="white" className="w-3.5 h-3.5 ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}

        {activeTab === "favorites" && (
          <div className="p-4 grid grid-cols-3 gap-3">
            {mockDramas.slice(0, 4).map((drama) => (
              <Link key={drama.id} href={`/drama/${drama.id}`} className="block">
                <div className="relative rounded-xl overflow-hidden aspect-[2/3] mb-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={drama.cover} alt={drama.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2 right-2">
                    <svg viewBox="0 0 24 24" fill="#e8638c" className="w-4 h-4">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
                <p className="text-white text-xs font-medium line-clamp-1">{drama.title}</p>
              </Link>
            ))}
          </div>
        )}

        {activeTab === "posts" && (
          <div className="flex flex-col items-center justify-center py-16 px-6 gap-3">
            <span className="text-5xl">✍️</span>
            <p className="text-white font-semibold text-base">No posts yet</p>
            <p className="text-[#5a5a6a] text-sm text-center">
              Share your love for BL dramas in the community!
            </p>
            <Link
              href="/community"
              className="px-6 py-2.5 bg-[#e8638c] text-white rounded-full text-sm font-semibold"
            >
              Start posting
            </Link>
          </div>
        )}
      </div>

      {/* Settings section */}
      <div className="px-4 py-4 border-t border-[#1a1a1f]">
        <p className="text-white font-semibold text-sm mb-3">Settings</p>
        <div className="bg-[#1a1a1f] rounded-2xl overflow-hidden border border-[#2e2e38]">
          {settingsItems.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3.5",
                i < settingsItems.length - 1 && "border-b border-[#2e2e38]"
              )}
            >
              <span className="text-base w-6 text-center">{item.icon}</span>
              <span className="flex-1 text-white text-sm">{item.label}</span>
              {item.value && (
                <span className="text-[#5a5a6a] text-xs mr-1">{item.value}</span>
              )}
              <svg viewBox="0 0 24 24" fill="none" stroke="#5a5a6a" strokeWidth={2} className="w-4 h-4">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <div className="px-4 pb-8">
        <button className="w-full py-3 rounded-2xl border border-[#2e2e38] text-[#5a5a6a] text-sm font-medium">
          Sign Out
        </button>
        <p className="text-center text-[#3a3a4a] text-xs mt-3">TaleTap v1.0.0</p>
      </div>

      {/* Subscribe modal */}
      {showSubscribeModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-[#1a1a1f] rounded-t-3xl p-6 pb-8">
            <div className="flex items-center justify-between mb-2">
              <p className="text-white font-bold text-lg">Upgrade to Premium ✨</p>
              <button
                onClick={() => setShowSubscribeModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-[#2e2e38] text-[#a0a0ac]"
              >
                ✕
              </button>
            </div>
            <p className="text-[#5a5a6a] text-sm mb-5">
              Unlock all VIP episodes and enjoy the best BL dramas
            </p>

            {subscriptionPlans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={cn(
                  "w-full p-4 rounded-2xl border mb-3 text-left transition-all",
                  selectedPlan === plan.id
                    ? "border-[#e8638c] bg-[#e8638c]/10"
                    : "border-[#2e2e38] bg-[#0d0d0f]"
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                        selectedPlan === plan.id ? "border-[#e8638c]" : "border-[#2e2e38]"
                      )}
                    >
                      {selectedPlan === plan.id && (
                        <div className="w-2 h-2 rounded-full bg-[#e8638c]" />
                      )}
                    </div>
                    <p className="text-white font-semibold">{plan.name}</p>
                    {plan.isPopular && (
                      <span className="text-[10px] bg-[#e8638c] text-white px-2 py-0.5 rounded-full font-bold">
                        POPULAR
                      </span>
                    )}
                  </div>
                  <p className="text-white font-bold">
                    {plan.price}
                    <span className="text-[#5a5a6a] text-xs font-normal">{plan.period}</span>
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap pl-6">
                  {plan.features.map((f) => (
                    <span key={f} className="text-[#a0a0ac] text-xs flex items-center gap-1">
                      <span className="text-[#2ecc71]">✓</span> {f}
                    </span>
                  ))}
                </div>
              </button>
            ))}

            <button
              className="w-full py-3.5 rounded-2xl text-white font-bold text-base"
              style={{
                background: "linear-gradient(135deg, #e8638c 0%, #9b59b6 100%)",
              }}
            >
              Subscribe Now
            </button>
            <p className="text-center text-[#5a5a6a] text-xs mt-3">
              Cancel anytime · Billed monthly
            </p>
          </div>
        </div>
      )}
    </div>
  );
}