import axios from 'axios';
import { authService } from './firebase';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
});

// Attach Firebase token to every request
api.interceptors.request.use(async (config) => {
  const token = await authService.getIdToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authService.signOut();
    }
    return Promise.reject(error);
  }
);

export default api;
