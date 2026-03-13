// ============================================
// src/components/seo/StructuredData.jsx
// ============================================
import { Helmet } from 'react-helmet-async';

const BASE_URL = import.meta.env.VITE_SITE_URL || 'https://yourjobboard.com';

export function JobPostingSchema({ job }) {
  if (!job) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.createdAt,
    validThrough: job.applicationDeadline || undefined,
    employmentType: job.type?.toUpperCase().replace('-', '_'),
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company?.name,
      sameAs: job.company?.website || undefined,
      logo: job.company?.logo || undefined,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location?.city,
        addressRegion: job.location?.state,
        addressCountry: job.location?.country,
      },
    },
    ...(job.location?.remote && {
      jobLocationType: 'TELECOMMUTE',
      applicantLocationRequirements: { '@type': 'Country', name: job.location?.country || 'US' },
    }),
    ...(job.salary?.min && {
      baseSalary: {
        '@type': 'MonetaryAmount',
        currency: job.salary.currency || 'USD',
        value: {
          '@type': 'QuantitativeValue',
          minValue: job.salary.min,
          maxValue: job.salary.max,
          unitText: job.salary.period?.toUpperCase() || 'YEAR',
        },
      },
    }),
    url: `${BASE_URL}/jobs/${job.slug}`,
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}

export function WebsiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'JobBoard',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}/jobs?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
