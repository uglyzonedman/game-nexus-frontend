import type { MarketDeal } from "@/features/market/model/types";

export const mockMarketDeals: MarketDeal[] = [
  {
    id: 1,
    game: "Dota 2",
    gameImage:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/header.jpg",
    category: "Бустинг",
    badge: "Топ продавец",
    title: "Party-буст MMR: +500 за 2 дня, играем вместе в пати",
    seller: {
      name: "ancient.dk",
      initial: "A",
      avatarBg: "bg-blue-500",
      isOnline: true,
      rating: 4.98,
      salesCount: 3214,
    },
    priceLabel: "от 1 200 ₽",
    deliveryTime: "~2 дня",
  },
  {
    id: 2,
    game: "Counter-Strike 2",
    gameImage:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
    category: "Предметы и скины",
    badge: "Авто-выдача",
    title: "AK-47 | Redline (Field-Tested), передача через трейд",
    seller: {
      name: "skinvault",
      initial: "S",
      avatarBg: "bg-emerald-500",
      isOnline: true,
      rating: 4.95,
      salesCount: 12870,
    },
    priceLabel: "2 340 ₽",
    deliveryTime: "сразу",
  },
  {
    id: 3,
    game: "Elden Ring",
    gameImage:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    category: "Прохождение",
    title: "Помогу победить любого босса в кооперативе",
    seller: {
      name: "tarnished_ru",
      initial: "T",
      avatarBg: "bg-orange-500",
      isOnline: true,
      rating: 5.0,
      salesCount: 842,
    },
    priceLabel: "от 300 ₽",
    deliveryTime: "~30 мин",
  },
  {
    id: 4,
    game: "Valorant",
    category: "Коучинг",
    badge: "Проверен",
    title: "Разбор ваших игр от Immortal 3, час в Discord",
    seller: {
      name: "coach.vlr",
      initial: "C",
      avatarBg: "bg-rose-500",
      isOnline: true,
      rating: 4.97,
      salesCount: 516,
    },
    priceLabel: "990 ₽ / час",
    deliveryTime: "по записи",
  },
];
