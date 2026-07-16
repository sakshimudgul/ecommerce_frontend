import { create } from 'zustand';
import adminApi from '../../services/api/adminApi';
import toast from 'react-hot-toast';

const useAdminStore = create((set, get) => ({
  stats: null,
  analytics: null,
  users: [],
  orders: [],
  loading: false,
  total: 0,
  
  getStats: async () => {
    try {
      const response = await adminApi.getStats();
      set({ stats: response.data.stats });
      return response.data.stats;
    } catch (error) {
      console.error('Get stats error:', error);
      return null;
    }
  },
  
  getAnalytics: async (params) => {
    try {
      const response = await adminApi.getAnalytics(params);
      set({ analytics: response.data.analytics });
      return response.data.analytics;
    } catch (error) {
      console.error('Get analytics error:', error);
      return null;
    }
  },
  
  getUsers: async (params = {}) => {
    set({ loading: true });
    try {
      const response = await adminApi.getUsers(params);
      set({ users: response.data.users || [], total: response.data.total || 0, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error('Failed to fetch users');
    }
  },
  
  updateUserRole: async (id, role) => {
    try {
      await adminApi.updateUserRole(id, role);
      toast.success('User role updated');
      await get().getUsers();
    } catch (error) {
      toast.error('Failed to update role');
    }
  },
  
  blockUser: async (id) => {
    try {
      await adminApi.blockUser(id);
      toast.success('User status updated');
      await get().getUsers();
    } catch (error) {
      toast.error('Failed to update user');
    }
  },
  
  deleteUser: async (id) => {
    try {
      await adminApi.deleteUser(id);
      toast.success('User deleted');
      await get().getUsers();
    } catch (error) {
      toast.error('Failed to delete user');
    }
  },
  
  getOrders: async (params = {}) => {
    set({ loading: true });
    try {
      const response = await adminApi.getOrders(params);
      set({ orders: response.data.orders || [], total: response.data.total || 0, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error('Failed to fetch orders');
    }
  },
  
  updateOrderStatus: async (id, status) => {
    try {
      await adminApi.updateOrderStatus(id, status);
      toast.success('Order status updated');
      await get().getOrders();
    } catch (error) {
      toast.error('Failed to update status');
    }
  },
}));

export default useAdminStore;