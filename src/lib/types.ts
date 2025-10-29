// Game and Category type definitions

export interface Game {
  name: string;
  description: string;
  code: string;
  icon: string;
  categoryIds: number[];
}

export interface Category {
  id: number;
  name: string;
}

export interface GamesResponse {
  status: string;
  games: Game[];
}

export interface CategoriesResponse {
  status: string;
  categories: Category[];
}