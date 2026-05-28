import type { Drama, FeedItem, Post, Topic, User, WatchHistory } from "@/types";

// ─── Mock Users ────────────────────────────────────────────────────────────

export const mockUsers: User[] = [
  {
    id: "u1",
    username: "sakura_bl",
    displayName: "Sakura 🌸",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sakura&backgroundColor=b6e3f4",
    bio: "Fujoshi since 2015 | Ship everything | No shame 💕",
    followersCount: 12400,
    followingCount: 382,
    subscriptionTier: "premium",
    subscriptionExpiry: "2025-12-31",
    joinedAt: "2023-03-15",
  },
  {
    id: "u2",
    username: "bl_addict99",
    displayName: "BL Addict 🎭",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=blAddict&backgroundColor=ffdfbf",
    bio: "I cry over fictional men so you don't have to",
    followersCount: 5800,
    followingCount: 210,
    subscriptionTier: "basic",
    joinedAt: "2023-07-20",
  },
  {
    id: "u3",
    username: "yaoi_goddess",
    displayName: "Yaoi Goddess ✨",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=goddess&backgroundColor=c0aede",
    bio: "Content creator | Ships: TianShan, WeiLan, 2Ha",
    followersCount: 89000,
    followingCount: 156,
    subscriptionTier: "premium",
    subscriptionExpiry: "2026-06-30",
    joinedAt: "2022-11-01",
  },
  {
    id: "u4",
    username: "pinknights",
    displayName: "Pink Knights 🗡️",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pinknights&backgroundColor=ffd5dc",
    bio: "Historical BL enjoyer | Thai BL fan club lead",
    followersCount: 3200,
    followingCount: 540,
    subscriptionTier: "free",
    joinedAt: "2024-01-05",
  },
];

export const currentUser = mockUsers[0];

// ─── Mock Dramas ───────────────────────────────────────────────────────────

export const mockDramas: Drama[] = [
  {
    id: "d1",
    title: "Moonlit Confidential",
    originalTitle: "月下秘密",
    cover:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
    tags: ["CEO x Secretary", "Office", "Slow Burn"],
    cpName: "HanJin × SuYi",
    status: "ongoing",
    episodesCount: 24,
    rating: 9.2,
    viewCount: 4200000,
    likeCount: 380000,
    synopsis:
      "A cold CEO discovers his new secretary is his first love from ten years ago. What begins as professional distance slowly melts into undeniable longing...",
    year: 2024,
    country: "China",
    cast: ["Xu Ming Hao", "Leo Wu"],
    genres: ["romance", "office", "drama"],
    updatedAt: "2024-12-10",
    isVip: false,
  },
  {
    id: "d2",
    title: "Crimson Oath",
    originalTitle: "绯红誓言",
    cover:
      "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&q=80",
    tags: ["Historical", "Palace Intrigue", "Enemies to Lovers"],
    cpName: "LongYe × BaiChen",
    status: "completed",
    episodesCount: 36,
    rating: 9.7,
    viewCount: 12000000,
    likeCount: 1100000,
    synopsis:
      "Two generals on opposing sides of a civil war must forge an unlikely alliance. Bound by a crimson oath, they fight—and fall—together.",
    year: 2024,
    country: "China",
    cast: ["Wang Yibo", "Xiao Zhan"],
    genres: ["historical", "romance", "thriller"],
    updatedAt: "2024-11-20",
    isVip: false,
  },
  {
    id: "d3",
    title: "Heartstring Frequency",
    cover:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
    tags: ["Music", "School", "Friends to Lovers"],
    cpName: "JunXi × AnTao",
    status: "completed",
    episodesCount: 20,
    rating: 8.9,
    viewCount: 6700000,
    likeCount: 590000,
    synopsis:
      "A star music producer loses his hearing and hides it from the industry. The one person who can hear what he truly feels is the rival who once broke his heart.",
    year: 2024,
    country: "Thailand",
    cast: ["Bright Vachirawit", "Win Metawin"],
    genres: ["romance", "drama", "school"],
    updatedAt: "2024-10-05",
    isVip: true,
  },
  {
    id: "d4",
    title: "Devil's Bargain",
    cover:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
    tags: ["Fantasy", "Devil", "Contract Marriage"],
    cpName: "Malphas × Ryo",
    status: "ongoing",
    episodesCount: 18,
    rating: 8.6,
    viewCount: 3100000,
    likeCount: 290000,
    synopsis:
      "An ordinary barista accidentally summons a demon lord. Their fates intertwined by an ancient contract, they navigate the mortal world together—and fall.",
    year: 2024,
    country: "Japan",
    cast: ["Daichi Kaneko", "Shouta Aoi"],
    genres: ["fantasy", "romance", "comedy"],
    updatedAt: "2024-12-08",
    isVip: false,
  },
  {
    id: "d5",
    title: "The Weight of Stars",
    cover:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80",
    tags: ["Sci-Fi", "Soulmates", "Angst"],
    cpName: "Zero × Orion",
    status: "completed",
    episodesCount: 12,
    rating: 9.4,
    viewCount: 8900000,
    likeCount: 820000,
    synopsis:
      "In a world where soulmarks appear at first touch, two astronauts discover their marks match only when it's too late to turn back.",
    year: 2023,
    country: "Korea",
    cast: ["Park Seo-joon", "Choi Woo-shik"],
    genres: ["romance", "drama", "thriller"],
    updatedAt: "2024-02-14",
    isVip: true,
  },
  {
    id: "d6",
    title: "Study Hall Confessions",
    cover:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80",
    tags: ["School", "Tutoring", "Cute & Fluffy"],
    cpName: "KaiFeng × TanMing",
    status: "ongoing",
    episodesCount: 30,
    rating: 8.4,
    viewCount: 2800000,
    likeCount: 260000,
    synopsis:
      "The class valedictorian agrees to tutor the school's most popular boy. Neither expects that quiet study sessions could turn into something more.",
    year: 2024,
    country: "Taiwan",
    cast: ["Jasper Liu", "Greg Hsu"],
    genres: ["romance", "school", "comedy"],
    updatedAt: "2024-12-12",
    isVip: false,
  },
];

