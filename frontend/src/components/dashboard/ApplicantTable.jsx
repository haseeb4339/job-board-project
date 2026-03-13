
// ============================================
// src/components/dashboard/ApplicantTable.jsx
// ============================================
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const statusColors = {
  pending: 'yellow',
  reviewed: 'blue',
  shortlisted: 'green',
  rejected: 'red',
  hired: 'purple',
};

export default function ApplicantTable({ applicants, onStatusChange, loading }) {
  if (loading) {
    return <p className="text-center text-gray-400 py-6">Loading applicants...</p>;
  }

  if (!applicants?.length) {
    return <p className="text-center text-gray-500 py-6">No applicants yet.</p>;
  }

  return (
    <div className="space-y-4 max-h-[28rem] overflow-y-auto">
      {applicants.map((app) => (
        <div key={app._id} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium text-gray-900 truncate">{app.applicant?.name}</p>
              <p className="text-sm text-gray-500">{app.applicant?.email}</p>
              {app.applicant?.profile?.title && (
                <p className="text-sm text-gray-600 mt-0.5">{app.applicant.profile.title}</p>
              )}
              {app.applicant?.profile?.skills?.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {app.applicant.profile.skills.slice(0, 5).map((skill) => (
                    <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <Badge color={statusColors[app.status]}>{app.status}</Badge>
          </div>

          {app.coverLetter && (
            <p className="text-sm text-gray-600 mt-3 line-clamp-3 bg-gray-50 rounded p-2">
              {app.coverLetter}
            </p>
          )}

          {app.applicant?.profile?.resume && (
            <a
              href={app.applicant.profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-primary-600 hover:underline mt-2"
            >
              View Resume
            </a>
          )}

          <div className="flex flex-wrap gap-2 mt-3">
            {['reviewed', 'shortlisted', 'rejected', 'hired'].map((status) => (
              <Button
                key={status}
                size="sm"
                variant={app.status === status ? 'primary' : 'ghost'}
                onClick={() => onStatusChange(app._id, status)}
                className="capitalize"
              >
                {status}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}