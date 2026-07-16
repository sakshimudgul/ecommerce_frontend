import React, { useState, useEffect } from 'react';
import { FiPlus, FiSearch } from 'react-icons/fi';
import ProductTable from './ProductTable';
import ProductForm from './ProductForm';
import ProductFilters from './ProductFilters';
import BulkUpload from './BulkUpload';
import adminApi from '../../../services/api/adminApi';
import useToast from '../../../hooks/useToast';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [filters, setFilters] = useState({});
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsRes, categoriesRes, brandsRes] = await Promise.all([
        adminApi.getProducts(),
        adminApi.getCategories(),
        adminApi.getBrands(),
      ]);
      setProducts(productsRes.data.products || []);
      setCategories(categoriesRes.data.categories || []);
      setBrands(brandsRes.data.brands || []);
    } catch (error) {
      showError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (productData) => {
    try {
      if (editingProduct) {
        await adminApi.updateProduct(editingProduct.id, productData);
        showSuccess('Product updated');
      } else {
        await adminApi.createProduct(productData);
        showSuccess('Product created');
      }
      setShowForm(false);
      setEditingProduct(null);
      loadData();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save product');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await adminApi.deleteProduct(id);
      showSuccess('Product deleted');
      loadData();
    } catch (error) {
      showError('Failed to delete product');
    }
  };

  const handleBulkUpload = async (formData) => {
    try {
      await adminApi.bulkUploadProducts(formData);
      showSuccess('Products uploaded successfully');
      setShowBulkUpload(false);
      loadData();
    } catch (error) {
      showError(error.response?.data?.message || 'Upload failed');
    }
  };

  const filteredProducts = products.filter((p) => {
    let match = true;
    if (filters.search) {
      match = match && p.name.toLowerCase().includes(filters.search.toLowerCase());
    }
    if (filters.category) {
      match = match && p.categoryId === parseInt(filters.category);
    }
    if (filters.status) {
      match = match && (filters.status === 'active' ? p.isActive : !p.isActive);
    }
    return match;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Products</h2>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setShowBulkUpload(true)}
            className="btn-secondary flex items-center gap-2"
          >
            Bulk Upload
          </button>
          <button
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlus /> Add Product
          </button>
        </div>
      </div>

      <ProductFilters
        filters={filters}
        onFilterChange={(e) => setFilters({ ...filters, [e.target.name]: e.target.value })}
        onClear={() => setFilters({})}
      />

      <ProductTable
        products={filteredProducts}
        onEdit={(product) => { setEditingProduct(product); setShowForm(true); }}
        onDelete={handleDelete}
        loading={loading}
      />

      {showForm && (
        <ProductForm
          product={editingProduct}
          categories={categories}
          brands={brands}
          onSubmit={handleSave}
          onCancel={() => { setShowForm(false); setEditingProduct(null); }}
          loading={false}
        />
      )}

      {showBulkUpload && (
        <BulkUpload
          onUpload={handleBulkUpload}
          onCancel={() => setShowBulkUpload(false)}
        />
      )}
    </div>
  );
};

export default ProductManagement;