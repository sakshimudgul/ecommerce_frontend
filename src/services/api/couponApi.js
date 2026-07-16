import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const couponApi = {
  getAvailable: () => api.get(ENDPOINTS.COUPONS.AVAILABLE),
  validate: (data) => api.post(ENDPOINTS.COUPONS.VALIDATE, data),
};

export default couponApi;