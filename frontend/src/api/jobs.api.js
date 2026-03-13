// ============================================
// src/api/jobs.api.js
// ============================================
import api from './axios.js';

export const jobsApi = {
  getAll: (params) => api.get('/jobs', { params }),
  getBySlug: (slug) => api.get(`/jobs/${slug}`),
  getRelated: (slug) => api.get(`/jobs/${slug}/related`),
  create: (data) => api.post('/jobs', data),
  update: (id, data) => api.put(`/jobs/${id}`, data),
  delete: (id) => api.delete(`/jobs/${id}`),
  getMyJobs: (params) => api.get('/jobs/employer/my-jobs', { params }),
};

