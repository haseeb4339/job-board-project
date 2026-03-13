// ============================================
// src/models/Job.js
// ============================================
import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
      maxlength: 10000,
    },
    requirements: {
      type: String,
      maxlength: 5000,
    },
    responsibilities: {
      type: String,
      maxlength: 5000,
    },
    employer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      name: { type: String, required: true, maxlength: 200 },
      logo: { type: String },
      website: { type: String },
    },
    location: {
      city: { type: String, maxlength: 100 },
      state: { type: String, maxlength: 100 },
      country: { type: String, maxlength: 100 },
      remote: { type: Boolean, default: false },
    },
    type: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship', 'freelance'],
      required: true,
    },
    experienceLevel: {
      type: String,
      enum: ['entry', 'mid', 'senior', 'lead', 'executive'],
      default: 'mid',
    },
    salary: {
      min: { type: Number, min: 0 },
      max: { type: Number, min: 0 },
      currency: { type: String, default: 'USD', maxlength: 3 },
      period: { type: String, enum: ['hourly', 'monthly', 'yearly'], default: 'yearly' },
    },
    tags: [{ type: String, maxlength: 50 }],
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    status: {
      type: String,
      enum: ['draft', 'active', 'paused', 'closed', 'flagged'],
      default: 'active',
      index: true,
    },
    applicationCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    applicationDeadline: { type: Date },
    featured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Text index for search
jobSchema.index(
  { title: 'text', description: 'text', tags: 'text', 'company.name': 'text' },
  { weights: { title: 10, tags: 5, 'company.name': 3, description: 1 } }
);

// Compound indexes for common filter queries
jobSchema.index({ status: 1, createdAt: -1 });
jobSchema.index({ status: 1, type: 1, createdAt: -1 });
jobSchema.index({ status: 1, 'location.country': 1, 'location.state': 1 });
jobSchema.index({ status: 1, 'salary.min': 1, 'salary.max': 1 });
jobSchema.index({ tags: 1, status: 1 });
jobSchema.index({ slug: 1 });
jobSchema.index({ featured: 1, status: 1, createdAt: -1 });

export default mongoose.model('Job', jobSchema);
