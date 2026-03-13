// ============================================
// src/pages/PostJob.jsx
// ============================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobsApi } from '../api/jobs.api';
import SEOHead from '../components/seo/SEOHead';
import JobForm from '../components/jobs/JobForm';
import toast from 'react-hot-toast';

export default function PostJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      const { data: res } = await jobsApi.create(data);
      toast.success('Job posted!');
      navigate(`/jobs/${res.data.job.slug}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job');
    } finally { setLoading(false); }
  };

  return (
    <>
      <SEOHead title="Post a Job" canonical="/post-job" noIndex />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Post a New Job</h1>
        <div className="bg-white rounded-xl border p-6">
          <JobForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </>
  );
}
