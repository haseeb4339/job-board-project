
// ============================================
// src/components/jobs/JobList.jsx
// ============================================
import JobCard from './JobCard';
import Spinner from '../ui/Spinner';

export default function JobList({ jobs, loading, error }) {
  if (loading) return <Spinner size="lg" className="py-20" />;
  if (error) return <p className="text-center text-red-600 py-10">{error}</p>;
  if (!jobs?.length) return <p className="text-center text-gray-500 py-10">No jobs found. Try adjusting your filters.</p>;

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
  );
}

