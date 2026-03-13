
// ============================================
// src/components/jobs/JobFilters.jsx
// ============================================
import Select from '../ui/Select';
import { JOB_TYPES, EXPERIENCE_LEVELS } from '../../utils/constants';

export default function JobFilters({ params, onChange }) {
  const handleChange = (key, value) => {
    onChange({ [key]: value || undefined });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
      <h3 className="font-semibold text-gray-900">Filters</h3>

      <Select
        label="Job Type"
        value={params.type || ''}
        onChange={(e) => handleChange('type', e.target.value)}
        options={[{ value: '', label: 'All Types' }, ...JOB_TYPES]}
      />

      <Select
        label="Experience Level"
        value={params.experienceLevel || ''}
        onChange={(e) => handleChange('experienceLevel', e.target.value)}
        options={[{ value: '', label: 'All Levels' }, ...EXPERIENCE_LEVELS]}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <input
          type="text"
          value={params.city || ''}
          onChange={(e) => handleChange('city', e.target.value)}
          placeholder="City..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
        <input
          type="checkbox"
          checked={params.remote === 'true'}
          onChange={(e) => handleChange('remote', e.target.checked ? 'true' : undefined)}
          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        />
        Remote Only
      </label>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Min Salary</label>
        <input
          type="number"
          value={params.salaryMin || ''}
          onChange={(e) => handleChange('salaryMin', e.target.value)}
          placeholder="e.g. 50000"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <Select
        label="Sort By"
        value={params.sort || ''}
        onChange={(e) => handleChange('sort', e.target.value)}
        options={[
          { value: '', label: 'Newest First' },
          { value: 'salary', label: 'Highest Salary' },
          { value: 'views', label: 'Most Viewed' },
        ]}
      />
    </div>
  );
}

