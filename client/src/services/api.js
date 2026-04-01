import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  profile: () => api.get('/auth/profile')
};

export const disasterApi = {
  list: () => api.get('/disasters'),
  create: (payload) => api.post('/disasters', payload),
  update: (id, payload) => api.put(`/disasters/${id}`, payload),
  remove: (id) => api.delete(`/disasters/${id}`)
};

export const victimApi = {
  create: (payload) => api.post('/victims', payload),
  list: () => api.get('/victims'),
  myRequests: () => api.get('/victims/my'),
  updateStatus: (id, requestStatus) => api.patch(`/victims/${id}/status`, { requestStatus })
};

export const inventoryApi = {
  list: () => api.get('/inventory'),
  create: (payload) => api.post('/inventory', payload),
  update: (id, payload) => api.put(`/inventory/${id}`, payload),
  remove: (id) => api.delete(`/inventory/${id}`)
};

export const distributionApi = {
  list: () => api.get('/distributions'),
  create: (payload) => api.post('/distributions', payload),
  updateStatus: (id, status) => api.patch(`/distributions/${id}/status`, { status }),
  dashboardStats: () => api.get('/distributions/stats/dashboard')
};

export default api;
