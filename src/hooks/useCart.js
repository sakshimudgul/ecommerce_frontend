import { useEffect } from 'react';
import useCartStore from '../store/slices/cartSlice';
import useAuthStore from '../store/slices/authSlice';

const useCart = () => {
  const { 
    items, 
    isLoading, 
    totalItems, 
    subtotal, 
    fetchCart, 
    addToCart, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
  } = useCartStore();
  
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  return {
    items,
    isLoading,
    totalItems,
    subtotal,
    fetchCart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };
};

export default useCart;