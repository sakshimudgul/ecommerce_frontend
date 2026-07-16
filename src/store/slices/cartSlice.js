import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import cartApi from '../../services/api/cartApi';
import toast from 'react-hot-toast';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,
      totalItems: 0,
      subtotal: 0,
      
      fetchCart: async () => {
        set({ isLoading: true });
        try {
          const response = await cartApi.getCart();
          const items = response.data.items || [];
          const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
          const subtotal = items.reduce((sum, item) => {
            const price = item.product.discount > 0 ? 
              item.product.price * (1 - item.product.discount / 100) : 
              item.product.price;
            return sum + (price * item.quantity);
          }, 0);
          set({ items, totalItems, subtotal: parseFloat(subtotal.toFixed(2)), isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          console.error('Fetch cart error:', error);
        }
      },
      
      addToCart: async (productId, quantity = 1) => {
        set({ isLoading: true });
        try {
          const response = await cartApi.addToCart({ productId, quantity });
          const items = response.data.items || [];
          const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
          const subtotal = items.reduce((sum, item) => {
            const price = item.product.discount > 0 ? 
              item.product.price * (1 - item.product.discount / 100) : 
              item.product.price;
            return sum + (price * item.quantity);
          }, 0);
          set({ items, totalItems, subtotal: parseFloat(subtotal.toFixed(2)), isLoading: false });
          toast.success('Added to cart!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          const message = error.response?.data?.message || 'Failed to add to cart';
          toast.error(message);
          return { success: false, error: message };
        }
      },
      
      updateQuantity: async (productId, quantity) => {
        try {
          if (quantity <= 0) {
            return await get().removeFromCart(productId);
          }
          const response = await cartApi.updateQuantity(productId, quantity);
          const items = response.data.items || [];
          const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
          const subtotal = items.reduce((sum, item) => {
            const price = item.product.discount > 0 ? 
              item.product.price * (1 - item.product.discount / 100) : 
              item.product.price;
            return sum + (price * item.quantity);
          }, 0);
          set({ items, totalItems, subtotal: parseFloat(subtotal.toFixed(2)) });
        } catch (error) {
          toast.error(error.response?.data?.message || 'Failed to update cart');
        }
      },
      
      removeFromCart: async (productId) => {
        try {
          const response = await cartApi.removeFromCart(productId);
          const items = response.data.items || [];
          const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
          const subtotal = items.reduce((sum, item) => {
            const price = item.product.discount > 0 ? 
              item.product.price * (1 - item.product.discount / 100) : 
              item.product.price;
            return sum + (price * item.quantity);
          }, 0);
          set({ items, totalItems, subtotal: parseFloat(subtotal.toFixed(2)) });
          toast.success('Removed from cart');
        } catch (error) {
          toast.error(error.response?.data?.message || 'Failed to remove from cart');
        }
      },
      
      clearCart: async () => {
        try {
          await cartApi.clearCart();
          set({ items: [], totalItems: 0, subtotal: 0 });
          toast.success('Cart cleared');
        } catch (error) {
          toast.error('Failed to clear cart');
        }
      },
      
      getTotalItems: () => {
        return get().totalItems;
      },
      
      getSubtotal: () => {
        return get().subtotal;
      },
    }),
    {
      name: 'cart-storage',
      getStorage: () => localStorage,
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export default useCartStore;