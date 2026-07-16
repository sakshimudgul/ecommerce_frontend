import { create } from 'zustand';
import productApi from '../../services/api/productApi';

const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  total: 0,
  totalPages: 1,
  currentPage: 1,
  filters: {
    page: 1,
    limit: 12,
    category: 'all',
    brand: 'all',
    sort: 'createdAt',
    search: '',
    minPrice: '',
    maxPrice: '',
  },
  
  fetchProducts: async (filters = {}) => {
    set({ loading: true, error: null });
    try {
      const mergedFilters = { ...get().filters, ...filters };
      const response = await productApi.getAll(mergedFilters);
      set({
        products: response.data.products || [],
        total: response.data.total || 0,
        totalPages: response.data.totalPages || 1,
        currentPage: response.data.page || 1,
        loading: false,
        filters: mergedFilters,
      });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
  
  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
    get().fetchProducts();
  },
  
  clearFilters: () => {
    const defaultFilters = {
      page: 1,
      limit: 12,
      category: 'all',
      brand: 'all',
      sort: 'createdAt',
      search: '',
      minPrice: '',
      maxPrice: '',
    };
    set({ filters: defaultFilters });
    get().fetchProducts();
  },
  
  getProduct: async (id) => {
    try {
      const response = await productApi.getById(id);
      return response.data.product;
    } catch (error) {
      console.error('Get product error:', error);
      return null;
    }
  },
}));

export default useProductStore;