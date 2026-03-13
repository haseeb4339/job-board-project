// ============================================
// src/routes/user.routes.js
// ============================================
import { Router } from 'express';
import * as ctrl from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import { updateProfileRules, changePasswordRules } from '../validators/user.validator.js';

const router = Router();

router.get('/profile', protect, ctrl.getProfile);
router.put('/profile', protect, validate(updateProfileRules), ctrl.updateProfile);
router.put('/password', protect, validate(changePasswordRules), ctrl.changePassword);
router.get('/:id/public', ctrl.getPublicProfile);

export default router;
