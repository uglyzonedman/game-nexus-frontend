import type { GameResponse, GamesParams } from '@/features/games/model/types';
import { http } from '@/shared/api/http';

export const getGames = (params: GamesParams) =>
  http.get<GameResponse>('/api/games/get-all', { params });
