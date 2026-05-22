import { create } from 'zustand';
import orderService from '../services/orderService';
import toast from 'react-hot-toast';

const useOrderStore = create((set, get) => ({
  orders: [],
  currentOrder: null,
  loading: false,

  fetchOrders: async () => {
    set({ loading: true });
    try {
      const response = await orderService.getUserOrders();
      set({ orders: response.orders, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error('Failed to fetch orders');
    }
  },

  getOrderById: async (id) => {
    set({ loading: true });
    try {
      const response = await orderService.getOrderById(id);
      set({ currentOrder: response.order, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error('Failed to fetch order');
    }
  },
}));

export default useOrderStore;