export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    GOOGLE_LOGIN: '/auth/google-login',
  },
  
  // Products
  PRODUCTS: {
    ALL: '/products',
    DETAILS: (id) => `/products/${id}`,
    FEATURED: '/products/featured',
    BESTSELLERS: '/products/bestsellers',
    SEARCH: '/products/search',
    CATEGORIES: '/products/categories',
    BRANDS: '/products/brands',
    RELATED: (id) => `/products/related/${id}`,
  },
  
  // Categories
  CATEGORIES: {
    ALL: '/categories',
    DETAILS: (id) => `/categories/${id}`,
    PRODUCTS: (id) => `/categories/${id}/products`,
  },
  
  // Brands
  BRANDS: {
    ALL: '/brands',
    DETAILS: (id) => `/brands/${id}`,
    PRODUCTS: (id) => `/brands/${id}/products`,
  },
  
  // Cart
  CART: {
    ALL: '/cart',
    COUNT: '/cart/count',
    ADD: '/cart',
    UPDATE: (productId) => `/cart/${productId}`,
    REMOVE: (productId) => `/cart/${productId}`,
    CLEAR: '/cart',
  },
  
  // Wishlist
  WISHLIST: {
    ALL: '/wishlist',
    ADD: '/wishlist',
    REMOVE: (productId) => `/wishlist/${productId}`,
    MOVE_TO_CART: (productId) => `/wishlist/move-to-cart/${productId}`,
  },
  
  // Orders
  ORDERS: {
    CREATE: '/orders',
    ALL: '/orders',
    DETAILS: (id) => `/orders/${id}`,
    CANCEL: (id) => `/orders/${id}/cancel`,
    TRACK: (orderNumber) => `/orders/track/${orderNumber}`,
  },
  
  // Reviews
  REVIEWS: {
    PRODUCT: (productId) => `/reviews/product/${productId}`,
    CREATE: '/reviews',
    UPDATE: (id) => `/reviews/${id}`,
    DELETE: (id) => `/reviews/${id}`,
    HELPFUL: (id) => `/reviews/${id}/helpful`,
    REPORT: (id) => `/reviews/${id}/report`,
  },
  
  // Coupons
  COUPONS: {
    AVAILABLE: '/coupons/available',
    VALIDATE: '/coupons/validate',
  },
  
  // Payments
  PAYMENTS: {
    CREATE_INTENT: '/payments/create-intent',
    CONFIRM: '/payments/confirm',
    RAZORPAY_ORDER: '/payments/razorpay/order',
    RAZORPAY_VERIFY: '/payments/razorpay/verify',
    STATUS: (paymentId) => `/payments/status/${paymentId}`,
  },
  
  // Admin
  ADMIN: {
    STATS: '/admin/stats',
    ANALYTICS: '/admin/analytics',
    USERS: '/admin/users',
    USER_ROLE: (id) => `/admin/users/${id}/role`,
    USER_BLOCK: (id) => `/admin/users/${id}/block`,
    USER_DELETE: (id) => `/admin/users/${id}`,
    PRODUCTS: '/admin/products',
    PRODUCT: (id) => `/admin/products/${id}`,
    CATEGORIES: '/admin/categories',
    CATEGORY: (id) => `/admin/categories/${id}`,
    BRANDS: '/admin/brands',
    BRAND: (id) => `/admin/brands/${id}`,
    ORDERS: '/admin/orders',
    ORDER_STATUS: (id) => `/admin/orders/${id}/status`,
    ORDER_CANCEL: (id) => `/admin/orders/${id}/cancel`,
    COUPONS: '/admin/coupons',
    COUPON: (id) => `/admin/coupons/${id}`,
  },
};