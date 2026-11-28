export interface Product {
  id: number;
  name: string;
  description: string;
  categories: string[];
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  images: string[];
  thumbnail: string;
}
