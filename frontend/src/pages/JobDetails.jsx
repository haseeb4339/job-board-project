
// ============================================
// src/pages/JobDetails.jsx
// ============================================
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobsApi } from '../api/jobs.api';
import { applicationsApi } from '../api/applications.api';
import { bookmarksApi } from '../api/bookmarks.api';
import { useAuth } from '../hooks/useAuth';
import SEOHead from '../components/seo/SEOHead';
import { JobPostingSchema } from '../components/seo/StructuredData';
import RelatedJobs from '../components/jobs/RelatedJobs';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import Modal from '../components/ui/Modal';
import { formatSalary, timeAgo, formatDate } from '../utils/formatters';
import { HiOutlineLocationMarker, HiOutlineClock, HiOutlineCurrencyDollar, HiOutlineBookmark, HiBookmark } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function JobDetails() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await jobsApi.getBySlug(slug);
        setJob(data.data.job);
        if (user) {
          const bm = await bookmarksApi.check(data.data.job._id);
          setBookmarked(bm.data.data.bookmarked);
        }
      } catch { /* handled by error state */ }
      finally { setLoading(false); }
    };
    fetchJob();
  }, [slug, user]);

  const handleBookmark = async () => {
    if (!user) return toast.error('Please log in to save jobs');
    const { data } = await bookmarksApi.toggle(job._id);
    setBookmarked(data.data.bookmarked);
    toast.success(data.message);
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      await applicationsApi.apply(job._id, { coverLetter });
      toast.success('Application submitted!');
      setShowApply(false);
      setCoverLetter('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    } finally { setApplying(false); }
  };

  if (loading) return <Spinner size="lg" className="min-h-screen" />;
  if (!job) return <p className="text-center py-20 text-gray-500">Job not found.</p>;

  return (
    <>
      <SEOHead
        title={`${job.title} at ${job.company?.name}`}
        description={job.description?.substring(0, 160)}
        canonical={`/jobs/${job.slug}`}
        ogType="article"
      />
      <JobPostingSchema job={job} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl border p-6 mb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              {job.company?.logo ? (
                <img src={job.company.logo} alt={job.company.name} className="w-16 h-16 rounded-xl object-cover" />
              ) : (
                <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-2xl">
                  {job.company?.name?.[0]}
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-600 mt-1">{job.company?.name}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-500">
                  {(job.location?.city || job.location?.remote) && (
                    <span className="flex items-center gap-1">
                      <HiOutlineLocationMarker className="w-4 h-4" />
                      {job.location.remote ? 'Remote' : `${job.location.city || ''}${job.location.state ? ', ' + job.location.state : ''}`}
                    </span>
                  )}
                  <span className="flex items-center gap-1"><HiOutlineClock className="w-4 h-4" />Posted {timeAgo(job.createdAt)}</span>
                  {job.salary?.min && (
                    <span className="flex items-center gap-1"><HiOutlineCurrencyDollar className="w-4 h-4" />{formatSalary(job.salary)}</span>
                  )}
                </div>
                <div className="flex gap-2 mt-3">
                  <Badge color="blue">{job.type}</Badge>
                  <Badge color="purple">{job.experienceLevel}</Badge>
                  {job.tags?.map((tag) => <Badge key={tag} color="gray">{tag}</Badge>)}
                </div>
              </div>
            </div>
            <button onClick={handleBookmark} className="text-gray-400 hover:text-primary-600 transition-colors">
              {bookmarked ? <HiBookmark className="w-6 h-6 text-primary-600" /> : <HiOutlineBookmark className="w-6 h-6" />}
            </button>
          </div>

          {user?.role === 'jobseeker' && (
            <Button className="mt-6 w-full sm:w-auto" size="lg" onClick={() => setShowApply(true)}>
              Apply Now
            </Button>
          )}
          {!user && (
            <Link to="/login">
              <Button className="mt-6" size="lg" variant="outline">Log in to Apply</Button>
            </Link>
          )}
        </div>

        {/* Description */}
        <article className="bg-white rounded-xl border p-6 space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h2>
            <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">{job.description}</div>
          </section>
          {job.requirements && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h2>
              <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">{job.requirements}</div>
            </section>
          )}
          {job.responsibilities && (
            <section>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Responsibilities</h2>
              <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">{job.responsibilities}</div>
            </section>
          )}
          {job.applicationDeadline && (
            <p className="text-sm text-gray-500">Application deadline: {formatDate(job.applicationDeadline)}</p>
          )}
        </article>

        <RelatedJobs slug={slug} />
      </div>

      {/* Apply Modal */}
      <Modal isOpen={showApply} onClose={() => setShowApply(false)} title={`Apply to ${job.title}`}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter (optional)</label>
            <textarea
              rows={6} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
              placeholder="Tell the employer why you're a great fit..."
            />
          </div>
          <Button onClick={handleApply} loading={applying} className="w-full">Submit Application</Button>
        </div>
      </Modal>
    </>
  );
}

