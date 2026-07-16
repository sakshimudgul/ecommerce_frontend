import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authApi from '../../services/api/authApi';
import { setAccessToken, setRefreshToken, setUser, clearTokens } from '../../services/token';
import toast from 'react-hot-toast';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const response = await authApi.login({ email, password });
          const { user, accessToken, refreshToken } = response.data;
          setAccessToken(accessToken);
          setRefreshToken(refreshToken);
          setUser(user);
          set({ user, isAuthenticated: true, isLoading: false });
          toast.success('Welcome back!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          const message = error.response?.data?.message || 'Login failed';
          toast.error(message);
          return { success: false, error: message };
        }
      },
      
      register: async (userData) => {
        set({ isLoading: true });
        try {
          const response = await authApi.register(userData);
          const { user, accessToken, refreshToken } = response.data;
          setAccessToken(accessToken);
          setRefreshToken(refreshToken);
          setUser(user);
          set({ user, isAuthenticated: true, isLoading: false });
          toast.success('Registration successful!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          const message = error.response?.data?.message || 'Registration failed';
          toast.error(message);
          return { success: false, error: message };
        }
      },
      
      logout: async () => {
        try {
          await authApi.logout();
        } catch (error) {
          console.error('Logout error:', error);
        }
        clearTokens();
        set({ user: null, isAuthenticated: false });
        toast.success('Logged out');
      },
      
      getProfile: async () => {
        try {
          const response = await authApi.getProfile();
          const user = response.data.user;
          setUser(user);
          set({ user });
          return user;
        } catch (error) {
          console.error('Get profile error:', error);
          return null;
        }
      },
      
      updateProfile: async (data) => {
        try {
          const response = await authApi.updateProfile(data);
          const user = response.data.user;
          setUser(user);
          set({ user });
          toast.success('Profile updated');
          return { success: true };
        } catch (error) {
          toast.error(error.response?.data?.message || 'Update failed');
          return { success: false };
        }
      },
      
      changePassword: async (data) => {
        try {
          await authApi.changePassword(data);
          toast.success('Password changed successfully');
          return { success: true };
        } catch (error) {
          toast.error(error.response?.data?.message || 'Change password failed');
          return { success: false };
        }
      },
      
      forgotPassword: async (email) => {
        try {
          await authApi.forgotPassword(email);
          toast.success('Password reset email sent');
          return { success: true };
        } catch (error) {
          toast.error(error.response?.data?.message || 'Failed to send reset email');
          return { success: false };
        }
      },
      
      resetPassword: async (data) => {
        try {
          await authApi.resetPassword(data);
          toast.success('Password reset successfully');
          return { success: true };
        } catch (error) {
          toast.error(error.response?.data?.message || 'Reset failed');
          return { success: false };
        }
      },
      
      googleLogin: async (data) => {
        set({ isLoading: true });
        try {
          const response = await authApi.googleLogin(data);
          const { user, accessToken, refreshToken } = response.data;
          setAccessToken(accessToken);
          setRefreshToken(refreshToken);
          setUser(user);
          set({ user, isAuthenticated: true, isLoading: false });
          toast.success('Google login successful!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false });
          toast.error(error.response?.data?.message || 'Google login failed');
          return { success: false };
        }
      },
    }),
    {
      name: 'auth-storage',
      getStorage: () => localStorage,
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

export default useAuthStore;