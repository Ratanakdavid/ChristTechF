'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { cartApi } from '@/lib/api';
import { CartItem } from '@/types/cart';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  count: number;
  loading: boolean;
  refresh: () => Promise<void>;
  addToCart: (productId: number, quantity?: number) => Promise<void>;
  updateQuantity: (id: number, quantity: number) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const data = await cartApi.getAll();
      setItems(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const addToCart = async (productId: number, quantity: number = 1) => {
    await cartApi.add(productId, quantity);
    await refresh();
  };

  const updateQuantity = async (id: number, quantity: number) => {
    await cartApi.updateQuantity(id, quantity);
    await refresh();
  };

  const removeItem = async (id: number) => {
    await cartApi.remove(id);
    await refresh();
  };

  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, loading, refresh, addToCart, updateQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}