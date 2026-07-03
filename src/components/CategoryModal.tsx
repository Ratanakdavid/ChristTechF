'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Category, CreateCategoryDto } from '@/types/category';

interface Props {
  open: boolean;
  initial?: Category | null;
  onClose: () => void;
  onSave: (data: CreateCategoryDto) => void;
  error?: string | null;
}

export default function CategoryModal({ open, initial, onClose, onSave, error }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    setName(initial?.name || '');
    setDescription(initial?.description || '');
  }, [initial, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-80 p-5">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-semibold text-gray-900">{initial ? 'Edit category' : 'Add category'}</h2>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-3">
            {error}
          </p>
        )}

        <label className="text-xs text-black block mb-1">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Laptops"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-gray-900/10 text-black"
        />

        <label className="text-xs text-gray-500 block mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mb-4 min-h-[70px] focus:outline-none focus:ring-2 focus:ring-gray-900/10 text-black"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3.5 py-1.5 text-sm rounded-lg border border-gray-200">
            Cancel
          </button>
          <button
            onClick={() => onSave({ name, description })}
            className="px-3.5 py-1.5 text-sm rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:opacity-90 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}