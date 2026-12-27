export type Category =
  | "All"
  | "Sunscreens"
  | "Brightening"
  | "Toners"
  | "Cleansers";

export interface Product {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, "All">;
  size: string;
  priceNgn: number;
  image: string;
  badge?: string;
  inStock?: boolean;
  stockQty?: number;
  batchTag?: string;
}
