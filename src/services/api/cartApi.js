import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const cartApi = {
  getCart: () => api.get(ENDPOINTS.CART.ALL),
  getCount: () => api.get(ENDPOINTS.CART.COUNT),
  addToCart: (data) => api.post(ENDPOINTS.CART.ADD, data),
  updateQuantity: (productId, quantity) => 
    api.put(ENDPOINTS.CART.UPDATE(productId), { quantity }),
  removeFromCart: (productId) => 
    api.delete(ENDPOINTS.CART.REMOVE(productId)),
  clearCart: () => api.delete(ENDPOINTS.CART.CLEAR),
};

export default cartApi;