// ─── Mock Feed ─────────────────────────────────────────────────────────────

export const mockFeedItems: FeedItem[] = [
  {
    id: "f1",
    drama: mockDramas[0],
    episode: {
      id: "e1-1",
      dramaId: "d1",
      index: 1,
      title: "First Meeting",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
      duration: 180,
    },
    caption: "When he realized his new secretary was his first love 💔",
    tags: ["MoonlitConfidential", "HanJin", "OfficeRomance"],
  },
  {
    id: "f2",
    drama: mockDramas[1],
    episode: {
      id: "e2-5",
      dramaId: "d2",
      index: 5,
      title: "The Oath",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&q=80",
      duration: 240,
    },
    caption: "They swore to protect each other even if it meant betrayal ⚔️🩸",
    tags: ["CrimsonOath", "EnemiestoLovers", "HistoricalBL"],
  },
  {
    id: "f3",
    drama: mockDramas[2],
    episode: {
      id: "e3-3",
      dramaId: "d3",
      index: 3,
      title: "Unheard Melody",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
      duration: 210,
    },
    caption: "He couldn't hear the music anymore, but he could still feel him 🎵",
    tags: ["HeartStringFrequency", "MusicBL", "ThaiDrama"],
  },
  {
    id: "f4",
    drama: mockDramas[3],
    episode: {
      id: "e4-2",
      dramaId: "d4",
      index: 2,
      title: "A Demon in the Kitchen",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      duration: 195,
    },
    caption: "Demon lord learning to make latte art is the content we deserve 😂☕",
    tags: ["DevilsBargain", "FantasyBL", "SoFluffy"],
  },
  {
    id: "f5",
    drama: mockDramas[4],
    episode: {
      id: "e5-10",
      dramaId: "d5",
      index: 10,
      title: "When Stars Align",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      thumbnail:
        "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
      duration: 260,
    },
    caption: "The soulmark reveal scene... I am NOT okay 😭✨",
    tags: ["WeightOfStars", "SciFiBL", "KoreanDrama"],
  },
];

// ─── Mock Topics ───────────────────────────────────────────────────────────

