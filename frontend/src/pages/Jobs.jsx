// ============================================
// src/pages/Jobs.jsx
// ============================================
import { useSearchParams } from 'react-router-dom';
import { useJobs } from '../hooks/useJobs';
import SEOHead from '../components/seo/SEOHead';
import JobSearch from '../components/jobs/JobSearch';
import JobList from '../components/jobs/JobList';
import JobFilters from '../components/jobs/JobFilters';
import Pagination from '../components/ui/Pagination';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramsObj = Object.fromEntries(searchParams.entries());
  const { jobs, pagination, loading, error, params, updateParams } = useJobs(paramsObj);

  const handleSearch = (q) => {
    const newParams = { ...params, q, page: 1 };
    updateParams(newParams);
    setSearchParams(newParams);
  };

  const handleFilterChange = (newFilters) => {
    const merged = { ...params, ...newFilters, page: 1 };
    // Remove empty keys
    Object.keys(merged).forEach((k) => { if (!merged[k]) delete merged[k]; });
    updateParams(merged);
    setSearchParams(merged);
  };

  const handlePageChange = (page) => {
    const newParams = { ...params, page };
    updateParams(newParams);
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SEOHead
        title={params.q ? `Jobs: ${params.q}` : 'Browse Jobs'}
        description={`Browse ${pagination?.total || ''} job opportunities. Filter by type, location, salary, and more.`}
        canonical="/jobs"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Browse Jobs</h1>
          <JobSearch onSearch={handleSearch} initialValue={params.q || ''} />
          {pagination && (
            <p className="text-sm text-gray-500 mt-3">{pagination.total} jobs found</p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <JobFilters params={params} onChange={handleFilterChange} />
          </aside>
          <div className="lg:col-span-3">
            <JobList jobs={jobs} loading={loading} error={error} />
            <Pagination pagination={pagination} onPageChange={handlePageChange} />
          </div>
        </div>
      </div>
    </>
  );
}
