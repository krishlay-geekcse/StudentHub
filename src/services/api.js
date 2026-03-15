import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const serviceAPI = {
  // Create a new service
  create: async (formData) => {
    const response = await api.post('/services', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Get all services
  getAll: async (params = {}) => {
    const response = await api.get('/services', { params });
    return response.data;
  },

  // Get services by category
  getByCategory: async (category, params = {}) => {
    const response = await api.get(`/services/category/${category}`, { params });
    return response.data;
  },

  // Get single service
  getById: async (id) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  // Update service
  update: async (id, data) => {
    const response = await api.put(`/services/${id}`, data);
    return response.data;
  },

  // Delete service
  delete: async (id) => {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  },
};

export default api;
