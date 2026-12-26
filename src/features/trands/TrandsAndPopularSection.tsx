'use client';

import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { TrandGameCard } from '@/features/trands/components/TrandGameCard';
import { mockTrandGames } from '@/features/trands/model/mockGames';
import type { GenreKey } from '@/features/trands/model/types';
import { http } from '@/shared/api/http';

interface GameResponse {
  content: {
    coverUrl: string;
    id: number;
    name: string;
    rating: number;
    releaseDate: string;
    slug: string;
  }[];
  page: {
    size: number;
    number: number;
    totalElements: number;
  };
}

const genres: { key: 'all' | GenreKey; value: string }[] = [
  { key: 'all', value: 'Все' },
  { key: 'rpg', value: 'RPG' },
  { key: 'action', value: 'Экшен' },
  { key: 'adventure', value: 'Приключения' },
  { key: 'shooter', value: 'Шутер' },
  { key: 'strategy', value: 'Стратегия' },
  { key: 'simulation', value: 'Симулятор' },
  { key: 'sports', value: 'Спорт' },
];

export const TrandsAndPopularSection = () => {
  const [currentGenre, setCurrentGenre] = useState<'all' | GenreKey>('all');

  const filteredGames =
    currentGenre === 'all'
      ? mockTrandGames
      : mockTrandGames.filter((game) => game.genreKeys.includes(currentGenre));

  const { data: games } = useQuery({
    queryKey: ['get-all-games'],
    queryFn: () => http.get<GameResponse>('/api/games/get-all?popular=true&page=0&size=20'),
  });

  console.log('games', games);
  return (
    <section className="mt-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-bold text-[28px] text-foreground">Тренды и популярное</h2>
          <p className="text-muted-foreground text-sm">
            По онлайну и активности сообщества за неделю
          </p>
        </div>
        <Link
          href="/trands"
          className="flex items-center gap-1 text-primary font-semibold text-sm hover:opacity-80 transition-opacity"
        >
          Все <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {genres.map((genre) => (
          <button
            key={genre.key}
            type="button"
            onClick={() => setCurrentGenre(genre.key)}
            className={`py-2 px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              currentGenre === genre.key
                ? 'text-primary-foreground bg-primary'
                : 'text-foreground bg-surface hover:bg-surface-hover border border-border'
            }`}
          >
            {genre.value}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {games?.content.map((game) => (
          <TrandGameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
};
