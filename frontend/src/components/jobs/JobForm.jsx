
// ============================================
// src/components/jobs/JobForm.jsx
// ============================================
import { useState } from 'react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { JOB_TYPES, EXPERIENCE_LEVELS } from '../../utils/constants';

const initialState = {
  title: '', description: '', requirements: '', responsibilities: '',
  type: 'full-time', experienceLevel: 'mid',
  location: { city: '', state: '', country: '', remote: false },
  salary: { min: '', max: '', currency: 'USD', period: 'yearly' },
  tags: '', applicationDeadline: '',
};

export default function JobForm({ initialData, onSubmit, loading }) {
  const [form, setForm] = useState(initialData ? {
    ...initialData,
    tags: initialData.tags?.join(', ') || '',
    salary: { ...initialState.salary, ...initialData.salary },
    location: { ...initialState.location, ...initialData.location },
  } : initialState);
  const [errors, setErrors] = useState({});

  const set = (path, value) => {
    setForm((prev) => {
      const parts = path.split('.');
      if (parts.length === 1) return { ...prev, [path]: value };
      const obj = { ...prev[parts[0]], [parts[1]]: value };
      return { ...prev, [parts[0]]: obj };
    });
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.description.trim()) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      salary: {
        ...form.salary,
        min: form.salary.min ? Number(form.salary.min) : undefined,
        max: form.salary.max ? Number(form.salary.max) : undefined,
      },
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input label="Job Title *" value={form.title} onChange={(e) => set('title', e.target.value)} error={errors.title} />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
        <textarea
          rows={6} value={form.description} onChange={(e) => set('description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
        />
        {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Requirements</label>
        <textarea rows={4} value={form.requirements} onChange={(e) => set('requirements', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Responsibilities</label>
        <textarea rows={4} value={form.responsibilities} onChange={(e) => set('responsibilities', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select label="Job Type" value={form.type} onChange={(e) => set('type', e.target.value)} options={JOB_TYPES} />
        <Select label="Experience Level" value={form.experienceLevel} onChange={(e) => set('experienceLevel', e.target.value)} options={EXPERIENCE_LEVELS} />
      </div>

      <fieldset className="border border-gray-200 rounded-lg p-4">
        <legend className="text-sm font-medium text-gray-700 px-2">Location</legend>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="City" value={form.location.city} onChange={(e) => set('location.city', e.target.value)} />
          <Input label="State" value={form.location.state} onChange={(e) => set('location.state', e.target.value)} />
          <Input label="Country" value={form.location.country} onChange={(e) => set('location.country', e.target.value)} />
        </div>
        <label className="flex items-center gap-2 mt-3 text-sm cursor-pointer">
          <input type="checkbox" checked={form.location.remote} onChange={(e) => set('location.remote', e.target.checked)}
            className="rounded border-gray-300 text-primary-600"
          />
          Remote position
        </label>
      </fieldset>

      <fieldset className="border border-gray-200 rounded-lg p-4">
        <legend className="text-sm font-medium text-gray-700 px-2">Salary</legend>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Input label="Min" type="number" value={form.salary.min} onChange={(e) => set('salary.min', e.target.value)} />
          <Input label="Max" type="number" value={form.salary.max} onChange={(e) => set('salary.max', e.target.value)} />
          <Input label="Currency" value={form.salary.currency} onChange={(e) => set('salary.currency', e.target.value)} />
          <Select label="Period" value={form.salary.period} onChange={(e) => set('salary.period', e.target.value)}
            options={[{ value: 'yearly', label: 'Yearly' }, { value: 'monthly', label: 'Monthly' }, { value: 'hourly', label: 'Hourly' }]}
          />
        </div>
      </fieldset>

      <Input label="Tags (comma separated)" value={form.tags} onChange={(e) => set('tags', e.target.value)} placeholder="React, Node.js, Remote" />
      <Input label="Application Deadline" type="date" value={form.applicationDeadline?.split('T')[0] || ''} onChange={(e) => set('applicationDeadline', e.target.value)} />

      <Button type="submit" loading={loading} size="lg" className="w-full">
        {initialData ? 'Update Job' : 'Post Job'}
      </Button>
    </form>
  );
}