import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const categoryApi = {
  getAll: () => api.get(ENDPOINTS.CATEGORIES.ALL),
  getById: (id) => api.get(ENDPOINTS.CATEGORIES.DETAILS(id)),
  getProducts: (id, params) => api.get(ENDPOINTS.CATEGORIES.PRODUCTS(id), { params }),
};

export default categoryApi;