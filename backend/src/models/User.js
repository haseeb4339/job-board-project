// ============================================
// src/models/User.js
// ============================================
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 8,
      select: false, // never return password by default
    },
    role: {
      type: String,
      enum: ['jobseeker', 'employer', 'admin'],
      default: 'jobseeker',
    },
    profile: {
      title: { type: String, maxlength: 150 },
      bio: { type: String, maxlength: 2000 },
      location: { type: String, maxlength: 200 },
      phone: { type: String, maxlength: 20 },
      website: { type: String, maxlength: 300 },
      avatar: { type: String },
      resume: { type: String }, // URL to uploaded resume
      skills: [{ type: String, maxlength: 50 }],
      experience: [
        {
          jobTitle: String,
          company: String,
          from: Date,
          to: Date,
          current: { type: Boolean, default: false },
          description: String,
        },
      ],
      // Employer specific
      company: {
        name: { type: String, maxlength: 200 },
        description: { type: String, maxlength: 3000 },
        website: { type: String },
        logo: { type: String },
        size: { type: String, enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'] },
        industry: { type: String, maxlength: 100 },
      },
    },
    isActive: { type: Boolean, default: true },
    refreshToken: { type: String, select: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ role: 1, isActive: 1 });
userSchema.index({ 'profile.skills': 1 });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Strip sensitive fields from JSON
userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.refreshToken;
  delete obj.__v;
  return obj;
};

export default mongoose.model('User', userSchema);
