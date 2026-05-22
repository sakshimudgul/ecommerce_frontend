import { create } from 'zustand';
import productService from '../services/productService';

const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  totalPages: 1,
  currentPage: 1,
  filters: { page: 1, limit: 12, category: 'all', sort: 'createdAt' },

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const response = await productService.getAllProducts(get().filters);
      set({ products: response.products, totalPages: response.totalPages, currentPage: response.page, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
    get().fetchProducts();
  },
}));

export default useProductStore;