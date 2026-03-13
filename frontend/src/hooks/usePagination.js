// ============================================
// src/hooks/usePagination.js
// ============================================
import { useMemo } from 'react';

export const usePagination = (pagination) => {
  const pages = useMemo(() => {
    if (!pagination) return [];
    const { page, pages: totalPages } = pagination;
    const delta = 2;
    const range = [];
    for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) {
      range.push(i);
    }
    if (page - delta > 2) range.unshift('...');
    if (page + delta < totalPages - 1) range.push('...');
    if (totalPages > 0) range.unshift(1);
    if (totalPages > 1) range.push(totalPages);
    return range;
  }, [pagination]);

  return pages;
};