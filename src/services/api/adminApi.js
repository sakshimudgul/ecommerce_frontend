import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const adminApi = {
  // Dashboard
  getStats: () => api.get(ENDPOINTS.ADMIN.STATS),
  getAnalytics: (params) => api.get(ENDPOINTS.ADMIN.ANALYTICS, { params }),
  
  // Users
  getUsers: (params) => api.get(ENDPOINTS.ADMIN.USERS, { params }),
  updateUserRole: (id, role) => api.put(ENDPOINTS.ADMIN.USER_ROLE(id), { role }),
  blockUser: (id) => api.put(ENDPOINTS.ADMIN.USER_BLOCK(id)),
  deleteUser: (id) => api.delete(ENDPOINTS.ADMIN.USER_DELETE(id)),
  
  // Products
  createProduct: (data) => api.post(ENDPOINTS.ADMIN.PRODUCTS, data),
  updateProduct: (id, data) => api.put(ENDPOINTS.ADMIN.PRODUCT(id), data),
  deleteProduct: (id) => api.delete(ENDPOINTS.ADMIN.PRODUCT(id)),
  
  // Categories
  createCategory: (data) => api.post(ENDPOINTS.ADMIN.CATEGORIES, data),
  updateCategory: (id, data) => api.put(ENDPOINTS.ADMIN.CATEGORY(id), data),
  deleteCategory: (id) => api.delete(ENDPOINTS.ADMIN.CATEGORY(id)),
  
  // Brands
  createBrand: (data) => api.post(ENDPOINTS.ADMIN.BRANDS, data),
  updateBrand: (id, data) => api.put(ENDPOINTS.ADMIN.BRAND(id), data),
  deleteBrand: (id) => api.delete(ENDPOINTS.ADMIN.BRAND(id)),
  
  // Orders
  getOrders: (params) => api.get(ENDPOINTS.ADMIN.ORDERS, { params }),
  updateOrderStatus: (id, status) => 
    api.put(ENDPOINTS.ADMIN.ORDER_STATUS(id), { status }),
  cancelOrder: (id) => api.post(ENDPOINTS.ADMIN.ORDER_CANCEL(id)),
  
  // Coupons
  createCoupon: (data) => api.post(ENDPOINTS.ADMIN.COUPONS, data),
  updateCoupon: (id, data) => api.put(ENDPOINTS.ADMIN.COUPON(id), data),
  deleteCoupon: (id) => api.delete(ENDPOINTS.ADMIN.COUPON(id)),
};

export default adminApi;