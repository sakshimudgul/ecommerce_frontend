import { getAccessToken, getUser, clearTokens, setUser, setAccessToken, setRefreshToken } from './token';
import authApi from './api/authApi';

export const login = async (email, password) => {
  try {
    const response = await authApi.login({ email, password });
    const { user, accessToken, refreshToken } = response.data;
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    setUser(user);
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.response?.data?.message || 'Login failed' };
  }
};

export const register = async (userData) => {
  try {
    const response = await authApi.register(userData);
    const { user, accessToken, refreshToken } = response.data;
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    setUser(user);
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.response?.data?.message || 'Registration failed' };
  }
};

export const logout = () => {
  clearTokens();
};

export const getCurrentUser = () => {
  return getUser();
};

export const isLoggedIn = () => {
  return !!getAccessToken();
};