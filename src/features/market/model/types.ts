export type MarketCategoryIcon =
  | 'boosting'
  | 'items'
  | 'currency'
  | 'accounts'
  | 'coaching'
  | 'carry';

export interface MarketCategory {
  id: number;
  slug: string;
  title: string;
  offersCount: number;
  icon: MarketCategoryIcon;
  iconBg: string;
}

export interface MarketDeal {
  id: number;
  game: string;
  gameImage?: string;
  category: string;
  badge?: string;
  title: string;
  seller: {
    name: string;
    initial: string;
    avatarBg: string;
    isOnline: boolean;
    rating: number;
    salesCount: number;
  };
  priceLabel: string;
  deliveryTime: string;
}
