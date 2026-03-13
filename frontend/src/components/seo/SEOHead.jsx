// ============================================
// src/components/seo/SEOHead.jsx
// ============================================
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'JobBoard';
const BASE_URL = import.meta.env.VITE_SITE_URL || 'https://yourjobboard.com';

export default function SEOHead({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage,
  noIndex = false,
  children,
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} – Find Your Dream Job`;
  const url = canonical ? `${BASE_URL}${canonical}` : BASE_URL;
  const desc = description || 'Browse thousands of job opportunities. Post jobs, discover talent, and advance your career.';
  const image = ogImage || `${BASE_URL}/og-default.png`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />

      {children}
    </Helmet>
  );
}