export const mockTopics: Topic[] = [
  {
    id: "t1",
    name: "#CrimsonOath",
    cover:
      "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&q=80",
    postCount: 42000,
    participantCount: 18000,
    isHot: true,
  },
  {
    id: "t2",
    name: "#MoonlitConfidential",
    cover:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&q=80",
    postCount: 28000,
    participantCount: 12000,
    isHot: true,
  },
  {
    id: "t3",
    name: "#FujoFriday",
    postCount: 156000,
    participantCount: 45000,
    isHot: true,
  },
  {
    id: "t4",
    name: "#EnemiestoLovers",
    postCount: 89000,
    participantCount: 33000,
    isHot: false,
  },
  {
    id: "t5",
    name: "#WeightOfStars",
    cover:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&q=80",
    postCount: 61000,
    participantCount: 24000,
    isHot: false,
  },
  {
    id: "t6",
    name: "#HistoricalBL",
    postCount: 200000,
    participantCount: 78000,
    isHot: false,
  },
];

// ─── Mock Posts ────────────────────────────────────────────────────────────

export const mockPosts: Post[] = [
  {
    id: "p1",
    author: mockUsers[2],
    content:
      "The episode 15 confession scene in Crimson Oath destroyed me. They spent 14 episodes building up the tension and then it hits you like that?? I wasn't ready. The way LongYe just cups BaiChen's face... 😭💕\n\n#CrimsonOath #EnemiestoLovers",
    images: [
      "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&q=80",
    ],
    topic: mockTopics[0],
    likeCount: 8420,
    commentCount: 342,
    shareCount: 1200,
    isLiked: true,
    createdAt: "2024-12-10T14:30:00Z",
  },
  {
    id: "p2",
    author: mockUsers[1],
    content:
      "Hot take: Moonlit Confidential is doing the slow burn better than any drama this year. SuYi's face when he recognized HanJin in episode 3 said EVERYTHING without saying a single word. This cast is insane 🌙",
    topic: mockTopics[1],
    likeCount: 3100,
    commentCount: 189,
    shareCount: 450,
    isLiked: false,
    createdAt: "2024-12-11T09:15:00Z",
  },
  {
    id: "p3",
    author: mockUsers[3],
    content:
      "Made a quick edit of my favorite Zero × Orion moments 🥹✨ The way they look at each other whenever they think no one is watching...\n\n#WeightOfStars #Soulmates",
    images: [
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80",
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&q=80",
    ],
    topic: mockTopics[4],
    likeCount: 5670,
    commentCount: 211,
    shareCount: 890,
    isLiked: false,
    createdAt: "2024-12-09T20:00:00Z",
  },
  {
    id: "p4",
    author: mockUsers[0],
    content:
      "UNPOPULAR OPINION: The demon lord Malphas in Devil's Bargain is actually the most emotionally intelligent character I've seen in a BL drama. He literally reads Ryo better than any human character has. The writing is just ✨ chef's kiss ✨",
    likeCount: 2300,
    commentCount: 156,
    shareCount: 320,
    isLiked: true,
    createdAt: "2024-12-12T11:45:00Z",
  },
  {
    id: "p5",
    author: mockUsers[2],
    content:
      "The JunXi and AnTao piano duet in Heartstring Frequency ep 8 >> literally everything. No notes. I've watched it 47 times.\n\n#HeartStringFrequency #MusicBL",
    images: [
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
    ],
    likeCount: 12000,
    commentCount: 567,
    shareCount: 2100,
    isLiked: false,
    createdAt: "2024-12-08T17:20:00Z",
  },
];

// ─── Mock Watch History ────────────────────────────────────────────────────

export const mockWatchHistory: WatchHistory[] = [
  {
    id: "wh1",
    drama: mockDramas[1],
    lastEpisodeIndex: 36,
    progress: 1,
    watchedAt: "2024-12-10T20:30:00Z",
  },
  {
    id: "wh2",
    drama: mockDramas[0],
    lastEpisodeIndex: 12,
    progress: 0.5,
    watchedAt: "2024-12-12T15:00:00Z",
  },
  {
    id: "wh3",
    drama: mockDramas[2],
    lastEpisodeIndex: 20,
    progress: 1,
    watchedAt: "2024-12-05T22:00:00Z",
  },
  {
    id: "wh4",
    drama: mockDramas[3],
    lastEpisodeIndex: 7,
    progress: 0.39,
    watchedAt: "2024-12-11T21:00:00Z",
  },
];