'use client';

import React from 'react';
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Calendar,
  IndianRupee,
  Activity,
  Layers,
} from 'lucide-react';
import { Project } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { ProjectHealthBadge } from './ProjectHealthBadge';

interface Props {
  project: Project;
}

export const MetricsCards: React.FC<Props> = ({ project }) => {
  const totalMilestones = project.milestones.length;
  const completedMilestones = project.milestones.filter((m) => m.status === 'approved').length;
  const delayedMilestones = project.milestones.filter((m) => m.status === 'delayed').length;
  const pendingMilestones = totalMilestones - completedMilestones;

  // Compute days until expected completion
  const now = new Date().getTime();
  const deadline = new Date(project.expectedCompletionDate).getTime();
  const diffDays = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));

  const budgetUtilizationPercent = Math.round(
    (project.releasedBudget / (project.totalBudget || 1)) * 100
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {/* 1. Overall Progress */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Overall Progress
          </span>
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-white font-mono">
              {project.progressPercentage}%
            </span>
            <ProjectHealthBadge health={project.health} size="sm" />
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
            <div
              className="bg-blue-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${project.progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Completed Milestones */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Completed Milestones
          </span>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-black text-emerald-400 font-mono">
            {completedMilestones} <span className="text-xs text-slate-400 font-normal">/ {totalMilestones}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {Math.round((completedMilestones / (totalMilestones || 1)) * 100)}% Milestone Gates Cleared
          </p>
        </div>
      </div>

      {/* 3. Pending Milestones */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Pending Milestones
          </span>
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-black text-amber-400 font-mono">{pendingMilestones}</div>
          <p className="text-[11px] text-slate-400 mt-1">Under Execution / Review</p>
        </div>
      </div>

      {/* 4. Delayed Milestones */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Delayed Milestones
          </span>
          <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className={`text-2xl font-black font-mono ${delayedMilestones > 0 ? 'text-rose-400' : 'text-slate-400'}`}>
            {delayedMilestones}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {delayedMilestones > 0 ? 'Action Required Immediately' : 'Zero Schedule Bottlenecks'}
          </p>
        </div>
      </div>

      {/* 5. Upcoming Deadline */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Target Completion
          </span>
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Calendar className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-sm font-bold text-slate-100 truncate">{formatDate(project.expectedCompletionDate)}</div>
          <p className="text-[11px] text-indigo-300 font-mono mt-1">
            {diffDays > 0 ? `${diffDays} Days Remaining` : 'Target Achieved'}
          </p>
        </div>
      </div>

      {/* 6. Budget Utilization */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Budget Utilization
          </span>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <IndianRupee className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-sm font-bold text-emerald-400 font-mono truncate">
            {formatCurrency(project.releasedBudget)}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            of {formatCurrency(project.totalBudget)} ({budgetUtilizationPercent}%)
          </p>
        </div>
      </div>
    </div>
  );
};
