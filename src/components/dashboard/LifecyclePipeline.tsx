'use client';

import React from 'react';
import {
  FileCheck,
  ShieldCheck,
  CalendarDays,
  Code2,
  CheckCircle2,
  Building2,
  Rocket,
  Award,
  Sparkles,
  Send,
  Trophy,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { ProjectStage } from '@/types';
import { STAGES_LIST, getStageDetails } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

interface Props {
  currentStage: ProjectStage;
  projectId?: string;
  allowTransition?: boolean;
}

export const LifecyclePipeline: React.FC<Props> = ({
  currentStage,
  projectId,
  allowTransition = true,
}) => {
  const { updateProjectStage, currentRole } = useApp();
  const currentStageDetails = getStageDetails(currentStage);

  const stageIcons: Record<string, React.ElementType> = {
    FileCheck,
    ShieldCheck,
    CalendarDays,
    Code2,
    CheckCircle2,
    Building2,
    Rocket,
    Award,
    Sparkles,
    Send,
    Trophy,
  };

  const handleStageClick = (stageId: ProjectStage) => {
    if (allowTransition && projectId && (currentRole === 'admin' || currentRole === 'faculty')) {
      updateProjectStage(projectId, stageId);
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl text-slate-100">
      {/* Prominent Current Stage Callout */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
            Active Lifecycle Stage
          </span>
          <div className="flex items-center gap-2.5 mt-1">
            <span className="text-xl font-extrabold text-white tracking-wide">
              {currentStageDetails.order}. {currentStageDetails.label}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold border border-blue-500/30">
              Stage {currentStageDetails.order} of 11
            </span>
          </div>
        </div>

        <div className="text-xs text-slate-400 text-right">
          <p className="font-medium text-slate-300">Phase Completion</p>
          <p className="font-mono text-blue-400 font-bold text-sm">
            {Math.round((currentStageDetails.order / 11) * 100)}% Through Pipeline
          </p>
        </div>
      </div>

      {/* 11-Stage Horizontal Stepper with Interactive Nodes */}
      <div className="relative overflow-x-auto pb-4 pt-2">
        <div className="flex items-center min-w-[950px] justify-between relative px-2">
          {/* Connector line behind stages */}
          <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-800 -translate-y-1/2 z-0" />

          {STAGES_LIST.map((stage, idx) => {
            const isCompleted = stage.order < currentStageDetails.order;
            const isCurrent = stage.id === currentStage;
            const isFuture = stage.order > currentStageDetails.order;
            const IconComponent = stageIcons[stage.icon] || FileCheck;

            return (
              <div
                key={stage.id}
                onClick={() => handleStageClick(stage.id)}
                className={`relative z-10 flex flex-col items-center group cursor-pointer transition-all ${
                  isCurrent ? 'scale-110' : ''
                }`}
                title={`Stage ${stage.order}: ${stage.label}`}
              >
                {/* Node circle */}
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs transition-all shadow-lg ${
                    isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-500/30 shadow-blue-500/40 animate-pulse'
                      : isCompleted
                      ? 'bg-emerald-600/90 text-white shadow-emerald-500/20'
                      : 'bg-slate-800/90 text-slate-400 border border-slate-700/80 group-hover:border-slate-500 group-hover:text-slate-200'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <IconComponent className="w-5 h-5" />
                  )}
                </div>

                {/* Stage number & label */}
                <div className="mt-2 text-center max-w-[80px]">
                  <span
                    className={`block text-[10px] font-mono font-semibold ${
                      isCurrent
                        ? 'text-blue-400 font-bold'
                        : isCompleted
                        ? 'text-emerald-400'
                        : 'text-slate-400'
                    }`}
                  >
                    Step {stage.order}
                  </span>
                  <span
                    className={`block text-[10px] font-medium leading-tight mt-0.5 truncate ${
                      isCurrent
                        ? 'text-white font-bold'
                        : isCompleted
                        ? 'text-slate-300'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
