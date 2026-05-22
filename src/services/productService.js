import api from './api';

const productService = {
  getAllProducts: (params) => api.get('/products', { params }).then(res => res.data),
  getProductById: (id) => api.get(`/products/${id}`).then(res => res.data),
  getCategories: () => api.get('/products/categories').then(res => res.data),
  createProduct: (data) => api.post('/admin/products', data).then(res => res.data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}`, data).then(res => res.data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`).then(res => res.data),
};

export default productService;