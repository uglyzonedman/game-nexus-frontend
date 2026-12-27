import { useQuery } from '@tanstack/react-query';
import { http } from '@/shared/api/http';

export type User = {
  id: string;
  email: string;
  username: string | null;
  createdAt: string;
};

export const useMe = () => {
  return useQuery({
    queryKey: ['me'],
    queryFn: () => http.get<User>('/api/users/get-me'),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};
