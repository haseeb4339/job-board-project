// ============================================
// src/validators/application.validator.js
// ============================================
import { body } from 'express-validator';

export const applyRules = [
  body('coverLetter').optional().trim().isLength({ max: 5000 }),
  body('resume').optional().trim().isURL().withMessage('Resume must be a valid URL'),
];

export const updateApplicationStatusRules = [
  body('status')
    .isIn(['pending', 'reviewed', 'shortlisted', 'rejected', 'hired'])
    .withMessage('Invalid status'),
  body('notes').optional().trim().isLength({ max: 2000 }),
];

