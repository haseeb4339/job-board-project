// ============================================
// src/controllers/admin.controller.js
// ============================================
import * as adminService from '../services/admin.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

export const getStats = asyncHandler(async (req, res) => {
  const stats = await adminService.getDashboardStats();
  ApiResponse.ok({ stats }).send(res);
});

export const getUsers = asyncHandler(async (req, res) => {
  const result = await adminService.getUsers(req.query);
  ApiResponse.ok(result).send(res);
});

export const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await adminService.updateUserStatus(req.params.id, req.body.isActive);
  ApiResponse.ok({ user }, 'User status updated').send(res);
});

export const deleteUser = asyncHandler(async (req, res) => {
  await adminService.deleteUser(req.params.id);
  ApiResponse.ok(null, 'User deleted').send(res);
});

export const getAllJobs = asyncHandler(async (req, res) => {
  const result = await adminService.getAllJobs(req.query);
  ApiResponse.ok(result).send(res);
});

export const moderateJob = asyncHandler(async (req, res) => {
  const job = await adminService.moderateJob(req.params.id, req.body.status);
  ApiResponse.ok({ job }, 'Job moderated').send(res);
});