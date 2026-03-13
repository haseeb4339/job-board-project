
// ============================================
// src/routes/seo.routes.js
// ============================================
import { Router } from 'express';
import Job from '../models/Job.js';
import Category from '../models/Category.js';
import env from '../config/env.js';

const router = Router();

// Dynamic sitemap.xml
router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = env.clientUrl;
    const jobs = await Job.find({ status: 'active' })
      .select('slug updatedAt')
      .sort({ updatedAt: -1 })
      .limit(5000)
      .lean();

    const categories = await Category.find({ isActive: true }).select('slug').lean();

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${baseUrl}</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>${baseUrl}/jobs</loc><changefreq>hourly</changefreq><priority>0.9</priority></url>`;

    for (const job of jobs) {
      xml += `
  <url>
    <loc>${baseUrl}/jobs/${job.slug}</loc>
    <lastmod>${job.updatedAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    }

    for (const cat of categories) {
      xml += `
  <url><loc>${baseUrl}/jobs?category=${cat.slug}</loc><changefreq>daily</changefreq><priority>0.7</priority></url>`;
    }

    xml += '\n</urlset>';
    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch {
    res.status(500).send('Error generating sitemap');
  }
});

export default router;

