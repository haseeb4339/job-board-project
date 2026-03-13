
// ============================================
// src/services/bookmark.service.js
// ============================================
import Bookmark from '../models/Bookmark.js';
import ApiError from '../utils/ApiError.js';
import { getPagination, paginatedResponse } from '../utils/pagination.js';

export const toggleBookmark = async (userId, jobId) => {
  const existing = await Bookmark.findOne({ user: userId, job: jobId });
  if (existing) {
    await existing.deleteOne();
    return { bookmarked: false };
  }
  await Bookmark.create({ user: userId, job: jobId });
  return { bookmarked: true };
};

export const getBookmarks = async (userId, query) => {
  const { page, limit, skip } = getPagination(query);
  const [bookmarks, total] = await Promise.all([
    Bookmark.find({ user: userId })
      .populate('job', 'title slug company location type salary tags status createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Bookmark.countDocuments({ user: userId }),
  ]);
  return paginatedResponse(bookmarks, total, page, limit);
};

export const checkBookmark = async (userId, jobId) => {
  const exists = await Bookmark.findOne({ user: userId, job: jobId });
  return { bookmarked: !!exists };
};

