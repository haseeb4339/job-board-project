// ============================================
// src/pages/Home.jsx
// ============================================
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { WebsiteSchema } from '../components/seo/StructuredData';
import JobSearch from '../components/jobs/JobSearch';
import { HiOutlineBriefcase, HiOutlineUserGroup, HiOutlineGlobe } from 'react-icons/hi';

export default function Home() {
  const navigate = useNavigate();

  const handleSearch = (q) => {
    navigate(`/jobs?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <SEOHead
        title="Find Your Dream Job"
        description="Browse thousands of job opportunities from top companies. Post jobs, discover talent, and advance your career with JobBoard."
        canonical="/"
      />
      <WebsiteSchema />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Find Your Dream Job</h1>
          <p className="text-lg text-primary-100 text-center mb-8 max-w-2xl mx-auto">
            Discover thousands of opportunities from the best companies. Your next career move starts here.
          </p>
          <div className="max-w-2xl mx-auto">
            <JobSearch onSearch={handleSearch} />
          </div>
          <div className="flex justify-center gap-8 mt-10 text-primary-200 text-sm">
            <div className="flex items-center gap-2"><HiOutlineBriefcase className="w-5 h-5" /> 10,000+ Jobs</div>
            <div className="flex items-center gap-2"><HiOutlineUserGroup className="w-5 h-5" /> 5,000+ Companies</div>
            <div className="flex items-center gap-2"><HiOutlineGlobe className="w-5 h-5" /> Remote Friendly</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">For Job Seekers</h2>
            <p className="text-gray-600 mb-6">Create your profile, upload your resume, and start applying to jobs that match your skills.</p>
            <Link to="/register" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700">
              Create Free Account
            </Link>
          </div>
          <div className="bg-white rounded-xl border p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">For Employers</h2>
            <p className="text-gray-600 mb-6">Post job listings, browse candidates, and find the perfect hire for your team.</p>
            <Link to="/register" className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800">
              Post a Job
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

