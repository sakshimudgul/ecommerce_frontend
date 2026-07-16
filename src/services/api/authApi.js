import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';

const authApi = {
  register: (userData) => api.post(ENDPOINTS.AUTH.REGISTER, userData),
  login: (credentials) => api.post(ENDPOINTS.AUTH.LOGIN, credentials),
  logout: () => api.post(ENDPOINTS.AUTH.LOGOUT),
  refresh: (refreshToken) => api.post(ENDPOINTS.AUTH.REFRESH, { refreshToken }),
  getProfile: () => api.get(ENDPOINTS.AUTH.PROFILE),
  updateProfile: (data) => api.put(ENDPOINTS.AUTH.PROFILE, data),
  changePassword: (data) => api.post(ENDPOINTS.AUTH.CHANGE_PASSWORD, data),
  forgotPassword: (email) => api.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email }),
  resetPassword: (data) => api.post(ENDPOINTS.AUTH.RESET_PASSWORD, data),
  googleLogin: (data) => api.post(ENDPOINTS.AUTH.GOOGLE_LOGIN, data),
};

export default authApi;