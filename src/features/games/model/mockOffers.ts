// Демо-цены: заменить, когда API начнёт отдавать предложения магазинов
export const DEMO_OFFERS = [
  {
    id: 'steam',
    short: 'ST',
    name: 'Steam',
    subtitle: 'Лучшая цена',
    discount: 40,
    oldPrice: 3499,
    price: 2099,
    badgeClass: 'bg-[#1b2838]',
    isBest: true,
  },
  {
    id: 'epic',
    short: 'EG',
    name: 'Epic Games Store',
    subtitle: 'Скидка до 24 дек.',
    discount: 35,
    oldPrice: 3499,
    price: 2269,
    badgeClass: 'bg-[#2a2a2a]',
    isBest: false,
  },
  {
    id: 'gog',
    short: 'GOG',
    name: 'GOG',
    subtitle: 'Скидка',
    discount: 30,
    oldPrice: 3499,
    price: 2449,
    badgeClass: 'bg-[#6c2f96]',
    isBest: false,
  },
] as const;

export const DEMO_LOWEST_PRICE = 1749;
