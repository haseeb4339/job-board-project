
// ============================================
// src/pages/Profile.jsx
// ============================================
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import SEOHead from '../components/seo/SEOHead';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import toast from 'react-hot-toast';
import api from '../api/axios';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    profile: {
      title: user?.profile?.title || '',
      bio: user?.profile?.bio || '',
      location: user?.profile?.location || '',
      phone: user?.profile?.phone || '',
      website: user?.profile?.website || '',
      skills: user?.profile?.skills?.join(', ') || '',
      company: { ...user?.profile?.company },
    },
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        profile: {
          ...form.profile,
          skills: form.profile.skills.split(',').map((s) => s.trim()).filter(Boolean),
        },
      };
      const { data } = await api.put('/users/profile', payload);
      updateUser(data.data.user);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally { setLoading(false); }
  };

  const set = (path, value) => {
    const parts = path.split('.');
    setForm((prev) => {
      const copy = { ...prev };
      let current = copy;
      for (let i = 0; i < parts.length - 1; i++) {
        current[parts[i]] = { ...current[parts[i]] };
        current = current[parts[i]];
      }
      current[parts[parts.length - 1]] = value;
      return copy;
    });
  };

  return (
    <>
      <SEOHead title="Profile" noIndex />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">My Profile</h1>
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" value={form.name} onChange={(e) => set('name', e.target.value)} />
            <Input label="Professional Title" value={form.profile.title} onChange={(e) => set('profile.title', e.target.value)} placeholder="e.g. Senior Frontend Developer" />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
              <textarea rows={4} value={form.profile.bio} onChange={(e) => set('profile.bio', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
            </div>
            <Input label="Location" value={form.profile.location} onChange={(e) => set('profile.location', e.target.value)} />
            <Input label="Phone" value={form.profile.phone} onChange={(e) => set('profile.phone', e.target.value)} />
            <Input label="Website" value={form.profile.website} onChange={(e) => set('profile.website', e.target.value)} />
            <Input label="Skills (comma separated)" value={form.profile.skills} onChange={(e) => set('profile.skills', e.target.value)} placeholder="React, Node.js, Python" />

            {user?.role === 'employer' && (
              <fieldset className="border border-gray-200 rounded-lg p-4">
                <legend className="text-sm font-medium px-2">Company Info</legend>
                <div className="space-y-3">
                  <Input label="Company Name" value={form.profile.company?.name || ''} onChange={(e) => set('profile.company.name', e.target.value)} />
                  <Input label="Industry" value={form.profile.company?.industry || ''} onChange={(e) => set('profile.company.industry', e.target.value)} />
                  <Input label="Website" value={form.profile.company?.website || ''} onChange={(e) => set('profile.company.website', e.target.value)} />
                </div>
              </fieldset>
            )}

            <Button type="submit" loading={loading} className="w-full">Save Profile</Button>
          </form>
        </Card>
      </div>
    </>
  );
}



