// ============================================
// src/routes/application.routes.js
// ============================================
import { Router } from 'express';
import * as ctrl from '../controllers/application.controller.js';
import { protect } from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { applyRules, updateApplicationStatusRules } from '../validators/application.validator.js';

const router = Router();

// Jobseeker
router.post('/:jobId/apply', protect, authorize('jobseeker'), validate(applyRules), ctrl.apply);
router.get('/my', protect, authorize('jobseeker'), ctrl.getMyApplications);

// Employer
router.get('/job/:jobId', protect, authorize('employer', 'admin'), ctrl.getJobApplicants);
router.patch(
  '/:id/status',
  protect,
  authorize('employer', 'admin'),
  validate(updateApplicationStatusRules),
  ctrl.updateApplicationStatus
);

export default router;
