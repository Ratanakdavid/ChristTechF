'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2, Package, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/types/product';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

interface Props {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: number) => void;
}

export default function ProductGrid({ products, onEdit, onDelete }: Props) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { addToCart } = useCart();
  const [addingId, setAddingId] = useState<number | null>(null);
  const router = useRouter();

  const handleAddToCart = async (productId: number) => {
    if (!user) { router.push('/login'); return; }
    setAddingId(productId);
    try {
      await addToCart(productId, 1);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to add to cart');
    } finally {
      setAddingId(null);
    }
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500 bg-gray-900 rounded-xl border border-gray-800">
        No products found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {products.map((p) => (
        <div key={p.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-600 transition group">
          <div className="aspect-square bg-gray-950 flex items-center justify-center overflow-hidden">
            {p.imageUrl ? (
              <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
            ) : (
              <Package size={32} className="text-gray-700" />
            )}
          </div>

          <div className="p-4">
            <span className="text-xs text-blue-400 font-medium">{p.category.name}</span>
            <h3 className="font-medium text-white mt-0.5 truncate">{p.name}</h3>

            {p.rating && (
              <div className="flex items-center gap-1 mt-1">
                <Star size={12} className="fill-blue-500 text-blue-500" />
                <span className="text-xs text-gray-400">
                  {Number(p.rating).toFixed(1)} ({p.reviewCount ?? 0})
                </span>
              </div>
            )}

            <p className="text-sm text-gray-500 mt-1 line-clamp-2 min-h-[2.5rem]">
              {p.description || 'No description'}
            </p>

            <div className="flex items-center justify-between mt-3">
              <span className="text-lg font-semibold text-white">${Number(p.price).toFixed(2)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                p.stock > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
              }`}>
                {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            {!isAdmin && p.stock > 0 && (
              <button
                onClick={() => handleAddToCart(p.id)}
                disabled={addingId === p.id}
                className="w-full mt-3 flex items-center justify-center gap-1.5 bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-500 transition disabled:opacity-50"
              >
                <ShoppingCart size={14} />
                {!user ? 'Sign in to Buy' : addingId === p.id ? 'Adding...' : 'Add to Cart'}
              </button>
            )}

            {isAdmin && (
              <div className="flex justify-end gap-3 mt-3 pt-3 border-t border-gray-800">
                <button onClick={() => onEdit(p)} className="text-gray-500 hover:text-blue-500">
                  <Pencil size={15} />
                </button>
                <button onClick={() => onDelete(p.id)} className="text-gray-500 hover:text-red-500">
                  <Trash2 size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}