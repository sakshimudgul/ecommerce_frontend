import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const orderApi = {
  create: (data) => api.post(ENDPOINTS.ORDERS.CREATE, data),
  getAll: () => api.get(ENDPOINTS.ORDERS.ALL),
  getById: (id) => api.get(ENDPOINTS.ORDERS.DETAILS(id)),
  cancel: (id) => api.post(ENDPOINTS.ORDERS.CANCEL(id)),
  track: (orderNumber) => api.get(ENDPOINTS.ORDERS.TRACK(orderNumber)),
};

export default orderApi;