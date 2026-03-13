
// ============================================
// src/hooks/useJobs.js
// ============================================
import { useState, useEffect, useCallback } from 'react';
import { jobsApi } from '../api/jobs.api';

export const useJobs = (initialParams = {}) => {
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await jobsApi.getAll(params);
      setJobs(data.data.items);
      setPagination(data.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const updateParams = (newParams) => {
    setParams((prev) => ({ ...prev, ...newParams, page: newParams.page || 1 }));
  };

  return { jobs, pagination, loading, error, params, updateParams, refetch: fetchJobs };
};


