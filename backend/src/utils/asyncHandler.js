// ============================================
// src/utils/asyncHandler.js
// ============================================
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
  
  export default asyncHandler;
  
  // ============================================
  // src/utils/pagination.js
  // ============================================
  export const getPagination = (query) => {
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 12));
    const skip = (page - 1) * limit;
    return { page, limit, skip };
  };
  
  export const paginatedResponse = (data, total, page, limit) => ({
    items: data,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  });
  