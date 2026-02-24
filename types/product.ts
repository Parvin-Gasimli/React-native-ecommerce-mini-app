export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  specifications?: Record<string, string>;
  reviews?: { author: string; rating: number; comment: string }[];
}

export type SortOption = 'price-asc' | 'price-desc' | 'popular';

export interface FilterState {
  category: string;
  priceMin: number;
  priceMax: number;
  sort: SortOption;
}
