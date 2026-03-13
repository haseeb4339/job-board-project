// ============================================
// src/components/layout/Header.jsx
// ============================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-primary-600">JobBoard</Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/jobs" className="text-sm text-gray-600 hover:text-primary-600">Browse Jobs</Link>
            {user?.role === 'employer' && (
              <>
                <Link to="/post-job" className="text-sm text-gray-600 hover:text-primary-600">Post a Job</Link>
                <Link to="/dashboard" className="text-sm text-gray-600 hover:text-primary-600">Dashboard</Link>
              </>
            )}
            {user?.role === 'jobseeker' && (
              <>
                <Link to="/my-applications" className="text-sm text-gray-600 hover:text-primary-600">Applications</Link>
                <Link to="/saved-jobs" className="text-sm text-gray-600 hover:text-primary-600">Saved</Link>
              </>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-sm text-gray-600 hover:text-primary-600">Admin</Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link to="/profile" className="text-sm text-gray-600 hover:text-primary-600">
                  {user.name}
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
                <Link to="/register"><Button size="sm">Get Started</Button></Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t py-4 space-y-3">
            <Link to="/jobs" className="block text-sm py-2 text-gray-600" onClick={() => setMobileOpen(false)}>Browse Jobs</Link>
            {user ? (
              <>
                {user.role === 'employer' && (
                  <Link to="/dashboard" className="block text-sm py-2 text-gray-600" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                )}
                <Link to="/profile" className="block text-sm py-2 text-gray-600" onClick={() => setMobileOpen(false)}>Profile</Link>
                <button onClick={handleLogout} className="block text-sm py-2 text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-sm py-2" onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link to="/register" className="block text-sm py-2 text-primary-600" onClick={() => setMobileOpen(false)}>Get Started</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
