
// ============================================
// src/routes/admin.routes.js
// ============================================
import { Router } from 'express';
import * as ctrl from '../controllers/admin.controller.js';
import { protect } from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';

const router = Router();

router.use(protect, authorize('admin'));

router.get('/stats', ctrl.getStats);
router.get('/users', ctrl.getUsers);
router.patch('/users/:id/status', ctrl.updateUserStatus);
router.delete('/users/:id', ctrl.deleteUser);
router.get('/jobs', ctrl.getAllJobs);
router.patch('/jobs/:id/moderate', ctrl.moderateJob);

export default router;
