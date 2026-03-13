// ============================================
// src/validators/job.validator.js
// ============================================
import { body } from 'express-validator';

export const createJobRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 10000 }),
  body('type')
    .isIn(['full-time', 'part-time', 'contract', 'internship', 'freelance'])
    .withMessage('Invalid job type'),
  body('experienceLevel')
    .optional()
    .isIn(['entry', 'mid', 'senior', 'lead', 'executive']),
  body('location.city').optional().trim().isLength({ max: 100 }),
  body('location.country').optional().trim().isLength({ max: 100 }),
  body('location.remote').optional().isBoolean(),
  body('salary.min').optional().isFloat({ min: 0 }),
  body('salary.max').optional().isFloat({ min: 0 }),
  body('salary.currency').optional().isLength({ min: 3, max: 3 }),
  body('tags').optional().isArray({ max: 15 }),
  body('tags.*').optional().trim().isLength({ max: 50 }),
  body('requirements').optional().isLength({ max: 5000 }),
  body('responsibilities').optional().isLength({ max: 5000 }),
  body('applicationDeadline').optional().isISO8601(),
];

export const updateJobRules = [
  body('title').optional().trim().isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 10000 }),
  body('type')
    .optional()
    .isIn(['full-time', 'part-time', 'contract', 'internship', 'freelance']),
  body('status')
    .optional()
    .isIn(['draft', 'active', 'paused', 'closed']),
  body('salary.min').optional().isFloat({ min: 0 }),
  body('salary.max').optional().isFloat({ min: 0 }),
  body('tags').optional().isArray({ max: 15 }),
];
