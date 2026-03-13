// ============================================
// src/controllers/auth.controller.js
// ============================================
import * as authService from '../services/auth.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import env from '../config/env.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? 'strict' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

export const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.register(req.body);
  res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);
  ApiResponse.created({ user, accessToken }, 'Registration successful').send(res);
});

export const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);
  ApiResponse.ok({ user, accessToken }, 'Login successful').send(res);
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  const { accessToken, refreshToken } = await authService.refreshAccessToken(token);
  res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);
  ApiResponse.ok({ accessToken }, 'Token refreshed').send(res);
});

export const logout = asyncHandler(async (req, res) => {
  await authService.logout(req.user._id);
  res.clearCookie('refreshToken');
  ApiResponse.ok(null, 'Logged out successfully').send(res);
});

export const me = asyncHandler(async (req, res) => {
  ApiResponse.ok({ user: req.user }, 'Current user').send(res);
});
