export interface Toy {
  id: string;
  name: string;
  price: number;
  category: string;
  ageRange: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  inStock: boolean;
  badge?: string;
  colors: string[];
}

export interface CartItem extends Toy {
  quantity: number;
}
