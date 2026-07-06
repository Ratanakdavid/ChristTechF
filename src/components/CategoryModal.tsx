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

  const inputClass =
    'w-full border border-gray-800 rounded-lg px-3 py-2 text-sm text-white bg-gray-950 placeholder:text-gray-600 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-600';

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-gray-800 rounded-xl w-80 p-5">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-semibold text-white">{initial ? 'Edit category' : 'Add category'}</h2>
          <button onClick={onClose}><X size={18} className="text-gray-500" /></button>
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 mb-3">
            {error}
          </p>
        )}

        <label className="text-xs text-gray-500 block mb-1">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Laptops" className={inputClass} />

        <label className="text-xs text-gray-500 block mb-1">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" className={`${inputClass} min-h-[70px] mb-4`} />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3.5 py-1.5 text-sm rounded-lg border border-gray-700 text-gray-300">Cancel</button>
          <button onClick={() => onSave({ name, description })} className="px-3.5 py-1.5 text-sm rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition">Save</button>
        </div>
      </div>
    </div>
  );
}