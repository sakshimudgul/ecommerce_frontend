import { create } from 'zustand';
import orderApi from '../../services/api/orderApi';
import toast from 'react-hot-toast';

const useOrderStore = create((set, get) => ({
  orders: [],
  currentOrder: null,
  loading: false,
  total: 0,
  
  fetchOrders: async (status) => {
    set({ loading: true });
    try {
      const params = status ? { status } : {};
      const response = await orderApi.getAll(params);
      set({ 
        orders: response.data.orders || [], 
        total: response.data.total || 0,
        loading: false 
      });
    } catch (error) {
      set({ loading: false });
      toast.error('Failed to fetch orders');
    }
  },
  
  getOrderById: async (id) => {
    set({ loading: true });
    try {
      const response = await orderApi.getById(id);
      set({ currentOrder: response.data.order, loading: false });
      return response.data.order;
    } catch (error) {
      set({ loading: false });
      toast.error('Failed to fetch order details');
      return null;
    }
  },
  
  createOrder: async (orderData) => {
    set({ loading: true });
    try {
      const response = await orderApi.create(orderData);
      set({ loading: false });
      toast.success('Order placed successfully!');
      return { success: true, order: response.data.order };
    } catch (error) {
      set({ loading: false });
      const message = error.response?.data?.message || 'Failed to place order';
      toast.error(message);
      return { success: false, error: message };
    }
  },
  
  cancelOrder: async (id) => {
    try {
      await orderApi.cancel(id);
      toast.success('Order cancelled');
      await get().fetchOrders();
      if (get().currentOrder?.id === id) {
        await get().getOrderById(id);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel order');
    }
  },
}));

export default useOrderStore;