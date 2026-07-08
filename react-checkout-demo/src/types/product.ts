export type ProductCategory =
  | 'Laptop'
  | 'iPhone'
  | 'Smart Watch'
  | 'Gaming Mouse'
  | 'Mechanical Keyboard'
  | 'Headphones';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: ProductCategory;
  image: string;
  images: string[];
  specifications: Record<string, string>;
  featured?: boolean;
  trending?: boolean;
}
