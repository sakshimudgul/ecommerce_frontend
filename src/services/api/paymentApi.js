import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const paymentApi = {
  createIntent: (data) => api.post(ENDPOINTS.PAYMENTS.CREATE_INTENT, data),
  confirmPayment: (data) => api.post(ENDPOINTS.PAYMENTS.CONFIRM, data),
  createRazorpayOrder: (data) => api.post(ENDPOINTS.PAYMENTS.RAZORPAY_ORDER, data),
  verifyRazorpay: (data) => api.post(ENDPOINTS.PAYMENTS.RAZORPAY_VERIFY, data),
  getStatus: (paymentId) => api.get(ENDPOINTS.PAYMENTS.STATUS(paymentId)),
};

export default paymentApi;