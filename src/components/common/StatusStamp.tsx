import React from 'react';

export type StampVariant = 'vermilion' | 'green' | 'copper' | 'navy' | 'neutral' | 'urgent' | 'approved' | 'active';

interface StatusStampProps {
  label: string;
  variant?: StampVariant;
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const StatusStamp: React.FC<StatusStampProps> = ({
  label,
  variant = 'neutral',
  size = 'md',
  className = '',
  dot = false,
}) => {
  type StyleMap = { border: string; color: string; bg: string; dot: string };

  const styles: Record<string, StyleMap> = {
    neutral:   { border: 'rgba(107,123,94,0.3)',  color: '#6B7B5E', bg: 'rgba(107,123,94,0.08)',  dot: '#6B7B5E' },
    vermilion: { border: 'rgba(212,134,10,0.35)',  color: '#D4860A', bg: 'rgba(212,134,10,0.1)',   dot: '#D4860A' },
    urgent:    { border: 'rgba(212,134,10,0.35)',  color: '#D4860A', bg: 'rgba(212,134,10,0.1)',   dot: '#D4860A' },
    green:     { border: 'rgba(74,124,89,0.35)',   color: '#4A7C59', bg: 'rgba(74,124,89,0.1)',    dot: '#4A7C59' },
    approved:  { border: 'rgba(74,124,89,0.35)',   color: '#4A7C59', bg: 'rgba(74,124,89,0.1)',    dot: '#4A7C59' },
    copper:    { border: 'rgba(212,160,23,0.35)',  color: '#C8960C', bg: 'rgba(212,160,23,0.1)',   dot: '#C8960C' },
    active:    { border: 'rgba(212,160,23,0.35)',  color: '#C8960C', bg: 'rgba(212,160,23,0.1)',   dot: '#C8960C' },
    navy:      { border: 'rgba(91,143,168,0.35)',  color: '#5B8FA8', bg: 'rgba(91,143,168,0.1)',   dot: '#5B8FA8' },
  };

  const s = styles[variant] || styles.neutral;

  const sizeClasses = size === 'sm'
    ? 'text-[10px] px-2.5 py-0.5 tracking-wider'
    : 'text-[11px] px-3 py-1 tracking-wider';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono font-semibold uppercase rounded-full select-none transition-all duration-200 ${sizeClasses} ${className}`}
      style={{ border: `1px solid ${s.border}`, color: s.color, background: s.bg }}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: s.dot }} />}
      {label}
    </span>
  );
};
