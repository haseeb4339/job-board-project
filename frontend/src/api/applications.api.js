// ============================================
// src/api/applications.api.js
// ============================================
import api from './axios.js';

export const applicationsApi = {
  apply: (jobId, data) => api.post(`/applications/${jobId}/apply`, data),
  getMy: (params) => api.get('/applications/my', { params }),
  getForJob: (jobId, params) => api.get(`/applications/job/${jobId}`, { params }),
  updateStatus: (id, data) => api.patch(`/applications/${id}/status`, data),
};

