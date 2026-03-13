// ============================================
// src/services/job.service.js
// ============================================
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import ApiError from '../utils/ApiError.js';
import { createUniqueSlug } from '../utils/slugify.js';
import { getPagination, paginatedResponse } from '../utils/pagination.js';

export const createJob = async (data, employer) => {
  const slug = await createUniqueSlug(Job, data.title);
  const job = await Job.create({
    ...data,
    slug,
    employer: employer._id,
    company: {
      name: data.company?.name || employer.profile?.company?.name || employer.name,
      logo: data.company?.logo || employer.profile?.company?.logo,
      website: data.company?.website || employer.profile?.company?.website,
    },
  });
  return job;
};

export const getJobs = async (query) => {
  const { page, limit, skip } = getPagination(query);
  const filter = { status: 'active' };

  // Search
  if (query.q) {
    filter.$text = { $search: query.q };
  }

  // Filters
  if (query.type) filter.type = query.type;
  if (query.experienceLevel) filter.experienceLevel = query.experienceLevel;
  if (query.remote === 'true') filter['location.remote'] = true;
  if (query.country) filter['location.country'] = new RegExp(query.country, 'i');
  if (query.city) filter['location.city'] = new RegExp(query.city, 'i');
  if (query.tag) filter.tags = { $in: Array.isArray(query.tag) ? query.tag : [query.tag] };
  if (query.category) filter.category = query.category;
  if (query.featured === 'true') filter.featured = true;

  // Salary range
  if (query.salaryMin) filter['salary.min'] = { $gte: Number(query.salaryMin) };
  if (query.salaryMax) filter['salary.max'] = { $lte: Number(query.salaryMax) };

  // Sort
  let sort = { createdAt: -1 };
  if (query.q) sort = { score: { $meta: 'textScore' }, ...sort };
  if (query.sort === 'salary') sort = { 'salary.max': -1 };
  if (query.sort === 'views') sort = { viewCount: -1 };

  const [jobs, total] = await Promise.all([
    Job.find(filter, query.q ? { score: { $meta: 'textScore' } } : {})
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate('employer', 'name profile.company')
      .lean(),
    Job.countDocuments(filter),
  ]);

  return paginatedResponse(jobs, total, page, limit);
};

export const getJobBySlug = async (slug) => {
  const job = await Job.findOneAndUpdate(
    { slug },
    { $inc: { viewCount: 1 } },
    { new: true }
  ).populate('employer', 'name email profile.company profile.avatar');

  if (!job) throw ApiError.notFound('Job not found');
  return job;
};

export const getRelatedJobs = async (jobId, tags, limit = 4) => {
  return Job.find({
    _id: { $ne: jobId },
    status: 'active',
    tags: { $in: tags },
  })
    .limit(limit)
    .sort({ createdAt: -1 })
    .select('title slug company location type salary tags createdAt')
    .lean();
};

export const getEmployerJobs = async (employerId, query) => {
  const { page, limit, skip } = getPagination(query);
  const filter = { employer: employerId };
  if (query.status) filter.status = query.status;

  const [jobs, total] = await Promise.all([
    Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Job.countDocuments(filter),
  ]);
  return paginatedResponse(jobs, total, page, limit);
};

export const updateJob = async (jobId, employerId, updates) => {
  const job = await Job.findOne({ _id: jobId, employer: employerId });
  if (!job) throw ApiError.notFound('Job not found or not authorized');

  if (updates.title && updates.title !== job.title) {
    updates.slug = await createUniqueSlug(Job, updates.title);
  }

  Object.assign(job, updates);
  await job.save();
  return job;
};

export const deleteJob = async (jobId, employerId) => {
  const job = await Job.findOneAndDelete({ _id: jobId, employer: employerId });
  if (!job) throw ApiError.notFound('Job not found or not authorized');
  // Clean up applications for this job
  await Application.deleteMany({ job: jobId });
  return job;
};

