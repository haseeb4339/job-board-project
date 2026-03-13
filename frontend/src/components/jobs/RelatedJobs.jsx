// ============================================
// src/components/jobs/RelatedJobs.jsx
// ============================================
import { useState, useEffect } from 'react';
import { jobsApi } from '../../api/jobs.api';
import JobCard from './JobCard';

export default function RelatedJobs({ slug }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (!slug) return;
    jobsApi.getRelated(slug).then(({ data }) => setJobs(data.data.jobs)).catch(() => {});
  }, [slug]);

  if (!jobs.length) return null;

  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Related Jobs</h2>
      <div className="space-y-4">
        {jobs.map((job) => <JobCard key={job._id} job={job} />)}
      </div>
    </section>
  );
}
