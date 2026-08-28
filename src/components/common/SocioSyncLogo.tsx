import React from 'react';

interface SocioSyncLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  /** 'gradient' = green-amber gradient (light bg), 'white' = white mark (dark bg), 'dark' = dark green mark */
  variant?: 'gradient' | 'white' | 'dark';
}

export const SocioSyncLogo: React.FC<SocioSyncLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  showSubtitle = false,
  variant = 'gradient',
}) => {
  const sizeDimensions = {
    sm: { icon: 'w-7 h-9',   text: 'text-base',           sub: 'text-[8px]' },
    md: { icon: 'w-9 h-11',  text: 'text-xl',             sub: 'text-[9px]' },
    lg: { icon: 'w-12 h-16', text: 'text-2xl sm:text-3xl', sub: 'text-[10px]' },
    xl: { icon: 'w-16 h-20', text: 'text-4xl sm:text-5xl', sub: 'text-xs' },
  }[size];

  // Colors per variant
  const markColor =
    variant === 'white'    ? '#E8F0E4'
    : variant === 'dark'   ? '#2D4A2D'
    : 'url(#ssGreenAmber)'; // gradient default

  const textColor =
    variant === 'white'    ? '#E8F0E4'
    : variant === 'dark'   ? '#1A2614'
    : '#1A2614';

  const accentColor =
    variant === 'white'    ? '#D4A017'
    : '#D4A017';

  const subColor =
    variant === 'white'    ? 'rgba(232,240,228,0.6)'
    : '#6B7B5E';

  const dropShadow =
    variant === 'white'
      ? 'drop-shadow-[0_0_10px_rgba(212,160,23,0.3)]'
      : 'drop-shadow-[0_0_10px_rgba(74,103,65,0.25)]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Icon Mark */}
      <div className={`relative ${sizeDimensions.icon} flex-shrink-0 flex items-center justify-center`}>
        <svg
          viewBox="0 0 200 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${dropShadow}`}
        >
          <defs>
            <linearGradient id="ssGreenAmber" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#4A6741" />
              <stop offset="55%"  stopColor="#D4A017" />
              <stop offset="100%" stopColor="#C8960C" />
            </linearGradient>
          </defs>

          {/* Top S block */}
          <path
            d="M 30 15 L 170 15 L 170 85 C 170 85 148 40 100 40 C 60 40 58 78 88 108 L 135 152 L 30 55 Z"
            fill={markColor}
          />
          {/* Bottom S block */}
          <path
            d="M 170 285 L 30 285 L 30 215 C 30 215 52 260 100 260 C 140 260 142 222 112 192 L 65 148 L 170 245 Z"
            fill={markColor}
          />
        </svg>
      </div>

      {/* Typography */}
      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center">
            <span
              className={`font-sans ${sizeDimensions.text} font-black tracking-tight`}
              style={{ color: textColor }}
            >
              Socio
              <span style={{ color: accentColor }}>Sync</span>
            </span>
          </div>
          {showSubtitle && (
            <span
              className={`font-mono ${sizeDimensions.sub} uppercase tracking-[0.2em] font-semibold mt-0.5`}
              style={{ color: subColor }}
            >
              Civic Innovation Platform
            </span>
          )}
        </div>
      )}
    </div>
  );
};
