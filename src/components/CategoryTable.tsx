'use client';

import { Pencil, Trash2, Plus } from 'lucide-react';
import { Category } from '@/types/category';

interface Props {
  categories: Category[];
  onAdd: () => void;
  onEdit: (c: Category) => void;
  onDelete: (id: number) => void;
}

const COLORS = [
  { bg: 'bg-blue-50', text: 'text-blue-600', ring: 'hover:ring-blue-200' },
  { bg: 'bg-orange-50', text: 'text-orange-600', ring: 'hover:ring-orange-200' },
  { bg: 'bg-emerald-50', text: 'text-emerald-600', ring: 'hover:ring-emerald-200' },
  { bg: 'bg-pink-50', text: 'text-pink-600', ring: 'hover:ring-pink-200' },
  { bg: 'bg-amber-50', text: 'text-amber-600', ring: 'hover:ring-amber-200' },
  { bg: 'bg-purple-50', text: 'text-purple-600', ring: 'hover:ring-purple-200' },
  { bg: 'bg-cyan-50', text: 'text-cyan-600', ring: 'hover:ring-cyan-200' },
];

export default function CategoryTable({ categories, onAdd, onEdit, onDelete }: Props) {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="rounded-2xl p-6 mb-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Categories</h1>
          <p className="text-sm text-white/80 mt-1">Manage your product categories</p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 bg-white text-gray-900 text-sm font-medium px-3.5 py-2 rounded-lg hover:bg-gray-50 transition shadow-sm"
        >
          <Plus size={16} /> Add category
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-16 text-gray-400 bg-white rounded-xl border border-gray-100">
          No categories yet — add your first one.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {categories.map((c, i) => {
            const color = COLORS[i % COLORS.length];
            return (
              <div
                key={c.id}
                className={`bg-white border border-gray-100 rounded-xl p-4 hover:ring-2 ${color.ring} transition`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`w-9 h-9 rounded-lg ${color.bg} ${color.text} flex items-center justify-center font-semibold text-sm shrink-0`}
                  >
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="font-medium text-gray-900">{c.name}</h3>
                </div>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {c.description || 'No description'}
                </p>
                <div className="flex justify-end gap-3">
                  <button onClick={() => onEdit(c)} className={`${color.text} hover:opacity-70`}>
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => onDelete(c.id)} className="text-red-400 hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}