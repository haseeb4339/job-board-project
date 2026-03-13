// ============================================
// src/api/admin.api.js
// ============================================
import api from './axios.js';

export const adminApi = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (id, isActive) => api.patch(`/admin/users/${id}/status`, { isActive }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getJobs: (params) => api.get('/admin/jobs', { params }),
  moderateJob: (id, status) => api.patch(`/admin/jobs/${id}/moderate`, { status }),
};