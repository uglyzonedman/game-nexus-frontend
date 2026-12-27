import { useQuery } from '@tanstack/react-query';
import { getPlatforms } from '@/features/games/api/games';

export const usePlatforms = () => {
  return useQuery({
    queryKey: ['platforms'],
    queryFn: () => getPlatforms(),
  });
};
