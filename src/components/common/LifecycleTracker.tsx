import React from 'react';
import { LifecycleStage } from '../../types';

interface LifecycleTrackerProps {
  currentStage: LifecycleStage;
  className?: string;
  compact?: boolean;
}

const STAGES: { id: LifecycleStage; label: string; index: string; icon: string }[] = [
  { id: 'citizen',     label: 'Citizen Filing', index: '01', icon: 'groups' },
  { id: 'ai_screening',label: 'AI Screening',   index: '02', icon: 'smart_toy' },
  { id: 'university',  label: 'University Lab', index: '03', icon: 'school' },
  { id: 'industry',    label: 'Industry Pilot', index: '04', icon: 'factory' },
  { id: 'impact',      label: 'Societal Impact',index: '05', icon: 'public' },
];

const STAGE_ORDER: Record<LifecycleStage, number> = {
  citizen: 1, ai_screening: 2, university: 3, industry: 4, impact: 5,
};

export const LifecycleTracker: React.FC<LifecycleTrackerProps> = ({
  currentStage,
  className = '',
  compact = false,
}) => {
  const currentStep = STAGE_ORDER[currentStage] || 1;

  if (compact) {
    return (
      <div className={`flex flex-wrap items-center gap-1.5 font-mono text-[10px] ${className}`}>
        {STAGES.map((s, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;
          return (
            <React.Fragment key={s.id}>
              <span
                className="px-2.5 py-1 rounded-full uppercase tracking-wider transition-all font-semibold"
                style={
                  isCurrent
                    ? { background: '#2D4A2D', color: '#E8F0E4', boxShadow: '0 0 10px rgba(45,74,45,0.3)' }
                    : isDone
                    ? { background: 'rgba(74,124,89,0.12)', color: '#4A7C59', border: '1px solid rgba(74,124,89,0.3)' }
                    : { background: '#E8E4DC', color: '#6B7B5E', border: '1px solid rgba(107,123,94,0.2)' }
                }
              >
                {isDone ? '✓ ' : ''}{s.label}
              </span>
              {idx < STAGES.length - 1 && (
                <span style={{ color: isDone ? '#4A7C59' : '#B5B09C' }}>→</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`w-full py-2 ${className}`}>
      <div
        className="flex flex-wrap md:flex-nowrap items-center justify-between rounded-2xl p-4 gap-2"
        style={{ background: '#FAFAF8', border: '1px solid rgba(58,92,53,0.15)', boxShadow: '0 2px 8px rgba(45,74,45,0.06)' }}
      >
        {STAGES.map((s, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <div key={s.id} className="flex-1 flex items-center min-w-[120px]">
              <div className="flex items-center gap-2.5">
                {/* Step circle */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs transition-all duration-300 flex-shrink-0"
                  style={
                    isCurrent
                      ? { background: '#2D4A2D', color: '#E8F0E4', boxShadow: '0 0 14px rgba(45,74,45,0.4)' }
                      : isDone
                      ? { background: '#4A7C59', color: '#fff' }
                      : { background: '#E8E4DC', color: '#6B7B5E', border: '1px solid rgba(107,123,94,0.25)' }
                  }
                >
                  {isDone
                    ? <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    : <span className="font-bold text-xs">{s.index}</span>
                  }
                </div>

                {/* Label */}
                <span
                  className="font-mono text-[10px] uppercase tracking-wider font-semibold hidden sm:block"
                  style={
                    isCurrent ? { color: '#2D4A2D' }
                    : isDone   ? { color: '#4A7C59' }
                    : { color: '#6B7B5E' }
                  }
                >
                  {s.label}
                </span>
              </div>

              {/* Connector line */}
              {idx < STAGES.length - 1 && (
                <div
                  className="flex-1 mx-3 h-[2px] hidden md:block rounded-full transition-all duration-500"
                  style={{
                    background: isDone
                      ? 'linear-gradient(90deg, #4A7C59, #6aab7d)'
                      : isCurrent
                      ? 'linear-gradient(90deg, #2D4A2D, rgba(45,74,45,0.15))'
                      : 'rgba(107,123,94,0.15)',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
