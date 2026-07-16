import { useState, useEffect, useCallback } from 'react';
import useProductStore from '../store/slices/productSlice';
import productApi from '../services/api/productApi';

const useProducts = () => {
  const {
    products,
    loading,
    error,
    total,
    totalPages,
    currentPage,
    filters,
    fetchProducts,
    setFilters,
    clearFilters,
  } = useProductStore();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // Load categories and brands
  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          productApi.getCategories(),
          productApi.getBrands(),
        ]);
        setCategories(catRes.data.categories || []);
        setBrands(brandRes.data.brands || []);
      } catch (error) {
        console.error('Failed to load filters:', error);
      }
    };
    loadFilters();
  }, []);

  const searchProducts = useCallback((searchTerm) => {
    setFilters({ search: searchTerm, page: 1 });
  }, [setFilters]);

  const getProduct = useCallback(async (id) => {
    try {
      const response = await productApi.getById(id);
      return response.data.product;
    } catch (error) {
      console.error('Failed to load product:', error);
      return null;
    }
  }, []);

  return {
    products,
    loading,
    error,
    total,
    totalPages,
    currentPage,
    filters,
    categories,
    brands,
    fetchProducts,
    setFilters,
    clearFilters,
    searchProducts,
    getProduct,
  };
};

export default useProducts;