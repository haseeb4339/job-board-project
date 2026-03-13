// ============================================
// src/services/user.service.js
// ============================================
import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';

export const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw ApiError.notFound('User not found');
  return user.toSafeObject();
};

export const updateProfile = async (userId, updates) => {
  // Prevent role/password escalation through profile update
  delete updates.role;
  delete updates.password;
  delete updates.email;
  delete updates.isActive;

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updates },
    { new: true, runValidators: true }
  );
  if (!user) throw ApiError.notFound('User not found');
  return user.toSafeObject();
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select('+password');
  if (!user) throw ApiError.notFound('User not found');

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) throw ApiError.badRequest('Current password is incorrect');

  user.password = newPassword;
  await user.save();
  return true;
};

