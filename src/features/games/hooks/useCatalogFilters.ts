import { useState } from 'react';

const toggleId = (ids: number[], id: number) =>
  ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];

/** Фильтры каталога, влияющие на запрос. Смена любого из них возвращает на первую страницу. */
export const useCatalogFilters = () => {
  const [page, setPage] = useState(0);
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<number[]>([]);

  const toggleGenre = (id: number) => {
    setPage(0);
    setSelectedGenres((prev) => toggleId(prev, id));
  };

  const resetGenres = () => {
    setPage(0);
    setSelectedGenres([]);
  };

  const togglePlatform = (id: number) => {
    setPage(0);
    setSelectedPlatforms((prev) => toggleId(prev, id));
  };

  const resetPlatforms = () => {
    setPage(0);
    setSelectedPlatforms([]);
  };

  return {
    page,
    setPage,
    selectedGenres,
    toggleGenre,
    resetGenres,
    selectedPlatforms,
    togglePlatform,
    resetPlatforms,
  };
};
