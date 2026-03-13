
// ============================================
// src/controllers/user.controller.js
// ============================================
import * as userService from '../services/user.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

export const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  ApiResponse.ok({ user }).send(res);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user._id, req.body);
  ApiResponse.ok({ user }, 'Profile updated').send(res);
});

export const changePassword = asyncHandler(async (req, res) => {
  await userService.changePassword(req.user._id, req.body.currentPassword, req.body.newPassword);
  ApiResponse.ok(null, 'Password changed successfully').send(res);
});

export const getPublicProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.params.id);
  // Strip sensitive info for public view
  delete user.email;
  delete user.refreshToken;
  ApiResponse.ok({ user }).send(res);
});

