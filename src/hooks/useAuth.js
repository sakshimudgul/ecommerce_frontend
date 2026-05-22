import { useEffect } from 'react';
import useAuthStore from '../store/authStore';

const useAuth = () => {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    login, 
    register, 
    logout, 
    refreshAccessToken 
  } = useAuthStore();

  // Auto refresh token when expired
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        refreshAccessToken();
      }, 14 * 60 * 1000); // Refresh every 14 minutes
      
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, refreshAccessToken]);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    refreshAccessToken,
    isAdmin: user?.role === 'admin',
  };
};

export default useAuth;