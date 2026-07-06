'use client';

import { Pencil, Trash2, Plus } from 'lucide-react';
import { Category } from '@/types/category';
import { useAuth } from '@/context/AuthContext';

interface Props {
  categories: Category[];
  onAdd: () => void;
  onEdit: (c: Category) => void;
  onDelete: (id: number) => void;
}

const COLORS = [
  { bg: 'bg-blue-500/10', text: 'text-blue-400' },
  { bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
  { bg: 'bg-amber-500/10', text: 'text-amber-400' },
  { bg: 'bg-pink-500/10', text: 'text-pink-400' },
  { bg: 'bg-purple-500/10', text: 'text-purple-400' },
  { bg: 'bg-cyan-500/10', text: 'text-cyan-400' },
];

export default function CategoryTable({ categories, onAdd, onEdit, onDelete }: Props) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-[#05070d]">
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold text-white">Categories</h1>
            <p className="text-sm text-gray-500 mt-1">Browse our product categories</p>
          </div>
          {isAdmin && (
            <button onClick={onAdd} className="flex items-center gap-1.5 bg-blue-600 text-white text-sm font-medium px-3.5 py-2 rounded-lg hover:bg-blue-500 transition">
              <Plus size={16} /> Add category
            </button>
          )}
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-16 text-gray-500 bg-gray-900 rounded-xl border border-gray-800">
            No categories yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categories.map((c, i) => {
              const color = COLORS[i % COLORS.length];
              return (
                <div key={c.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-blue-600 transition">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-9 h-9 rounded-lg ${color.bg} ${color.text} flex items-center justify-center font-semibold text-sm shrink-0`}>
                      {c.name.charAt(0).toUpperCase()}
                    </div>
                    <h3 className="font-medium text-white">{c.name}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">{c.description || 'No description'}</p>
                  {isAdmin && (
                    <div className="flex justify-end gap-3">
                      <button onClick={() => onEdit(c)} className={`${color.text} hover:opacity-70`}>
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => onDelete(c.id)} className="text-red-400 hover:text-red-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}