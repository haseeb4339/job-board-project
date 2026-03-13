// ============================================
// src/controllers/bookmark.controller.js
// ============================================
import * as bookmarkService from '../services/bookmark.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

export const toggle = asyncHandler(async (req, res) => {
  const result = await bookmarkService.toggleBookmark(req.user._id, req.params.jobId);
  ApiResponse.ok(result, result.bookmarked ? 'Job saved' : 'Job unsaved').send(res);
});

export const getBookmarks = asyncHandler(async (req, res) => {
  const result = await bookmarkService.getBookmarks(req.user._id, req.query);
  ApiResponse.ok(result).send(res);
});

export const checkBookmark = asyncHandler(async (req, res) => {
  const result = await bookmarkService.checkBookmark(req.user._id, req.params.jobId);
  ApiResponse.ok(result).send(res);
});

