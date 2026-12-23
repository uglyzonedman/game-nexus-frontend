export type GenreKey =
  | 'rpg'
  | 'action'
  | 'adventure'
  | 'shooter'
  | 'strategy'
  | 'simulation'
  | 'sports';

export interface TrandGame {
  id: number;
  code: string;
  name: string;
  price: number;
  priceWithSale?: number;
  discount?: number;
  rating: number;
  genres: string[];
  genreKeys: GenreKey[];
  image: string;
}
