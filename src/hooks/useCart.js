import { useEffect, useState } from 'react';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

const useCart = () => {
  const { 
    items, 
    isLoading, 
    fetchCart, 
    addToCart, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    getTotalItems,
    getTotalPrice
  } = useCartStore();
  
  const { isAuthenticated } = useAuthStore();
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  const handleAddToCart = async (productId, quantity = 1) => {
    setIsAdding(true);
    try {
      const result = await addToCart(productId, quantity);
      if (result.success) {
        toast.success('Added to cart!');
      } else {
        toast.error(result.error || 'Failed to add to cart');
      }
      return result;
    } finally {
      setIsAdding(false);
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      toast.success('Removed from cart');
    } else {
      await updateQuantity(productId, quantity);
    }
  };

  const handleRemoveItem = async (productId) => {
    await removeFromCart(productId);
    toast.success('Item removed');
  };

  return {
    items,
    isLoading,
    isAdding,
    totalItems: getTotalItems(),
    totalPrice: getTotalPrice(),
    addToCart: handleAddToCart,
    updateQuantity: handleUpdateQuantity,
    removeFromCart: handleRemoveItem,
    clearCart,
  };
};

export default useCart;