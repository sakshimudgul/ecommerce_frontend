import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const brandApi = {
  getAll: () => api.get(ENDPOINTS.BRANDS.ALL),
  getById: (id) => api.get(ENDPOINTS.BRANDS.DETAILS(id)),
  getProducts: (id, params) => api.get(ENDPOINTS.BRANDS.PRODUCTS(id), { params }),
};

export default brandApi;