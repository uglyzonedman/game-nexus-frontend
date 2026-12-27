import { useQuery } from '@tanstack/react-query';
import { getGenres } from '@/features/games/api/games';

export const useGenres = () => {
  return useQuery({
    queryKey: ['genres'],
    queryFn: () => getGenres(),
  });
};
