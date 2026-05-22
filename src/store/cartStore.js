import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      fetchCart: async () => {
        set({ isLoading: true });
        try {
          const response = await api.get('/cart');
          set({ items: response.data.items, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
        }
      },

      addToCart: async (productId, quantity = 1) => {
        set({ isLoading: true });
        try {
          const response = await api.post('/cart', { productId, quantity });
          set({ items: response.data.items, isLoading: false });
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          return { success: false, error: error.response?.data?.message };
        }
      },

      updateQuantity: async (productId, quantity) => {
        set({ isLoading: true });
        try {
          const response = await api.put(`/cart/${productId}`, { quantity });
          set({ items: response.data.items, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
        }
      },

      removeFromCart: async (productId) => {
        set({ isLoading: true });
        try {
          const response = await api.delete(`/cart/${productId}`);
          set({ items: response.data.items, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
        }
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      getTotalPrice: () => get().items.reduce((total, item) => total + (item.Product.price * item.quantity), 0),
    }),
    { name: 'cart-storage', getStorage: () => localStorage }
  )
);

export default useCartStore;