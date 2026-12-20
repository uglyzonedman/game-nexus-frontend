import type { NewsItem } from "@/features/news/model/types";

export const mockNews: NewsItem[] = [
  {
    id: 1,
    category: "Релизы",
    title: "Главные игры 2025 года, которые стоит наверстать на праздниках",
    description:
      "Clair Obscur, Hades II, Silksong, Kingdom Come: Deliverance II и Split Fiction — кому что подойдёт.",
    publishedAt: "6 ч назад",
    readTime: "7 мин",
    commentsCount: 312,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1903340/library_hero.jpg",
  },
  {
    id: 2,
    category: "Обновления",
    title: "Kingdom Come: Deliverance II получила крупный зимний патч",
    description:
      "Разработчики улучшили производительность в городах, доработали боевую систему и добавили фоторежим.",
    publishedAt: "9 ч назад",
    readTime: "4 мин",
    commentsCount: 148,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1771300/library_hero.jpg",
  },
  {
    id: 3,
    category: "Инди",
    title: "Авторы Hollow Knight: Silksong поделились планами на 2026 год",
    description:
      "Team Cherry рассказала о поддержке игры после релиза, бесплатных дополнениях и балансе боссов.",
    publishedAt: "12 ч назад",
    readTime: "5 мин",
    commentsCount: 274,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/header.jpg",
  },
  {
    id: 4,
    category: "Обзоры",
    title: "Почему Hades II стала эталоном сиквела среди рогаликов",
    description:
      "Разбираем новые механики магии, структуру забегов и то, как Supergiant Games развила идеи оригинала.",
    publishedAt: "1 д назад",
    readTime: "6 мин",
    commentsCount: 95,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
  },
  {
    id: 5,
    category: "Скидки",
    title: "Зимняя распродажа Steam: лучшие предложения до 1 500 рублей",
    description:
      "Собрали подборку из хитов прошлых лет и свежих инди-игр с исторически низкими ценами.",
    publishedAt: "1 д назад",
    readTime: "3 мин",
    commentsCount: 189,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_hero.jpg",
  },
  {
    id: 6,
    category: "Индустрия",
    title: "CD Projekt RED рассказала о технологиях нового Cyberpunk",
    description:
      "Студия переходит на Unreal Engine 5 и делает ставку на ещё более живой мегаполис и бесшовный открытый мир.",
    publishedAt: "2 д назад",
    readTime: "5 мин",
    commentsCount: 221,
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_hero.jpg",
  },
];
