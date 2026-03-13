// ============================================
// src/middleware/authorize.js
// ============================================
import ApiError from '../utils/ApiError.js';

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      throw ApiError.unauthorized();
    }
    if (!roles.includes(req.user.role)) {
      throw ApiError.forbidden('You do not have permission to perform this action.');
    }
    next();
  };
};

export default authorize;

