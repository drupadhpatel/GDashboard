import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
});

export const getStats = () => api.get('/api/stats').then(r => r.data);
export const getProfiles = () => api.get('/api/profiles').then(r => r.data);
export const createProfile = (data) => api.post('/api/profiles', data).then(r => r.data);
export const updateProfile = (id, data) => api.put(`/api/profiles/${id}`, data).then(r => r.data);
export const deleteProfile = (id) => api.delete(`/api/profiles/${id}`).then(r => r.status);

export default api;



