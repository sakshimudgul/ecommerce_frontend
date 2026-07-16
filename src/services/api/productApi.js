import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const productApi = {
  getAll: (params) => api.get(ENDPOINTS.PRODUCTS.ALL, { params }),
  getById: (id) => api.get(ENDPOINTS.PRODUCTS.DETAILS(id)),
  getFeatured: () => api.get(ENDPOINTS.PRODUCTS.FEATURED),
  getBestSellers: () => api.get(ENDPOINTS.PRODUCTS.BESTSELLERS),
  search: (params) => api.get(ENDPOINTS.PRODUCTS.SEARCH, { params }),
  getCategories: () => api.get(ENDPOINTS.PRODUCTS.CATEGORIES),
  getBrands: () => api.get(ENDPOINTS.PRODUCTS.BRANDS),
  getRelated: (id) => api.get(ENDPOINTS.PRODUCTS.RELATED(id)),
};

export default productApi;