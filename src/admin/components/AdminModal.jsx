import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function AdminModal({ title, subtitle, onClose, footer, maxWidth = 'max-w-2xl', children, onSubmit }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const Wrapper = onSubmit ? 'form' : 'div';

  return createPortal(
    <div
      className="admin-modal-portal fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <Wrapper
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className={`admin-modal-pop flex max-h-[88vh] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl`}
      >
        {/* Fixed Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-gradient-to-r from-slate-50 via-indigo-50/40 to-violet-50/40 px-6 py-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-indigo-100/60 hover:text-indigo-700 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {children}
        </div>

        {/* Fixed Footer */}
        {footer && (
          <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-200 bg-slate-50/80 px-6 py-3.5">
            {footer}
          </div>
        )}
      </Wrapper>
    </div>,
    document.body
  );
}
