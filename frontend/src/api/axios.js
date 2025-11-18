import axios from 'axios';
import { STORAGE_KEY as AUTH_STORAGE_KEY } from '../constants/authStorageKey.js';

// Base Axios instance; Vite dev server proxies /api to backend
const api = axios.create({
  baseURL: '/api',
});

// Request interceptor to attach token
api.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch {
        // ignore malformed storage
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;


