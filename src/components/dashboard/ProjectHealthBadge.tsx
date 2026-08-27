import React from 'react';
import { ProjectHealth } from '@/types';
import { getHealthBadgeProps } from '@/lib/utils';

interface Props {
  health: ProjectHealth;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ProjectHealthBadge: React.FC<Props> = ({ health, size = 'md', showLabel = true }) => {
  const props = getHealthBadgeProps(health);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3 py-1.5 gap-2 font-semibold',
  };

  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border ${props.colorClass} ${sizeClasses[size]}`}
    >
      <span className={`rounded-full ${props.dotClass} ${dotSizes[size]} ${health === 'at_risk' || health === 'delayed' ? 'animate-ping opacity-75' : ''}`} />
      <span className={`rounded-full ${props.dotClass} ${dotSizes[size]}`} />
      {showLabel && <span>{props.label}</span>}
    </span>
  );
};
