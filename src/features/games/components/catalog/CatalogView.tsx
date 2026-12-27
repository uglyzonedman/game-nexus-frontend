'use client';

import { useState } from 'react';
import { CatalogToolbar } from '@/features/games/components/catalog/CatalogToolbar';
import { GenreFilter } from '@/features/games/components/catalog/GenreFilter';
import { PlatformFilter } from '@/features/games/components/catalog/PlatformFilter';
import { GameCard } from '@/features/games/components/GameCard';
import { useCatalogFilters } from '@/features/games/hooks/useCatalogFilters';
import { useGames } from '@/features/games/hooks/useGames';
import type { Sort, ViewMode } from '@/features/games/model/catalog';
import { Pagination } from '@/shared/ui/Pagination';
import { Switch } from '@/shared/ui/Switch';

export const CatalogView = () => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('popular');
  const [view, setView] = useState<ViewMode>('grid');
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const filters = useCatalogFilters();

  const { data: games } = useGames({
    page: filters.page,
    size: 20,
    genres: filters.selectedGenres.join(',') || undefined,
    platforms: filters.selectedPlatforms.join(',') || undefined,
  });

  const handlePageChange = (nextPage: number) => {
    filters.setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <CatalogToolbar
        query={query}
        onQueryChange={setQuery}
        sort={sort}
        onSortChange={setSort}
        view={view}
        onViewChange={setView}
      />

      <div className="mt-6 flex gap-6">
        <aside className="hidden w-60 shrink-0 space-y-6 lg:block">
          <div className="flex items-center justify-between gap-3 rounded-[14px] bg-surface px-4 py-3.5">
            <span className="text-sm font-semibold text-foreground">Только со скидкой</span>
            <Switch
              aria-label="Только со скидкой"
              checked={onlyDiscount}
              onChange={setOnlyDiscount}
            />
          </div>

          <GenreFilter
            selected={filters.selectedGenres}
            onToggle={filters.toggleGenre}
            onReset={filters.resetGenres}
          />
          <PlatformFilter
            selected={filters.selectedPlatforms}
            onToggle={filters.togglePlatform}
            onReset={filters.resetPlatforms}
          />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {games?.content.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>

          <Pagination
            page={filters.page}
            totalPages={games?.page.totalPages ?? 0}
            onChange={handlePageChange}
            className="mt-8"
          />
        </div>
      </div>
    </>
  );
};
