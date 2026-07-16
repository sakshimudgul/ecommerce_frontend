import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import BrandForm from './BrandForm';
import BrandList from './BrandList';
import adminApi from '../../../services/api/adminApi';
import useToast from '../../../hooks/useToast';

const BrandManagement = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      const response = await adminApi.getBrands();
      setBrands(response.data.brands || []);
    } catch (error) {
      showError('Failed to load brands');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data) => {
    try {
      if (editingBrand) {
        await adminApi.updateBrand(editingBrand.id, data);
        showSuccess('Brand updated');
      } else {
        await adminApi.createBrand(data);
        showSuccess('Brand created');
      }
      setShowForm(false);
      setEditingBrand(null);
      loadBrands();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save brand');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this brand?')) return;
    try {
      await adminApi.deleteBrand(id);
      showSuccess('Brand deleted');
      loadBrands();
    } catch (error) {
      showError('Failed to delete brand');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Brands</h2>
        <button
          onClick={() => { setEditingBrand(null); setShowForm(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus /> Add Brand
        </button>
      </div>

      {showForm && (
        <BrandForm
          brand={editingBrand}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingBrand(null); }}
        />
      )}

      <BrandList brands={brands} loading={loading} onDelete={handleDelete} onEdit={setEditingBrand} />
    </div>
  );
};

export default BrandManagement;