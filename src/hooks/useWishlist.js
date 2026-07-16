import { useEffect } from 'react';
import useWishlistStore from '../store/slices/wishlistSlice';

const useWishlist = () => {
  const {
    items,
    loading,
    fetchWishlist,
    addToWishlist,
    removeFromWishlist,
    moveToCart,
    isInWishlist,
  } = useWishlistStore();

  useEffect(() => {
    fetchWishlist();
  }, []);

  return {
    items,
    loading,
    fetchWishlist,
    addToWishlist,
    removeFromWishlist,
    moveToCart,
    isInWishlist,
  };
};

export default useWishlist;