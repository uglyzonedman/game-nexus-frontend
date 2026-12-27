// Сырые данные IGDB: API отдаёт их как есть, поэтому поля в snake_case.
// Незаполненные поля IGDB не присылает, поэтому почти всё необязательное.
// Описаны поля, полезные для страницы игры; остальные (tags, checksum и т. п.) опущены.

export interface IgdbNamed {
  id: number;
  name: string;
}

export interface IgdbImage {
  id: number;
  /** Подставляется в https://images.igdb.com/igdb/image/upload/t_<размер>/<image_id>.jpg */
  image_id: string;
}

export interface IgdbVideo {
  id: number;
  name?: string;
  /** Id ролика на YouTube */
  video_id: string;
}

export interface IgdbWebsite {
  id: number;
  url: string;
  /** Код типа сайта в IGDB: 1 — официальный, 3 — Wikipedia, 6 — Twitch */
  type?: number;
}

export interface IgdbExternalGame {
  id: number;
  uid?: string;
  url?: string;
  /** Код магазина или сервиса в IGDB */
  external_game_source?: number;
}

export interface IgdbInvolvedCompany {
  id: number;
  company: IgdbNamed;
  developer: boolean;
  publisher: boolean;
}

export interface IgdbGameData {
  id: number;
  name: string;
  slug?: string;
  url?: string;
  summary?: string;
  storyline?: string;
  cover?: IgdbImage;
  artworks?: IgdbImage[];
  screenshots?: IgdbImage[];
  videos?: IgdbVideo[];
  websites?: IgdbWebsite[];
  external_games?: IgdbExternalGame[];
  involved_companies?: IgdbInvolvedCompany[];
  themes?: IgdbNamed[];
  franchises?: IgdbNamed[];
  game_modes?: IgdbNamed[];
  player_perspectives?: IgdbNamed[];
  /** Id похожих игр */
  similar_games?: number[];
  /** Оценка игроков, 0–100 */
  rating?: number;
  rating_count?: number;
  /** Оценка критиков, 0–100 */
  aggregated_rating?: number;
  aggregated_rating_count?: number;
  /** Общая оценка, 0–100 */
  total_rating?: number;
  total_rating_count?: number;
  /** Unix-время в секундах */
  first_release_date?: number;
}

export const igdbImageUrl = (
  imageId: string,
  size: 't_screenshot_big' | 't_1080p' = 't_screenshot_big',
): string => {
  return `https://images.igdb.com/igdb/image/upload/${size}/${imageId}.jpg`;
};
