  // ============================================
  // src/components/ui/Pagination.jsx
  // ============================================
  import { usePagination } from '../../hooks/usePagination';
  
  export default function Pagination({ pagination, onPageChange }) {
    const pages = usePagination(pagination);
    if (!pagination || pagination.pages <= 1) return null;
  
    return (
      <nav className="flex items-center justify-center gap-1 mt-8">
        <button
          onClick={() => onPageChange(pagination.page - 1)}
          disabled={!pagination.hasPrev}
          className="px-3 py-2 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
        >
          Previous
        </button>
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`dots-${i}`} className="px-2 text-gray-400">...</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`px-3 py-2 text-sm rounded-lg border ${
                p === pagination.page
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              {p}
            </button>
          )
        )}
        <button
          onClick={() => onPageChange(pagination.page + 1)}
          disabled={!pagination.hasNext}
          className="px-3 py-2 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
        >
          Next
        </button>
      </nav>
    );
  }