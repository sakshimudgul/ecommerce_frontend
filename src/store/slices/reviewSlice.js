import { create } from 'zustand';
import reviewApi from '../../services/api/reviewApi';
import toast from 'react-hot-toast';

const useReviewStore = create((set, get) => ({
  reviews: [],
  loading: false,
  total: 0,
  ratingStats: null,
  
  fetchReviews: async (productId, params = {}) => {
    set({ loading: true });
    try {
      const response = await reviewApi.getProductReviews(productId, params);
      set({
        reviews: response.data.reviews || [],
        total: response.data.total || 0,
        ratingStats: response.data.ratingStats || null,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
      console.error('Fetch reviews error:', error);
    }
  },
  
  addReview: async (data) => {
    try {
      const response = await reviewApi.create(data);
      toast.success('Review added successfully');
      return { success: true, review: response.data.review };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
      return { success: false };
    }
  },
  
  updateReview: async (id, data) => {
    try {
      const response = await reviewApi.update(id, data);
      toast.success('Review updated');
      return { success: true, review: response.data.review };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update review');
      return { success: false };
    }
  },
  
  deleteReview: async (id) => {
    try {
      await reviewApi.delete(id);
      toast.success('Review deleted');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete review');
      return { success: false };
    }
  },
  
  markHelpful: async (id) => {
    try {
      await reviewApi.markHelpful(id);
      toast.success('Marked as helpful');
      return { success: true };
    } catch (error) {
      toast.error('Failed to mark as helpful');
      return { success: false };
    }
  },
}));

export default useReviewStore;