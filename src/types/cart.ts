import { Product } from './product';

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  product: Product;
  createdAt: string;
  updatedAt: string;
}
