
// ============================================
// src/pages/Dashboard.jsx
// ============================================
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { jobsApi } from '../api/jobs.api';
import { applicationsApi } from '../api/applications.api';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import Pagination from '../components/ui/Pagination';
import Modal from '../components/ui/Modal';
import { formatDate } from '../utils/formatters';
import toast from 'react-hot-toast';

const statusColors = { pending: 'yellow', reviewed: 'blue', shortlisted: 'green', rejected: 'red', hired: 'purple' };

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  // Applicant modal
  const [viewingJob, setViewingJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [appLoading, setAppLoading] = useState(false);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await jobsApi.getMyJobs({ page, limit: 10 });
      setJobs(data.data.items);
      setPagination(data.data.pagination);
    } catch { toast.error('Failed to load jobs'); }
    finally { setLoading(false); }
  }, [page]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this job? This cannot be undone.')) return;
    try {
      await jobsApi.delete(id);
      toast.success('Job deleted');
      fetchJobs();
    } catch { toast.error('Failed to delete'); }
  };

  const viewApplicants = async (jobId) => {
    setViewingJob(jobId);
    setAppLoading(true);
    try {
      const { data } = await applicationsApi.getForJob(jobId, { limit: 50 });
      setApplicants(data.data.items);
    } catch { toast.error('Failed to load applicants'); }
    finally { setAppLoading(false); }
  };

  const updateStatus = async (appId, status) => {
    try {
      await applicationsApi.updateStatus(appId, { status });
      toast.success('Status updated');
      viewApplicants(viewingJob); // refresh
    } catch { toast.error('Failed to update'); }
  };

  if (loading) return <Spinner size="lg" className="min-h-screen" />;

  return (
    <>
      <SEOHead title="Employer Dashboard" noIndex />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">My Job Listings</h1>
          <Link to="/post-job"><Button>Post New Job</Button></Link>
        </div>

        {!jobs.length ? (
          <Card className="p-10 text-center">
            <p className="text-gray-500 mb-4">You haven't posted any jobs yet.</p>
            <Link to="/post-job"><Button>Post Your First Job</Button></Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <Card key={job._id} className="p-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <Link to={`/jobs/${job.slug}`} className="font-semibold text-gray-900 hover:text-primary-600">{job.title}</Link>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <Badge color={job.status === 'active' ? 'green' : 'gray'}>{job.status}</Badge>
                      <span>{job.applicationCount} applicants</span>
                      <span>{job.viewCount} views</span>
                      <span>Posted {formatDate(job.createdAt)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => viewApplicants(job._id)}>Applicants</Button>
                    <Link to={`/edit-job/${job.slug}`}><Button size="sm" variant="secondary">Edit</Button></Link>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(job._id)}>Delete</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      {/* Applicants Modal */}
      <Modal isOpen={!!viewingJob} onClose={() => setViewingJob(null)} title="Applicants">
        {appLoading ? <Spinner /> : !applicants.length ? (
          <p className="text-gray-500 text-center py-6">No applicants yet.</p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {applicants.map((app) => (
              <div key={app._id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{app.applicant?.name}</p>
                    <p className="text-sm text-gray-500">{app.applicant?.email}</p>
                    {app.applicant?.profile?.title && <p className="text-sm text-gray-600">{app.applicant.profile.title}</p>}
                  </div>
                  <Badge color={statusColors[app.status]}>{app.status}</Badge>
                </div>
                {app.coverLetter && <p className="text-sm text-gray-600 mt-2 line-clamp-3">{app.coverLetter}</p>}
                <div className="flex gap-2 mt-3">
                  {['reviewed', 'shortlisted', 'rejected', 'hired'].map((s) => (
                    <Button key={s} size="sm" variant={app.status === s ? 'primary' : 'ghost'}
                      onClick={() => updateStatus(app._id, s)}>{s}</Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </>
  );
}
