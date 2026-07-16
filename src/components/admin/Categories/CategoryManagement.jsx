import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import CategoryForm from './CategoryForm';
import CategoryList from './CategoryList';
import adminApi from '../../../services/api/adminApi';
import useToast from '../../../hooks/useToast';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await adminApi.getCategories();
      setCategories(response.data.categories || []);
    } catch (error) {
      showError('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data) => {
    try {
      if (editingCategory) {
        await adminApi.updateCategory(editingCategory.id, data);
        showSuccess('Category updated');
      } else {
        await adminApi.createCategory(data);
        showSuccess('Category created');
      }
      setShowForm(false);
      setEditingCategory(null);
      loadCategories();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save category');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      await adminApi.deleteCategory(id);
      showSuccess('Category deleted');
      loadCategories();
    } catch (error) {
      showError('Failed to delete category');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Categories</h2>
        <button
          onClick={() => { setEditingCategory(null); setShowForm(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus /> Add Category
        </button>
      </div>

      {showForm && (
        <CategoryForm
          category={editingCategory}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingCategory(null); }}
        />
      )}

      <CategoryList categories={categories} loading={loading} onDelete={handleDelete} onEdit={setEditingCategory} />
    </div>
  );
};

export default CategoryManagement;