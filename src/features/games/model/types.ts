import type { IgdbGameData } from '@/features/games/model/igdb';

export type GenreKey =
  | 'rpg'
  | 'action'
  | 'adventure'
  | 'shooter'
  | 'strategy'
  | 'simulation'
  | 'sports';

export interface TrandGame {
  id: number;
  code: string;
  name: string;
  price: number;
  priceWithSale?: number;
  discount?: number;
  rating: number;
  genres: string[];
  genreKeys: GenreKey[];
  image: string;
}

/** Лучшее предложение магазина по данным CheapShark */
export interface BestPrice {
  storeId: number;
  storeName: string;
  /** Название в магазине, может отличаться от Game.name */
  title: string;
  /** Цена в USD с учётом скидки */
  salePrice: number;
  /** Цена в USD без скидки */
  normalPrice: number;
  /** Ссылка на предложение */
  url: string;
  /** Дата в ISO 8601 */
  updatedAt: string;
}

export interface Game {
  coverUrl: string;
  id: number;
  name: string;
  rating: number;
  ratingCount: number;
  releaseDate: string;
  slug: string;
  /** null, если предложений не нашлось */
  bestPrice: BestPrice | null;
}

export interface GameResponse {
  content: Game[];
  page: {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
  };
}

// type, а не interface: так объект можно передать в params HTTP-клиента
export type GamesParams = {
  popular?: boolean;
  page?: number;
  size?: number;
  genres?: string;
  platforms?: string;
};

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

/** Полная карточка игры, ответ /api/games/slug/{slug} */
export interface GameDetails {
  id: number;
  name: string;
  slug: string;
  summary: string | null;
  /** 0–100 */
  rating: number | null;
  ratingCount: number | null;
  /** Дата в ISO 8601 */
  releaseDate: string | null;
  coverUrl: string | null;
  bannerUrl: string | null;
  steamAppId: string | null;
  /** Id в IsThereAnyDeal */
  itadId: string | null;
  genres: Genre[];
  platforms: Platform[];
  /** null, пока данные не загружены */
  data: IgdbGameData | null;
  /** Сырой ответ Steam; null, пока данные не загружены */
  steamData: Record<string, unknown> | null;
  steamUpdatedAt: string | null;
}
