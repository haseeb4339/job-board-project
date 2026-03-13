// ============================================
// src/services/admin.service.js
// ============================================
import User from '../models/User.js';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import ApiError from '../utils/ApiError.js';
import { getPagination, paginatedResponse } from '../utils/pagination.js';

export const getDashboardStats = async () => {
  const [users, jobs, applications, activeJobs] = await Promise.all([
    User.countDocuments(),
    Job.countDocuments(),
    Application.countDocuments(),
    Job.countDocuments({ status: 'active' }),
  ]);
  return { users, jobs, applications, activeJobs };
};

export const getUsers = async (query) => {
  const { page, limit, skip } = getPagination(query);
  const filter = {};
  if (query.role) filter.role = query.role;
  if (query.search) filter.name = new RegExp(query.search, 'i');

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    User.countDocuments(filter),
  ]);
  return paginatedResponse(users, total, page, limit);
};

export const updateUserStatus = async (userId, isActive) => {
  const user = await User.findByIdAndUpdate(userId, { isActive }, { new: true });
  if (!user) throw ApiError.notFound('User not found');
  return user.toSafeObject();
};

export const getAllJobs = async (query) => {
  const { page, limit, skip } = getPagination(query);
  const filter = {};
  if (query.status) filter.status = query.status;

  const [jobs, total] = await Promise.all([
    Job.find(filter)
      .populate('employer', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Job.countDocuments(filter),
  ]);
  return paginatedResponse(jobs, total, page, limit);
};

export const moderateJob = async (jobId, status) => {
  const job = await Job.findByIdAndUpdate(jobId, { status }, { new: true });
  if (!job) throw ApiError.notFound('Job not found');
  return job;
};

export const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) throw ApiError.notFound('User not found');
  await Job.deleteMany({ employer: userId });
  await Application.deleteMany({ $or: [{ applicant: userId }, { employer: userId }] });
  return user;
};