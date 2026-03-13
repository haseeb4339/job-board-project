// ============================================
// src/components/jobs/JobCard.jsx
// ============================================
import { Link } from 'react-router-dom';
import { HiOutlineLocationMarker, HiOutlineClock, HiOutlineCurrencyDollar } from 'react-icons/hi';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import { formatSalary, timeAgo } from '../../utils/formatters';

const typeBadgeColor = {
  'full-time': 'blue', 'part-time': 'purple', contract: 'yellow',
  internship: 'green', freelance: 'gray',
};

export default function JobCard({ job }) {
  return (
    <Card hover className="p-5">
      <Link to={`/jobs/${job.slug}`} className="block">
        <div className="flex items-start gap-4">
          {job.company?.logo ? (
            <img src={job.company.logo} alt={job.company.name} className="w-12 h-12 rounded-lg object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-lg">
              {job.company?.name?.[0] || 'J'}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-base truncate">{job.title}</h3>
            <p className="text-sm text-gray-600 mt-0.5">{job.company?.name}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-gray-500">
              {(job.location?.city || job.location?.remote) && (
                <span className="flex items-center gap-1">
                  <HiOutlineLocationMarker className="w-4 h-4" />
                  {job.location.remote ? 'Remote' : `${job.location.city}${job.location.state ? ', ' + job.location.state : ''}`}
                </span>
              )}
              <span className="flex items-center gap-1">
                <HiOutlineClock className="w-4 h-4" />{timeAgo(job.createdAt)}
              </span>
              {job.salary?.min && (
                <span className="flex items-center gap-1">
                  <HiOutlineCurrencyDollar className="w-4 h-4" />{formatSalary(job.salary)}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge color={typeBadgeColor[job.type] || 'gray'}>{job.type}</Badge>
              {job.tags?.slice(0, 3).map((tag) => (
                <Badge key={tag} color="gray">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
