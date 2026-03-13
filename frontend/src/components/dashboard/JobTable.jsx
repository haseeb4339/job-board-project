
// ============================================
// src/components/dashboard/JobTable.jsx
// ============================================
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatDate } from '../../utils/formatters';

export default function JobTable({ jobs, onDelete }) {
  if (!jobs?.length) {
    return <p className="text-center text-gray-500 py-10">No jobs found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="pb-3 font-medium">Job Title</th>
            <th className="pb-3 font-medium">Status</th>
            <th className="pb-3 font-medium">Applicants</th>
            <th className="pb-3 font-medium">Views</th>
            <th className="pb-3 font-medium">Posted</th>
            <th className="pb-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {jobs.map((job) => (
            <tr key={job._id} className="hover:bg-gray-50">
              <td className="py-3 pr-4">
                <Link
                  to={`/jobs/${job.slug}`}
                  className="font-medium text-gray-900 hover:text-primary-600"
                >
                  {job.title}
                </Link>
              </td>
              <td className="py-3 pr-4">
                <Badge color={job.status === 'active' ? 'green' : job.status === 'paused' ? 'yellow' : 'gray'}>
                  {job.status}
                </Badge>
              </td>
              <td className="py-3 pr-4 text-gray-600">{job.applicationCount}</td>
              <td className="py-3 pr-4 text-gray-600">{job.viewCount}</td>
              <td className="py-3 pr-4 text-gray-500">{formatDate(job.createdAt)}</td>
              <td className="py-3 text-right">
                <div className="flex justify-end gap-2">
                  <Link to={`/edit-job/${job.slug}`}>
                    <Button size="sm" variant="secondary">Edit</Button>
                  </Link>
                  <Button size="sm" variant="danger" onClick={() => onDelete(job._id)}>
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
