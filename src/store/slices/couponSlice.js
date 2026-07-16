import { create } from 'zustand';
import couponApi from '../../services/api/couponApi';
import toast from 'react-hot-toast';

const useCouponStore = create((set, get) => ({
  coupons: [],
  appliedCoupon: null,
  discount: 0,
  loading: false,
  
  getAvailableCoupons: async () => {
    set({ loading: true });
    try {
      const response = await couponApi.getAvailable();
      set({ coupons: response.data.coupons || [], loading: false });
    } catch (error) {
      set({ loading: false });
      console.error('Get coupons error:', error);
    }
  },
  
  validateCoupon: async (code, subtotal) => {
    set({ loading: true });
    try {
      const response = await couponApi.validate({ code, subtotal });
      const { coupon, discount } = response.data;
      set({ 
        appliedCoupon: coupon, 
        discount: discount || 0, 
        loading: false 
      });
      toast.success(`Coupon applied! You saved $${discount || 0}`);
      return { success: true, discount };
    } catch (error) {
      set({ loading: false });
      const message = error.response?.data?.message || 'Invalid coupon';
      toast.error(message);
      return { success: false, error: message };
    }
  },
  
  removeCoupon: () => {
    set({ appliedCoupon: null, discount: 0 });
    toast.info('Coupon removed');
  },
}));

export default useCouponStore;