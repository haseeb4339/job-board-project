// ============================================
// src/routes/index.js
// ============================================
import { Router } from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import jobRoutes from './job.routes.js';
import applicationRoutes from './application.routes.js';
import bookmarkRoutes from './bookmark.routes.js';
import adminRoutes from './admin.routes.js';
import seoRoutes from './seo.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/jobs', jobRoutes);
router.use('/applications', applicationRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/admin', adminRoutes);
router.use('/', seoRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;