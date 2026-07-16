import { useEffect } from 'react';
import useAuthStore from '../store/slices/authSlice';

const useAuth = () => {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    login, 
    register, 
    logout, 
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    googleLogin,
  } = useAuthStore();

  // Auto refresh token when expired
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        // Refresh token logic
        console.log('Refreshing token...');
      }, 14 * 60 * 1000); // Refresh every 14 minutes
      
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    googleLogin,
  };
};

export default useAuth;