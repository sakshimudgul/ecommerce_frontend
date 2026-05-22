import api from './api';

const authService = {
  register: (name, email, password) => api.post('/auth/register', { name, email, password }).then(res => res.data),
  login: (email, password) => api.post('/auth/login', { email, password }).then(res => res.data),
  logout: () => api.post('/auth/logout').then(res => res.data),
  refreshToken: (refreshToken) => api.post('/auth/refresh', { refreshToken }).then(res => res.data),
  getProfile: () => api.get('/auth/profile').then(res => res.data),
};

export default authService;