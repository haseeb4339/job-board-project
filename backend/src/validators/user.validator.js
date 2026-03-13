// ============================================
// src/validators/user.validator.js
// ============================================
import { body } from 'express-validator';

export const updateProfileRules = [
  body('name').optional().trim().isLength({ max: 100 }),
  body('profile.title').optional().trim().isLength({ max: 150 }),
  body('profile.bio').optional().trim().isLength({ max: 2000 }),
  body('profile.location').optional().trim().isLength({ max: 200 }),
  body('profile.phone').optional().trim().isLength({ max: 20 }),
  body('profile.website').optional().trim(),
  body('profile.skills').optional().isArray({ max: 30 }),
  body('profile.company.name').optional().trim().isLength({ max: 200 }),
  body('profile.company.description').optional().trim().isLength({ max: 3000 }),
];

export const changePasswordRules = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
];
