'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { orderApi } from '@/lib/api';

export default function CartPage() {
  const { user } = useAuth();
  const { items, updateQuantity, removeItem } = useCart();
  const router = useRouter();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const order = await orderApi.checkout();
      window.location.href = `/orders/${order.id}`;
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : 'Checkout failed');
      setCheckingOut(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#05070d] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Log in to view your cart.</p>
          <Link href="/login" className="text-blue-400 font-medium hover:underline">Sign In</Link>
        </div>
      </div>
    );
  }

  const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#05070d]">
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-xl font-semibold text-white mb-6">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-16 bg-gray-900 rounded-xl border border-gray-800">
            <ShoppingBag size={32} className="mx-auto text-gray-700 mb-2" />
            <p className="text-gray-500">Your cart is empty.</p>
            <Link href="/products" className="text-blue-400 font-medium hover:underline text-sm mt-2 inline-block">
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="bg-gray-900 border border-gray-800 rounded-xl divide-y divide-gray-800">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4">
                  <div className="w-16 h-16 bg-gray-950 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                    {item.product.imageUrl ? (
                      <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                    ) : (
                      <ShoppingBag size={20} className="text-gray-700" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-white truncate">{item.product.name}</h3>
                    <p className="text-sm text-gray-500">${Number(item.product.price).toFixed(2)}</p>
                  </div>

                  <div className="flex items-center gap-2 border border-gray-800 rounded-lg px-1">
                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-1.5 text-gray-400 hover:text-white">
                      <Minus size={14} />
                    </button>
                    <span className="text-sm w-6 text-center text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 text-gray-400 hover:text-white">
                      <Plus size={14} />
                    </button>
                  </div>

                  <span className="font-semibold text-white w-20 text-right">
                    ${(Number(item.product.price) * item.quantity).toFixed(2)}
                  </span>

                  <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-500">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6 bg-gray-900 border border-gray-800 rounded-xl p-4">
              <span className="text-gray-400">Total</span>
              <span className="text-xl font-semibold text-white">${total.toFixed(2)}</span>
            </div>

            {checkoutError && (
              <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 mt-4">
                {checkoutError}
              </p>
            )}

            <button
              onClick={handleCheckout}
              disabled={checkingOut}
              className="w-full mt-4 bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-500 transition disabled:opacity-50"
            >
              {checkingOut ? 'Processing...' : 'Proceed to Checkout'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
