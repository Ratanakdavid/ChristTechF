'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Product, CreateProductDto } from '@/types/product';
import { Category } from '@/types/category';

interface Props {
  open: boolean;
  initial?: Product | null;
  categories: Category[];
  onClose: () => void;
  onSave: (data: CreateProductDto) => void;
  error?: string | null;
}

export default function ProductModal({ open, initial, categories, onClose, onSave, error }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [rating, setRating] = useState('');
  const [reviewCount, setReviewCount] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');

  useEffect(() => {
    setName(initial?.name || '');
    setDescription(initial?.description || '');
    setPrice(initial ? String(initial.price) : '');
    setStock(initial ? String(initial.stock) : '');
    setImageUrl(initial?.imageUrl || '');
    setRating(initial?.rating ? String(initial.rating) : '');
    setReviewCount(initial?.reviewCount ? String(initial.reviewCount) : '');
    setCategoryId(initial?.categoryId || (categories[0]?.id ?? ''));
  }, [initial, open, categories]);

  if (!open) return null;

  const handleSubmit = () => {
    if (categoryId === '') return;
    onSave({
      name,
      description: description || undefined,
      price: Number(price),
      stock: Number(stock),
      imageUrl: imageUrl || undefined,
      categoryId: Number(categoryId),
      rating: rating ? Number(rating) : undefined,
      reviewCount: reviewCount ? Number(reviewCount) : undefined,
    });
  };

  const inputClass =
    'w-full border border-gray-800 rounded-lg px-3 py-2 text-sm text-white bg-gray-950 placeholder:text-gray-600 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-600';

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-md p-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-semibold text-white">{initial ? 'Edit product' : 'Add product'}</h2>
          <button onClick={onClose}><X size={18} className="text-gray-500" /></button>
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 mb-3">
            {error}
          </p>
        )}

        <label className="text-xs text-gray-500 block mb-1">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Logitech G Pro X Superlight" className={inputClass} />

        <label className="text-xs text-gray-500 block mb-1">Category</label>
        <select value={categoryId} onChange={(e) => setCategoryId(Number(e.target.value))} className={inputClass}>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Price ($)</label>
            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" className={inputClass} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Stock</label>
            <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="0" className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Rating (0-5, optional)</label>
            <input type="number" step="0.1" min="0" max="5" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="4.5" className={inputClass} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Review Count</label>
            <input type="number" value={reviewCount} onChange={(e) => setReviewCount(e.target.value)} placeholder="0" className={inputClass} />
          </div>
        </div>

        <label className="text-xs text-gray-500 block mb-1">Image URL</label>
        <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." className={inputClass} />

        <label className="text-xs text-gray-500 block mb-1">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" className={`${inputClass} min-h-[70px] mb-4`} />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3.5 py-1.5 text-sm rounded-lg border border-gray-700 text-gray-300">Cancel</button>
          <button onClick={handleSubmit} className="px-3.5 py-1.5 text-sm rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition">Save</button>
        </div>
      </div>
    </div>
  );
}