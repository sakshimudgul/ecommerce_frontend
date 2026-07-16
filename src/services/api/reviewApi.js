import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const reviewApi = {
  getProductReviews: (productId, params) => 
    api.get(ENDPOINTS.REVIEWS.PRODUCT(productId), { params }),
  create: (data) => api.post(ENDPOINTS.REVIEWS.CREATE, data),
  update: (id, data) => api.put(ENDPOINTS.REVIEWS.UPDATE(id), data),
  delete: (id) => api.delete(ENDPOINTS.REVIEWS.DELETE(id)),
  markHelpful: (id) => api.post(ENDPOINTS.REVIEWS.HELPFUL(id)),
  report: (id, data) => api.post(ENDPOINTS.REVIEWS.REPORT(id), data),
};

export default reviewApi;