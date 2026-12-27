import { useQuery } from '@tanstack/react-query';
import { getGames } from '@/features/games/api/games';
import type { GamesParams } from '@/features/games/model/types';

export const useGames = (
  params: GamesParams = {
    popular: true,
    page: 0,
    size: 20,
    genres: '',
    platforms: '',
  },
) => {
  return useQuery({
    queryKey: ['games', params],
    queryFn: () => getGames(params),
  });
};
