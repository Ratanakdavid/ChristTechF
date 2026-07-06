'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Package } from 'lucide-react';
import { orderApi } from '@/lib/api';
import { Order } from '@/types/order';

const STATUS_STYLES: Record<Order['status'], string> = {
  pending: 'bg-amber-50 text-amber-600',
  processing: 'bg-blue-50 text-blue-600',
  shipped: 'bg-purple-50 text-purple-600',
  delivered: 'bg-emerald-50 text-emerald-600',
  cancelled: 'bg-red-50 text-red-600',
};

export default function OrderDetailPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = Number(params.id);
    orderApi.getOne(id).then(setOrder).catch((err) => setError(err.message));
  }, [params.id]);

  if (error) {
    return <div className="max-w-2xl mx-auto p-6 text-center text-red-600">{error}</div>;
  }

  if (!order) {
    return <div className="max-w-2xl mx-auto p-6 text-center text-gray-400">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-6">
        <CheckCircle2 size={40} className="mx-auto text-emerald-500 mb-2" />
        <h1 className="text-xl font-semibold text-gray-900">Order Confirmed</h1>
        <p className="text-sm text-gray-500 mt-1">Order #{order.id}</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Status</span>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[order.status]}`}>
            {order.status}
          </span>
        </div>

        <div className="divide-y divide-gray-50">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                  <Package size={16} className="text-gray-300" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.productName}</p>
                  <p className="text-xs text-gray-500">
                    {item.quantity} × ${Number(item.priceAtPurchase).toFixed(2)}
                  </p>
                </div>
              </div>
              <span className="text-sm font-medium text-gray-900">
                ${(Number(item.priceAtPurchase) * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <span className="text-gray-500">Total</span>
          <span className="text-xl font-semibold text-gray-900">${Number(order.total).toFixed(2)}</span>
        </div>
      </div>

      <div className="text-center mt-6">
        <Link href="/products" className="text-indigo-600 font-medium hover:underline text-sm">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
