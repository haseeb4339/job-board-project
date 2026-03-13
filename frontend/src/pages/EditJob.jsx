
// ============================================
// src/pages/EditJob.jsx
// ============================================
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobsApi } from '../api/jobs.api';
import SEOHead from '../components/seo/SEOHead';
import JobForm from '../components/jobs/JobForm';
import Spinner from '../components/ui/Spinner';
import toast from 'react-hot-toast';

export default function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    jobsApi.getBySlug(id).then(({ data }) => setJob(data.data.job)).catch(() => toast.error('Job not found')).finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      await jobsApi.update(job._id, data);
      toast.success('Job updated');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally { setSubmitting(false); }
  };

  if (loading) return <Spinner size="lg" className="min-h-screen" />;

  return (
    <>
      <SEOHead title="Edit Job" noIndex />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Job</h1>
        <div className="bg-white rounded-xl border p-6">
          <JobForm initialData={job} onSubmit={handleSubmit} loading={submitting} />
        </div>
      </div>
    </>
  );
}
