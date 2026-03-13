// ============================================
// src/api/bookmarks.api.js
// ============================================
import api from './axios.js';

export const bookmarksApi = {
  toggle: (jobId) => api.post(`/bookmarks/${jobId}`),
  getAll: (params) => api.get('/bookmarks', { params }),
  check: (jobId) => api.get(`/bookmarks/${jobId}/check`),
};
