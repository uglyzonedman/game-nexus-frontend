import type {
  OnlineFriend,
  TeammatePost,
} from "@/features/teammates/model/types";

export const mockTeammates: TeammatePost[] = [
  {
    id: 1,
    username: "kairo_x",
    initial: "K",
    avatarBg: "bg-blue-500",
    status: "Играет в Dota 2 · 24 мин",
    game: "Dota 2",
    gameImage:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/header.jpg",
    rank: "Властелин 3",
    bio: "Ищу стабильную пати на рейтинг, играю саппорта. По будням вечером.",
    tags: ["Микрофон", "RU", "Вечером", "18+"],
  },
  {
    id: 2,
    username: "mira.plays",
    initial: "M",
    avatarBg: "bg-rose-500",
    status: "В меню Valorant",
    game: "Valorant",
    rank: "Алмаз 2",
    bio: "Нужен дуэлянт в пати на вечер, без токсичности.",
    tags: ["Микрофон", "RU / EN", "Вечером"],
  },
  {
    id: 3,
    username: "pixelwolf",
    initial: "P",
    avatarBg: "bg-emerald-500",
    status: "Играет в Helldivers 2",
    game: "Helldivers 2",
    gameImage:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg",
    rank: "Ур. 87",
    bio: "Собираю отряд на 10 сложность, нужны двое.",
    tags: ["Кооп", "KZ", "Выходные"],
  },
];

export const mockOnlineFriends: OnlineFriend[] = [
  {
    id: 1,
    username: "lena.exe",
    initial: "L",
    avatarBg: "bg-emerald-500",
    activity: "Stardew Valley · 1 ч",
  },
  {
    id: 2,
    username: "rook",
    initial: "R",
    avatarBg: "bg-rose-500",
    activity: "Cyberpunk 2077 · 12 мин",
  },
  {
    id: 3,
    username: "vxlt",
    initial: "V",
    avatarBg: "bg-violet-500",
    activity: "Hades II · 40 мин",
  },
  {
    id: 4,
    username: "mono",
    initial: "M",
    avatarBg: "bg-blue-500",
    activity: "В сети",
  },
  {
    id: 5,
    username: "tetra",
    initial: "T",
    avatarBg: "bg-red-500",
    activity: "Dota 2 · в поиске игры",
  },
];
