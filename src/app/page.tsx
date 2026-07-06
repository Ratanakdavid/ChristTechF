'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight, Truck, ShieldCheck, BadgeCheck,
  Headphones as SupportIcon, ShoppingCart, Package, Star,
} from 'lucide-react';
import { categoryApi, productApi } from '@/lib/api';
import { getCategoryIcon } from '@/lib/categoryIcons';
import { Category } from '@/types/category';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    categoryApi.getAll().then(setCategories).catch(() => setCategories([]));
    productApi.getAll().then(setProducts).catch(() => setProducts([]));
  }, []);

  const featured = products.slice(0, 4);
  const bestSellers = products.slice(0, 4).reverse();

  const handleAddToCart = (productId: number) => {
    if (!user) { router.push('/login'); return; }
    addToCart(productId, 1);
  };

  return (
    <div className="bg-[#05070d] min-h-screen">
      {/* Hero */}
      <section className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Upgrade Your Setup
            </h1>
            <p className="text-gray-400 mb-8 max-w-md">
              Engineered for speed, precision, and immersive performance.
              Discover our latest lineup of high-performance computing gear.
            </p>
            <div className="flex gap-3">
              <Link href="/products" className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-500 transition">
                Shop Now
              </Link>
              <Link href="/products" className="border border-gray-700 text-white font-medium px-6 py-3 rounded-lg hover:bg-gray-900 transition">
                Explore Deals
              </Link>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <div className="w-full aspect-video bg-gray-900 rounded-2xl border border-gray-800 flex items-center justify-center">
              <Package size={64} className="text-gray-700" />
            </div>
          </div>
        </div>
      </section>

      {/* Browse Categories */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Browse Categories</h2>
          <Link href="/categories" className="text-sm text-blue-400 font-medium hover:underline">View All</Link>
        </div>

        {categories.length === 0 ? (
          <p className="text-gray-500 text-sm">No categories yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {categories.slice(0, 6).map((c) => {
              const Icon = getCategoryIcon(c.name);
              return (
                <Link
                  key={c.id}
                  href={`/products?categoryId=${c.id}`}
                  className="flex flex-col items-center gap-2 bg-gray-900 hover:border-blue-600 border border-gray-800 rounded-xl p-4 transition"
                >
                  <Icon size={22} className="text-blue-500" />
                  <span className="text-xs font-medium text-gray-300 text-center">{c.name}</span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-xl font-semibold text-white mb-6">Featured Products</h2>

        {featured.length === 0 ? (
          <p className="text-gray-500 text-sm">No products yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map((p) => (
              <div key={p.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-600 transition group">
                <div className="aspect-square bg-gray-950 flex items-center justify-center overflow-hidden">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                  ) : (
                    <Package size={28} className="text-gray-700" />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-white truncate">{p.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">{p.category.name}</p>
                  {p.rating && (
                    <div className="flex items-center gap-1 mb-2">
                      <Star size={12} className="fill-blue-500 text-blue-500" />
                      <span className="text-xs text-gray-400">{Number(p.rating).toFixed(1)} ({p.reviewCount ?? 0})</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">${Number(p.price).toFixed(2)}</span>
                    <button onClick={() => handleAddToCart(p.id)} className="text-gray-500 hover:text-blue-500" title={user ? 'Add to cart' : 'Sign in to buy'}>
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">Up to 30% Off</h3>
            <p className="text-gray-400 mb-4">Gaming Accessories & Peripherals</p>
            <Link href="/products" className="inline-flex items-center gap-1.5 bg-white text-gray-900 font-medium px-5 py-2.5 rounded-lg hover:bg-gray-100 transition">
              Claim Discount <ArrowRight size={15} />
            </Link>
          </div>
          <div className="w-full md:w-56 aspect-video bg-gray-950 rounded-xl flex items-center justify-center shrink-0">
            <Package size={40} className="text-gray-700" />
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1 h-5 bg-blue-600 rounded-full" />
            <h2 className="text-xl font-semibold text-white">Current Best Sellers</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bestSellers.map((p) => (
              <Link key={p.id} href="/products" className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-xl p-3 hover:border-blue-600 transition">
                <div className="w-12 h-12 bg-gray-950 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                  {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" /> : <Package size={16} className="text-gray-700" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{p.name}</p>
                  <p className="text-xs text-gray-500">${Number(p.price).toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Features row */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: Truck, title: 'Fast Delivery', desc: 'Shipping in 3-5 days' },
            { icon: ShieldCheck, title: 'Secure Payment', desc: 'Encrypted transactions' },
            { icon: BadgeCheck, title: 'Original Products', desc: '100% genuine hardware' },
            { icon: SupportIcon, title: 'Expert Support', desc: '24/7 technical assistance' },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-2">
              <div className="w-11 h-11 rounded-full bg-blue-500/10 flex items-center justify-center">
                <f.icon size={20} className="text-blue-500" />
              </div>
              <p className="text-sm font-medium text-white">{f.title}</p>
              <p className="text-xs text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-900 border-t border-gray-800 py-14">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h3 className="text-lg font-semibold text-white mb-1">Stay in the Loop</h3>
          <p className="text-sm text-gray-500 mb-5">Get early access to drops, exclusive discounts, and technical reviews.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Enter your email" className="flex-1 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white bg-gray-950 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-600" />
            <button className="bg-blue-600 text-white text-sm font-medium px-5 rounded-lg hover:bg-blue-500 transition">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-white mb-2">ChristTech</h4>
            <p className="text-xs text-gray-500">The definitive source for high-performance computing hardware and accessories.</p>
          </div>
          <div>
            <h5 className="text-xs font-semibold text-gray-500 uppercase mb-2">Shop</h5>
            <ul className="space-y-1.5 text-sm text-gray-400">
              <li><Link href="/products" className="hover:text-white">Products</Link></li>
              <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-semibold text-gray-500 uppercase mb-2">Support</h5>
            <ul className="space-y-1.5 text-sm text-gray-400"><li>Help Center</li><li>Returns</li></ul>
          </div>
          <div>
            <h5 className="text-xs font-semibold text-gray-500 uppercase mb-2">Company</h5>
            <ul className="space-y-1.5 text-sm text-gray-400"><li>About</li><li>Contact</li></ul>
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-8">© 2026 TechZone. All rights reserved.</p>
      </footer>
    </div>
  );
}
