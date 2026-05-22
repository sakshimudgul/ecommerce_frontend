import { useState, useEffect, useCallback } from 'react';
import useProductStore from '../store/productStore';
import productService from '../services/productService';

const useProducts = (initialFilters = {}) => {
  const {
    products,
    loading,
    error,
    totalPages,
    currentPage,
    filters,
    setFilters,
    fetchProducts
  } = useProductStore();

  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await productService.getCategories();
        setCategories(res.categories);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    loadCategories();
  }, []);

  // Load featured products
  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const res = await productService.getAllProducts({ limit: 8 });
        setFeaturedProducts(res.products);
      } catch (err) {
        console.error('Failed to load featured products', err);
      }
    };
    loadFeatured();
  }, []);

  // Apply filters
  const applyFilters = useCallback((newFilters) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  }, [filters, setFilters]);

  // Change page
  const changePage = useCallback((page) => {
    setFilters({ ...filters, page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filters, setFilters]);

  // Search products
  const searchProducts = useCallback((searchTerm) => {
    setFilters({ ...filters, search: searchTerm, page: 1 });
  }, [filters, setFilters]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setFilters({
      page: 1,
      limit: 12,
      category: 'all',
      sort: 'createdAt',
      search: '',
      minPrice: '',
      maxPrice: ''
    });
  }, [setFilters]);

  // Get single product
  const getProduct = useCallback(async (id) => {
    try {
      const res = await productService.getProductById(id);
      return res.product;
    } catch (err) {
      console.error('Failed to load product', err);
      return null;
    }
  }, []);

  return {
    products,
    loading,
    error,
    totalPages,
    currentPage,
    filters,
    categories,
    featuredProducts,
    applyFilters,
    changePage,
    searchProducts,
    clearFilters,
    fetchProducts,
    getProduct,
  };
};

export default useProducts;