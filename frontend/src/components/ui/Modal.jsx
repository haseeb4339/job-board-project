
  // ============================================
  // src/components/ui/Modal.jsx
  // ============================================
  import { useEffect } from 'react';
  
  export default function Modal({ isOpen, onClose, title, children }) {
    useEffect(() => {
      if (isOpen) document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }, [isOpen]);
  
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white rounded-xl shadow-xl max-w-lg w-full mx-4 p-6 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
          </div>
          {children}
        </div>
      </div>
    );
  }
  

