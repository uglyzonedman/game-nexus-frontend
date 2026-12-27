import { useQuery } from '@tanstack/react-query';
import { getGameBySlug } from '@/features/games/api/games';

export const useGame = (slug: string) => {
  return useQuery({
    queryKey: ['game', slug],
    queryFn: () => getGameBySlug(slug),
  });
};
