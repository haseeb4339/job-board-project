// ============================================
// src/App.jsx
// ============================================
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Spinner from './components/ui/Spinner';

// Code splitting — lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Jobs = lazy(() => import('./pages/Jobs'));
const JobDetails = lazy(() => import('./pages/JobDetails'));
const PostJob = lazy(() => import('./pages/PostJob'));
const EditJob = lazy(() => import('./pages/EditJob'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Profile = lazy(() => import('./pages/Profile'));
const MyApplications = lazy(() => import('./pages/MyApplications'));
const SavedJobs = lazy(() => import('./pages/SavedJobs'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

const Loading = () => <Spinner size="lg" className="min-h-screen" />;

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:slug" element={<JobDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected: any authenticated user */}
                <Route path="/profile" element={
                  <ProtectedRoute><Profile /></ProtectedRoute>
                } />

                {/* Employer routes */}
                <Route path="/post-job" element={
                  <ProtectedRoute roles={['employer', 'admin']}><PostJob /></ProtectedRoute>
                } />
                <Route path="/edit-job/:id" element={
                  <ProtectedRoute roles={['employer', 'admin']}><EditJob /></ProtectedRoute>
                } />
                <Route path="/dashboard" element={
                  <ProtectedRoute roles={['employer', 'admin']}><Dashboard /></ProtectedRoute>
                } />

                {/* Job seeker routes */}
                <Route path="/my-applications" element={
                  <ProtectedRoute roles={['jobseeker']}><MyApplications /></ProtectedRoute>
                } />
                <Route path="/saved-jobs" element={
                  <ProtectedRoute roles={['jobseeker']}><SavedJobs /></ProtectedRoute>
                } />

                {/* Admin */}
                <Route path="/admin" element={
                  <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
                } />

                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
          <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  );
}
