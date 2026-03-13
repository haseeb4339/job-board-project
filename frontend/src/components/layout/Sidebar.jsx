// ============================================
// src/components/layout/Sidebar.jsx
// ============================================
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  HiOutlineBriefcase, HiOutlineDocumentText, HiOutlineBookmark,
  HiOutlineUser, HiOutlineChartBar, HiOutlineCog, HiOutlineUsers,
} from 'react-icons/hi';

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
    isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'
  }`;

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] p-4 hidden lg:block">
      <nav className="space-y-1">
        {/* Common */}
        <NavLink to="/profile" className={linkClass}>
          <HiOutlineUser className="w-5 h-5" /> Profile
        </NavLink>

        {/* Job Seeker */}
        {user?.role === 'jobseeker' && (
          <>
            <NavLink to="/jobs" className={linkClass}>
              <HiOutlineBriefcase className="w-5 h-5" /> Browse Jobs
            </NavLink>
            <NavLink to="/my-applications" className={linkClass}>
              <HiOutlineDocumentText className="w-5 h-5" /> My Applications
            </NavLink>
            <NavLink to="/saved-jobs" className={linkClass}>
              <HiOutlineBookmark className="w-5 h-5" /> Saved Jobs
            </NavLink>
          </>
        )}

        {/* Employer */}
        {user?.role === 'employer' && (
          <>
            <NavLink to="/dashboard" className={linkClass}>
              <HiOutlineChartBar className="w-5 h-5" /> Dashboard
            </NavLink>
            <NavLink to="/post-job" className={linkClass}>
              <HiOutlineBriefcase className="w-5 h-5" /> Post a Job
            </NavLink>
          </>
        )}

        {/* Admin */}
        {user?.role === 'admin' && (
          <>
            <NavLink to="/admin" className={linkClass}>
              <HiOutlineChartBar className="w-5 h-5" /> Admin Panel
            </NavLink>
            <NavLink to="/admin" className={linkClass} end>
              <HiOutlineUsers className="w-5 h-5" /> Manage Users
            </NavLink>
            <NavLink to="/admin" className={linkClass}>
              <HiOutlineCog className="w-5 h-5" /> Manage Jobs
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}