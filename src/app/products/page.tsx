'use client';

import { useState, useEffect, useMemo } from 'react';
import { Plus, Search } from 'lucide-react';
import ProductGrid from '@/components/ProductGrid';
import ProductModal from '@/components/ProductModal';
import { productApi, categoryApi } from '@/lib/api';
import { Product, CreateProductDto } from '@/types/product';
import { Category } from '@/types/category';
import { useAuth } from '@/context/AuthContext';

const PAGE_SIZE = 8;

export default function ProductsPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState(2500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc'>('popular');
  const [page, setPage] = useState(1);

  const load = async () => {
    const [p, c] = await Promise.all([productApi.getAll(), categoryApi.getAll()]);
    setProducts(p);
    setCategories(c);
  };
  useEffect(() => { load(); }, []);

  const toggleCategory = (id: number) => {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q),
      );
    }
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.categoryId));
    }
    result = result.filter((p) => Number(p.price) <= maxPrice);
    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    if (sortBy === 'price-asc') result.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortBy === 'price-desc') result.sort((a, b) => Number(b.price) - Number(a.price));
    else result.sort((a, b) => b.id - a.id);

    return result;
  }, [products, search, selectedCategories, maxPrice, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSave = async (data: CreateProductDto) => {
    setError(null);
    try {
      if (editing) await productApi.update(editing.id, data);
      else await productApi.create(data);
      setModalOpen(false);
      setEditing(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this product?')) {
      await productApi.delete(id);
      load();
    }
  };

  return (
    <div className="min-h-screen bg-[#05070d]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex gap-8">
        {/* Sidebar filters */}
        <aside className="w-56 shrink-0 hidden md:block">
          <h2 className="text-white font-semibold mb-4">Filters</h2>

          <div className="mb-6">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Categories</p>
            <div className="space-y-2">
              {categories.map((c) => (
                <label key={c.id} className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(c.id)}
                    onChange={() => toggleCategory(c.id)}
                    className="accent-blue-600"
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs text-gray-500 uppercase font-semibold mb-2">
              Price Range <span className="text-gray-400 normal-case">$0 - ${maxPrice}</span>
            </p>
            <input
              type="range"
              min={0}
              max={2500}
              step={50}
              value={maxPrice}
              onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
              className="w-full accent-blue-600"
            />
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Availability</p>
            <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => { setInStockOnly(e.target.checked); setPage(1); }}
                className="accent-blue-600"
              />
              In Stock Only
            </label>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search products..."
                className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="popular">Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              {isAdmin && (
                <button
                  onClick={() => { setEditing(null); setError(null); setModalOpen(true); }}
                  className="flex items-center gap-1.5 bg-blue-600 text-white text-sm font-medium px-3.5 py-2 rounded-lg hover:bg-blue-500 transition"
                >
                  <Plus size={16} /> Add product
                </button>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-4">
            Showing {paginated.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-
            {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} results
          </p>

          <ProductGrid
            products={paginated}
            onEdit={(p) => { setEditing(p); setError(null); setModalOpen(true); }}
            onDelete={handleDelete}
          />

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center border border-gray-800 rounded-lg text-gray-400 disabled:opacity-40"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm ${
                    n === page ? 'bg-blue-600 text-white' : 'border border-gray-800 text-gray-400 hover:bg-gray-900'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 flex items-center justify-center border border-gray-800 rounded-lg text-gray-400 disabled:opacity-40"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>

      <ProductModal
        open={modalOpen}
        initial={editing}
        categories={categories}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        error={error}
      />
    </div>
  );
}