import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  className?: string;
  barColor?: string;
  showLabel?: boolean;
}

export function Progress({
  value,
  max = 100,
  className,
  barColor = "bg-[#0A2540]",
  showLabel = false
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full space-y-1", className)}>
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
        <div
          className={cn("h-full transition-all duration-500 ease-out rounded-full", barColor)}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between text-[11px] text-slate-500 font-medium">
          <span>{percentage.toFixed(0)}% Completed</span>
          <span>{value}/{max}</span>
        </div>
      )}
    </div>
  );
}
