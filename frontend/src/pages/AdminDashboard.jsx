// ============================================
// src/pages/AdminDashboard.jsx
// ============================================
import { useState, useEffect } from 'react';
import { adminApi } from '../api/admin.api';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    Promise.all([adminApi.getStats(), adminApi.getUsers({ limit: 20 }), adminApi.getJobs({ limit: 20 })])
      .then(([s, u, j]) => {
        setStats(s.data.data.stats);
        setUsers(u.data.data.items);
        setJobs(j.data.data.items);
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleUser = async (id, isActive) => {
    await adminApi.updateUserStatus(id, !isActive);
    setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, isActive: !isActive } : u)));
    toast.success('User updated');
  };

  const moderateJob = async (id, status) => {
    await adminApi.moderateJob(id, status);
    setJobs((prev) => prev.map((j) => (j._id === id ? { ...j, status } : j)));
    toast.success('Job moderated');
  };

  if (loading) return <Spinner size="lg" className="min-h-screen" />;

  return (
    <>
      <SEOHead title="Admin Dashboard" noIndex />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Users', value: stats?.users },
            { label: 'Total Jobs', value: stats?.jobs },
            { label: 'Active Jobs', value: stats?.activeJobs },
            { label: 'Applications', value: stats?.applications },
          ].map((s) => (
            <Card key={s.label} className="p-5 text-center">
              <p className="text-2xl font-bold text-primary-600">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b mb-6">
          {['overview', 'users', 'jobs'].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`pb-3 px-1 text-sm font-medium capitalize ${tab === t ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500'}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'users' && (
          <div className="space-y-3">
            {users.map((u) => (
              <Card key={u._id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{u.name}</p>
                  <p className="text-sm text-gray-500">{u.email} &middot; <Badge color={u.role === 'admin' ? 'purple' : 'gray'}>{u.role}</Badge></p>
                </div>
                <Button size="sm" variant={u.isActive ? 'danger' : 'primary'} onClick={() => toggleUser(u._id, u.isActive)}>
                  {u.isActive ? 'Deactivate' : 'Activate'}
                </Button>
              </Card>
            ))}
          </div>
        )}

        {tab === 'jobs' && (
          <div className="space-y-3">
            {jobs.map((j) => (
              <Card key={j._id} className="p-4 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="font-medium">{j.title}</p>
                  <p className="text-sm text-gray-500">{j.employer?.name} &middot; <Badge color={j.status === 'active' ? 'green' : j.status === 'flagged' ? 'red' : 'gray'}>{j.status}</Badge></p>
                </div>
                <div className="flex gap-2">
                  {j.status !== 'active' && <Button size="sm" variant="primary" onClick={() => moderateJob(j._id, 'active')}>Approve</Button>}
                  {j.status !== 'flagged' && <Button size="sm" variant="danger" onClick={() => moderateJob(j._id, 'flagged')}>Flag</Button>}
                  {j.status !== 'closed' && <Button size="sm" variant="ghost" onClick={() => moderateJob(j._id, 'closed')}>Close</Button>}
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'overview' && (
          <p className="text-gray-500">Select "Users" or "Jobs" tabs to manage resources.</p>
        )}
      </div>
    </>
  );
}
