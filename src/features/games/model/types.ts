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

export interface Game {
  coverUrl: string;
  id: number;
  name: string;
  rating: number;
  releaseDate: string;
  slug: string;
}

export interface GameResponse {
  content: Game[];
  page: {
    size: number;
    number: number;
    totalElements: number;
  };
}

// type, а не interface: так объект можно передать в params HTTP-клиента
export type GamesParams = {
  popular?: boolean;
  page?: number;
  size?: number;
};
