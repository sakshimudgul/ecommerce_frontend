import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const wishlistApi = {
  getWishlist: () => api.get(ENDPOINTS.WISHLIST.ALL),
  addToWishlist: (productId) => api.post(ENDPOINTS.WISHLIST.ADD, { productId }),
  removeFromWishlist: (productId) => 
    api.delete(ENDPOINTS.WISHLIST.REMOVE(productId)),
  moveToCart: (productId) => 
    api.post(ENDPOINTS.WISHLIST.MOVE_TO_CART(productId)),
};

export default wishlistApi;