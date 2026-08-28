import React from 'react';

export interface StatItem {
  index: string;
  label: string;
  value: string | number;
  subtext?: string;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'amber';
}

interface StatCardRowProps {
  stats: StatItem[];
  columns?: 3 | 4;
  className?: string;
}

export const StatCardRow: React.FC<StatCardRowProps> = ({
  stats,
  columns = 4,
  className = '',
}) => {
  const colClass = columns === 3
    ? 'grid-cols-1 md:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  const getVariantStyle = (variant?: string) => {
    switch (variant) {
      case 'secondary':
        return {
          value: '#D4860A',
          dot: '#D4860A',
          strip: 'linear-gradient(90deg, #D4860A, #E8A020)',
          glow: 'rgba(212,134,10,0.08)',
          border: 'rgba(212,134,10,0.25)',
        };
      case 'tertiary':
        return {
          value: '#4A7C59',
          dot: '#4A7C59',
          strip: 'linear-gradient(90deg, #4A7C59, #6aab7d)',
          glow: 'rgba(74,124,89,0.08)',
          border: 'rgba(74,124,89,0.25)',
        };
      case 'amber':
        return {
          value: '#C8960C',
          dot: '#C8960C',
          strip: 'linear-gradient(90deg, #C8960C, #D4A017)',
          glow: 'rgba(200,150,12,0.08)',
          border: 'rgba(200,150,12,0.25)',
        };
      default: // primary
        return {
          value: '#2D4A2D',
          dot: '#4A6741',
          strip: 'linear-gradient(90deg, #2D4A2D, #4A6741)',
          glow: 'rgba(45,74,45,0.07)',
          border: 'rgba(58,92,53,0.22)',
        };
    }
  };

  return (
    <div className={`grid ${colClass} gap-4 ${className}`}>
      {stats.map((stat, idx) => {
        const s = getVariantStyle(stat.variant);
        return (
          <div
            key={stat.index || idx}
            className="group relative p-6 rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1"
            style={{
              background: '#FAFAF8',
              border: `1px solid ${s.border}`,
              boxShadow: '0 2px 12px rgba(45,74,45,0.06)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 28px rgba(45,74,45,0.12), 0 0 0 1px ${s.border}`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(45,74,45,0.06)';
            }}
          >
            {/* Top accent strip */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] opacity-60 group-hover:opacity-100 transition-opacity rounded-t-2xl"
              style={{ background: s.strip }}
            />

            {/* Subtle bg glow */}
            <div
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl pointer-events-none"
              style={{ background: s.glow }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold" style={{ color: '#6B7B5E' }}>
                  {stat.index} — {stat.label}
                </span>
                <span
                  className="w-2 h-2 rounded-full group-hover:scale-125 transition-transform"
                  style={{ background: s.dot }}
                />
              </div>
              <p className="font-sans text-4xl font-extrabold tracking-tight" style={{ color: s.value }}>
                {stat.value}
              </p>
            </div>

            {stat.subtext && (
              <div
                className="relative z-10 mt-4 pt-3 flex items-center gap-1.5"
                style={{ borderTop: '1px solid rgba(58,92,53,0.1)' }}
              >
                <span className="text-xs font-medium" style={{ color: '#6B7B5E' }}>
                  {stat.subtext}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
