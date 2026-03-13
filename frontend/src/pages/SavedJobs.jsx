// ============================================
// src/pages/SavedJobs.jsx
// ============================================
import { useState, useEffect } from 'react';
import { bookmarksApi } from '../api/bookmarks.api';
import SEOHead from '../components/seo/SEOHead';
import JobCard from '../components/jobs/JobCard';
import Spinner from '../components/ui/Spinner';
import Pagination from '../components/ui/Pagination';

export default function SavedJobs() {
  const [bookmarks, setBookmarks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    bookmarksApi.getAll({ page, limit: 10 })
      .then(({ data }) => { setBookmarks(data.data.items); setPagination(data.data.pagination); })
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <Spinner size="lg" className="min-h-screen" />;

  return (
    <>
      <SEOHead title="Saved Jobs" noIndex />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Saved Jobs</h1>
        {!bookmarks.length ? (
          <p className="text-gray-500 text-center py-10">No saved jobs yet.</p>
        ) : (
          <div className="space-y-4">
            {bookmarks.map((bm) => bm.job && <JobCard key={bm._id} job={bm.job} />)}
          </div>
        )}
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>
    </>
  );
}

