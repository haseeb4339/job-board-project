// ============================================
// src/routes/bookmark.routes.js
// ============================================
import { Router } from 'express';
import * as ctrl from '../controllers/bookmark.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/:jobId', protect, ctrl.toggle);
router.get('/', protect, ctrl.getBookmarks);
router.get('/:jobId/check', protect, ctrl.checkBookmark);

export default router;


