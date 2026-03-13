// ============================================
// src/routes/job.routes.js
// ============================================
import { Router } from 'express';
import * as ctrl from '../controllers/job.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { createJobRules, updateJobRules } from '../validators/job.validator.js';
import { searchLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Employer (must be above /:slug to avoid param conflict)
router.get('/employer/my-jobs', protect, authorize('employer', 'admin'), ctrl.getMyJobs);
router.post('/', protect, authorize('employer', 'admin'), validate(createJobRules), ctrl.createJob);

// Public
router.get('/', searchLimiter, ctrl.getJobs);
router.get('/:slug', ctrl.getJobBySlug);
router.get('/:slug/related', ctrl.getRelatedJobs);
router.put('/:id', protect, authorize('employer', 'admin'), validate(updateJobRules), ctrl.updateJob);
router.delete('/:id', protect, authorize('employer', 'admin'), ctrl.deleteJob);

export default router;