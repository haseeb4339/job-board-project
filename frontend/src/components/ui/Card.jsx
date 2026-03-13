  // ============================================
  // src/components/ui/Card.jsx
  // ============================================
  export default function Card({ children, className = '', hover = false, ...props }) {
    return (
      <div
        className={`bg-white rounded-xl border border-gray-200 shadow-sm
          ${hover ? 'hover:shadow-md hover:border-gray-300 transition-shadow' : ''}
          ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
  