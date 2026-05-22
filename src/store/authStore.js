import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authService from '../services/authService';
import toast from 'react-hot-toast';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const response = await authService.login(email, password);
          set({ user: response.user, accessToken: response.accessToken, refreshToken: response.refreshToken, isAuthenticated: true, isLoading: false });
          toast.success('Welcome back!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          toast.error(error.response?.data?.message || 'Login failed');
          return { success: false };
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true });
        try {
          const response = await authService.register(name, email, password);
          set({ user: response.user, accessToken: response.accessToken, refreshToken: response.refreshToken, isAuthenticated: true, isLoading: false });
          toast.success('Registration successful!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          toast.error(error.response?.data?.message || 'Registration failed');
          return { success: false };
        }
      },

      logout: async () => {
        await authService.logout();
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
        localStorage.removeItem('auth-storage');
        toast.success('Logged out');
      },

      refreshAccessToken: async () => {
        const { refreshToken } = get();
        if (!refreshToken) return null;
        try {
          const response = await authService.refreshToken(refreshToken);
          set({ accessToken: response.accessToken, refreshToken: response.refreshToken });
          return response.accessToken;
        } catch (error) {
          set({ isAuthenticated: false, user: null, accessToken: null, refreshToken: null });
          return null;
        }
      },
    }),
    { name: 'auth-storage', getStorage: () => localStorage }
  )
);

export default useAuthStore;