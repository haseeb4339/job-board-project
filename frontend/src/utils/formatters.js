  // ============================================
  // src/utils/formatters.js
  // ============================================
  import { formatDistanceToNow, format } from 'date-fns';
  
  export const timeAgo = (date) => {
    try { return formatDistanceToNow(new Date(date), { addSuffix: true }); }
    catch { return ''; }
  };
  
  export const formatDate = (date) => {
    try { return format(new Date(date), 'MMM d, yyyy'); }
    catch { return ''; }
  };
  
  export const formatSalary = (salary) => {
    if (!salary?.min) return '';
    const fmt = (n) => {
      if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
      return n.toString();
    };
    const currency = salary.currency || 'USD';
    const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : currency + ' ';
    if (salary.max) return `${symbol}${fmt(salary.min)} – ${symbol}${fmt(salary.max)}`;
    return `${symbol}${fmt(salary.min)}+`;
  };