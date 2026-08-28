import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidth = 'max-w-xl',
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ background: 'rgba(26,38,20,0.6)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className={`w-full ${maxWidth} rounded-3xl flex flex-col max-h-[90vh] overflow-hidden animate-slide-up`}
        style={{
          background: '#FAFAF8',
          border: '1px solid rgba(58,92,53,0.2)',
          boxShadow: '0 25px 50px rgba(45,74,45,0.3)',
        }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 flex items-center justify-between"
          style={{ borderBottom: '1px solid rgba(58,92,53,0.12)', background: '#F5F3EF' }}
        >
          <div>
            <h3 className="font-sans text-lg font-bold tracking-tight" style={{ color: '#1A2614' }}>
              {title}
            </h3>
            {subtitle && (
              <p className="font-mono text-[11px] uppercase tracking-wider mt-0.5" style={{ color: '#6B7B5E' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all text-sm font-bold"
            style={{ background: '#EDE9E3', color: '#6B7B5E', border: '1px solid rgba(58,92,53,0.2)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#E8E4DC'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#EDE9E3'; }}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto font-sans text-sm space-y-4" style={{ color: '#2C3B28' }}>
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            className="px-6 py-4 flex justify-end gap-3"
            style={{ borderTop: '1px solid rgba(58,92,53,0.12)', background: '#F5F3EF' }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
