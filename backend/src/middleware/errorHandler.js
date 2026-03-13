// ============================================
// src/middleware/errorHandler.js
// ============================================
import logger from '../config/logger.js';
import ApiError from '../utils/ApiError.js';
import env from '../config/env.js';

const errorHandler = (err, req, res, _next) => {
  let error = { ...err, message: err.message, stack: err.stack };

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    error = ApiError.badRequest(`Invalid ${err.path}: ${err.value}`);
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = ApiError.conflict(`Duplicate value for field: ${field}`);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    error = ApiError.badRequest('Validation failed', messages);
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  logger.error({
    message,
    statusCode,
    url: req.originalUrl,
    method: req.method,
    ip: req.ip,
    ...(statusCode === 500 && { stack: error.stack }),
  });

  res.status(statusCode).json({
    success: false,
    message,
    errors: error.errors || [],
    ...(env.isProd ? {} : { stack: error.stack }),
  });
};

export default errorHandler;
