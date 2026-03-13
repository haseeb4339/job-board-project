// ============================================
// src/controllers/application.controller.js
// ============================================
import * as appService from '../services/application.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

export const apply = asyncHandler(async (req, res) => {
  const application = await appService.applyToJob(req.params.jobId, req.user._id, req.body);
  ApiResponse.created({ application }, 'Application submitted').send(res);
});

export const getMyApplications = asyncHandler(async (req, res) => {
  const result = await appService.getMyApplications(req.user._id, req.query);
  ApiResponse.ok(result).send(res);
});

export const getJobApplicants = asyncHandler(async (req, res) => {
  const result = await appService.getJobApplicants(req.params.jobId, req.user._id, req.query);
  ApiResponse.ok(result).send(res);
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const app = await appService.updateApplicationStatus(
    req.params.id, req.user._id, req.body.status, req.body.notes
  );
  ApiResponse.ok({ application: app }, 'Application status updated').send(res);
});
