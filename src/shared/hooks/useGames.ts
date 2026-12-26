import { useQuery } from '@tanstack/react-query';
import { http } from '../api/http';

export type Game = {
  coverUrl: string;
  id: number;
  name: string;
  rating: number;
  releaseDate: string;
  slug: string;
};

export type GameResponse = {
  content: Game[];
  page: {
    size: number;
    number: number;
    totalElements: number;
  };
};

export type GamesParams = {
  popular?: boolean;
  page?: number;
  size?: number;
};

export const useGames = (params: GamesParams = { popular: true, page: 0, size: 20 }) => {
  return useQuery({
    queryKey: ['games', params],
    queryFn: () => http.get<GameResponse>('/api/games/get-all', { params }),
  });
};
