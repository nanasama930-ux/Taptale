// ─── Drama & Episode ───────────────────────────────────────────────────────

export interface Drama {
  id: string;
  title: string;
  originalTitle?: string;
  cover: string;
  tags: string[];
  cpName: string;
  status: "ongoing" | "completed" | "coming_soon";
  episodesCount: number;
  rating: number;
  viewCount: number;
  likeCount: number;
  synopsis: string;
  year: number;
  country: string;
  cast: string[];
  genres: DramaGenre[];
  updatedAt: string;
  isVip?: boolean;
}

export type DramaGenre =
  | "romance"
  | "comedy"
  | "drama"
  | "fantasy"
  | "school"
  | "office"
  | "historical"
  | "thriller";

export interface Episode {
  id: string;
  dramaId: string;
  index: number;
  title: string;
  videoUrl: string;
  thumbnail: string;
  duration: number; // seconds
  isVip?: boolean;
}

// ─── Feed ──────────────────────────────────────────────────────────────────

export interface FeedItem {
  id: string;
  drama: Drama;
  episode: Episode;
  caption?: string;
  tags?: string[];
}

// ─── User ──────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  subscriptionTier: "free" | "basic" | "premium";
  subscriptionExpiry?: string;
  joinedAt: string;
}

// ─── Community ─────────────────────────────────────────────────────────────

export interface Post {
  id: string;
  author: User;
  content: string;
  images?: string[];
  videoClip?: {
    dramaId: string;
    episodeId: string;
    thumbnail: string;
  };
  topic?: Topic;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isLiked?: boolean;
  createdAt: string;
}

export interface Topic {
  id: string;
  name: string;
  cover?: string;
  postCount: number;
  participantCount: number;
  isHot?: boolean;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  likeCount: number;
  isLiked?: boolean;
  createdAt: string;
  replies?: Comment[];
}

// ─── History & Collections ─────────────────────────────────────────────────

export interface WatchHistory {
  id: string;
  drama: Drama;
  lastEpisodeIndex: number;
  progress: number; // 0-1
  watchedAt: string;
}

export interface Subscription {
  tier: "basic" | "premium";
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
}
