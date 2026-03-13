// ============================================
// src/pages/NotFound.jsx
// ============================================
import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <>
      <SEOHead title="Page Not Found" noIndex />
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-6xl font-bold text-gray-300">404</h1>
        <p className="text-xl text-gray-600 mt-4 mb-6">Page not found</p>
        <Link to="/"><Button>Go Home</Button></Link>
      </div>
    </>
  );
}