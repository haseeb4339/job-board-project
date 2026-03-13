// ============================================
// src/services/application.service.js
// ============================================
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import ApiError from '../utils/ApiError.js';
import { getPagination, paginatedResponse } from '../utils/pagination.js';

export const applyToJob = async (jobId, applicantId, data) => {
  const job = await Job.findById(jobId);
  if (!job) throw ApiError.notFound('Job not found');
  if (job.status !== 'active') throw ApiError.badRequest('Job is no longer accepting applications');
  if (job.applicationDeadline && new Date(job.applicationDeadline) < new Date()) {
    throw ApiError.badRequest('Application deadline has passed');
  }
  if (job.employer.toString() === applicantId.toString()) {
    throw ApiError.badRequest('You cannot apply to your own job');
  }

  const existing = await Application.findOne({ job: jobId, applicant: applicantId });
  if (existing) throw ApiError.conflict('You have already applied to this job');

  const application = await Application.create({
    job: jobId,
    applicant: applicantId,
    employer: job.employer,
    ...data,
  });

  await Job.findByIdAndUpdate(jobId, { $inc: { applicationCount: 1 } });
  return application;
};

export const getMyApplications = async (applicantId, query) => {
  const { page, limit, skip } = getPagination(query);
  const filter = { applicant: applicantId };
  if (query.status) filter.status = query.status;

  const [apps, total] = await Promise.all([
    Application.find(filter)
      .populate('job', 'title slug company location type salary status')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Application.countDocuments(filter),
  ]);
  return paginatedResponse(apps, total, page, limit);
};

export const getJobApplicants = async (jobId, employerId, query) => {
  const job = await Job.findOne({ _id: jobId, employer: employerId });
  if (!job) throw ApiError.notFound('Job not found or not authorized');

  const { page, limit, skip } = getPagination(query);
  const filter = { job: jobId };
  if (query.status) filter.status = query.status;

  const [apps, total] = await Promise.all([
    Application.find(filter)
      .populate('applicant', 'name email profile.title profile.avatar profile.skills profile.resume')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Application.countDocuments(filter),
  ]);
  return paginatedResponse(apps, total, page, limit);
};

export const updateApplicationStatus = async (applicationId, employerId, status, notes) => {
  const application = await Application.findOne({ _id: applicationId, employer: employerId });
  if (!application) throw ApiError.notFound('Application not found or not authorized');

  application.status = status;
  if (notes) application.notes = notes;
  await application.save();
  return application;
};
