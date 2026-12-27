import type {
  GameDetails,
  GameResponse,
  GamesParams,
  Genre,
  Platform,
} from '@/features/games/model/types';
import { http } from '@/shared/api/http';

export const getGames = (params: GamesParams) =>
  http.get<GameResponse>('/api/games/get-all', { params });

export const getGenres = () => http.get<Genre[]>('/api/games/get-all-genres');

export const getPlatforms = () => http.get<Platform[]>('/api/games/get-all-platforms');

export const getGameBySlug = (slug: string) =>
  http.get<GameDetails>(`/api/games/slug/${encodeURIComponent(slug)}`);
