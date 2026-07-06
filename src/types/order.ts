export interface OrderItem {
  id: number;
  productId: number | null;
  productName: string;
  priceAtPurchase: string;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  total: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  user?: { id: number; name: string; email: string };
  createdAt: string;
  updatedAt: string;
}
