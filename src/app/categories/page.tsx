'use client';

import { useState, useEffect } from 'react';
import CategoryTable from '@/components/CategoryTable';
import CategoryModal from '@/components/CategoryModal';
import { categoryApi } from '@/lib/api';
import { Category, CreateCategoryDto } from '@/types/category';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = async () => setCategories(await categoryApi.getAll());
  useEffect(() => { load(); }, []);

  const handleSave = async (data: CreateCategoryDto) => {
    setError(null);
    try {
      if (editing) await categoryApi.update(editing.id, data);
      else await categoryApi.create(data);
      setModalOpen(false);
      setEditing(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this category?')) {
      await categoryApi.delete(id);
      load();
    }
  };

  return (
    <>
      <CategoryTable
        categories={categories}
        onAdd={() => { setEditing(null); setError(null); setModalOpen(true); }}
        onEdit={(c) => { setEditing(c); setError(null); setModalOpen(true); }}
        onDelete={handleDelete}
      />
      <CategoryModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        error={error}
      />
    </>
  );
}