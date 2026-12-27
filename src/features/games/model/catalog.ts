export const sortOptions = [
  { value: 'popular', label: 'По популярности' },
  { value: 'price', label: 'Сначала дешёвые' },
  { value: 'rating', label: 'По рейтингу' },
] as const;

export type Sort = (typeof sortOptions)[number]['value'];
export type ViewMode = 'grid' | 'list';
