import { create } from 'zustand';
import wishlistApi from '../../services/api/wishlistApi';
import toast from 'react-hot-toast';

const useWishlistStore = create((set, get) => ({
  items: [],
  loading: false,
  
  fetchWishlist: async () => {
    set({ loading: true });
    try {
      const response = await wishlistApi.getWishlist();
      set({ items: response.data.items || [], loading: false });
    } catch (error) {
      set({ loading: false });
      console.error('Fetch wishlist error:', error);
    }
  },
  
  addToWishlist: async (productId) => {
    try {
      const response = await wishlistApi.addToWishlist(productId);
      const item = response.data.item;
      set({ items: [...get().items, item] });
      toast.success('Added to wishlist');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to wishlist');
      return { success: false };
    }
  },
  
  removeFromWishlist: async (productId) => {
    try {
      await wishlistApi.removeFromWishlist(productId);
      set({ items: get().items.filter(item => item.productId !== productId) });
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove from wishlist');
    }
  },
  
  moveToCart: async (productId) => {
    try {
      await wishlistApi.moveToCart(productId);
      set({ items: get().items.filter(item => item.productId !== productId) });
      toast.success('Moved to cart');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to move to cart');
      return { success: false };
    }
  },
  
  isInWishlist: (productId) => {
    return get().items.some(item => item.productId === productId);
  },
}));

export default useWishlistStore;