// ============================================
// src/pages/MyApplications.jsx
// ============================================
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applicationsApi } from '../api/applications.api';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Spinner from '../components/ui/Spinner';
import Pagination from '../components/ui/Pagination';
import { formatDate, formatSalary } from '../utils/formatters';

const statusColors = { pending: 'yellow', reviewed: 'blue', shortlisted: 'green', rejected: 'red', hired: 'purple' };

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    applicationsApi.getMy({ page, limit: 10 })
      .then(({ data }) => { setApps(data.data.items); setPagination(data.data.pagination); })
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <Spinner size="lg" className="min-h-screen" />;

  return (
    <>
      <SEOHead title="My Applications" noIndex />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">My Applications</h1>
        {!apps.length ? (
          <Card className="p-10 text-center">
            <p className="text-gray-500">You haven't applied to any jobs yet.</p>
            <Link to="/jobs" className="text-primary-600 hover:underline text-sm mt-2 block">Browse Jobs</Link>
          </Card>
        ) : (
          <div className="space-y-4">
            {apps.map((app) => (
              <Card key={app._id} className="p-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <Link to={`/jobs/${app.job?.slug}`} className="font-semibold hover:text-primary-600">
                      {app.job?.title}
                    </Link>
                    <p className="text-sm text-gray-500">{app.job?.company?.name} &middot; Applied {formatDate(app.createdAt)}</p>
                  </div>
                  <Badge color={statusColors[app.status]}>{app.status}</Badge>
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>
    </>
  );
}
