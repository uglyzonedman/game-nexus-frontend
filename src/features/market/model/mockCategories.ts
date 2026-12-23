import type { MarketCategory } from '@/features/market/model/types';

export const mockMarketCategories: MarketCategory[] = [
  {
    id: 1,
    slug: 'boosting',
    title: 'Бустинг',
    offersCount: 8420,
    icon: 'boosting',
    iconBg: 'bg-blue-500',
  },
  {
    id: 2,
    slug: 'items',
    title: 'Предметы и скины',
    offersCount: 31900,
    icon: 'items',
    iconBg: 'bg-rose-500',
  },
  {
    id: 3,
    slug: 'currency',
    title: 'Валюта',
    offersCount: 12150,
    icon: 'currency',
    iconBg: 'bg-amber-500',
  },
  {
    id: 4,
    slug: 'accounts',
    title: 'Аккаунты',
    offersCount: 6730,
    icon: 'accounts',
    iconBg: 'bg-violet-500',
  },
  {
    id: 5,
    slug: 'coaching',
    title: 'Коучинг',
    offersCount: 1940,
    icon: 'coaching',
    iconBg: 'bg-emerald-500',
  },
  {
    id: 6,
    slug: 'carry',
    title: 'Прохождение',
    offersCount: 3380,
    icon: 'carry',
    iconBg: 'bg-orange-500',
  },
];
