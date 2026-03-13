// ============================================
// src/controllers/job.controller.js
// ============================================
import * as jobService from '../services/job.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

export const createJob = asyncHandler(async (req, res) => {
  const job = await jobService.createJob(req.body, req.user);
  ApiResponse.created({ job }, 'Job posted successfully').send(res);
});

export const getJobs = asyncHandler(async (req, res) => {
  const result = await jobService.getJobs(req.query);
  ApiResponse.ok(result).send(res);
});

export const getJobBySlug = asyncHandler(async (req, res) => {
  const job = await jobService.getJobBySlug(req.params.slug);
  ApiResponse.ok({ job }).send(res);
});

export const getRelatedJobs = asyncHandler(async (req, res) => {
  const job = await jobService.getJobBySlug(req.params.slug);
  const related = await jobService.getRelatedJobs(job._id, job.tags);
  ApiResponse.ok({ jobs: related }).send(res);
});

export const getMyJobs = asyncHandler(async (req, res) => {
  const result = await jobService.getEmployerJobs(req.user._id, req.query);
  ApiResponse.ok(result).send(res);
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await jobService.updateJob(req.params.id, req.user._id, req.body);
  ApiResponse.ok({ job }, 'Job updated').send(res);
});

export const deleteJob = asyncHandler(async (req, res) => {
  await jobService.deleteJob(req.params.id, req.user._id);
  ApiResponse.ok(null, 'Job deleted').send(res);
});


