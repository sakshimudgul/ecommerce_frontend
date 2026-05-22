import api from './api';

const orderService = {
  createOrder: (data) => api.post('/orders', data).then(res => res.data),
  getUserOrders: () => api.get('/orders').then(res => res.data),
  getOrderById: (id) => api.get(`/orders/${id}`).then(res => res.data),
  getAllOrders: (params) => api.get('/admin/orders', { params }).then(res => res.data),
  updateOrderStatus: (id, status) => api.put(`/admin/orders/${id}/status`, { status }).then(res => res.data),
};

export default orderService;