import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ProjectHealth, ProjectStage, BaselineStatus, MilestoneStatus, FundingStatus, PilotStatus } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString?: string): string {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString?: string): string {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}

export const STAGES_LIST: { id: ProjectStage; label: string; order: number; icon: string }[] = [
  { id: 'proposal_approved', label: 'Proposal Approved', order: 1, icon: 'FileCheck' },
  { id: 'project_baseline', label: 'Project Baseline', order: 2, icon: 'ShieldCheck' },
  { id: 'planning', label: 'Planning', order: 3, icon: 'CalendarDays' },
  { id: 'development', label: 'Development', order: 4, icon: 'Code2' },
  { id: 'milestone_review', label: 'Milestone Review', order: 5, icon: 'CheckCircle2' },
  { id: 'industry_validation', label: 'Industry Validation', order: 6, icon: 'Building2' },
  { id: 'pilot', label: 'Industry Pilot', order: 7, icon: 'Rocket' },
  { id: 'final_review', label: 'Final Review', order: 8, icon: 'Award' },
  { id: 'ip_tech_transfer', label: 'IP / Tech Transfer', order: 9, icon: 'Sparkles' },
  { id: 'final_submission', label: 'Final Submission', order: 10, icon: 'Send' },
  { id: 'completed', label: 'Completed', order: 11, icon: 'Trophy' },
];

export function getStageDetails(stage: ProjectStage) {
  return STAGES_LIST.find((s) => s.id === stage) || {
    id: stage,
    label: stage.replace(/_/g, ' ').toUpperCase(),
    order: 1,
    icon: 'Activity',
  };
}

export function getHealthBadgeProps(health: ProjectHealth) {
  switch (health) {
    case 'on_track':
      return {
        label: 'On Track',
        colorClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
        dotClass: 'bg-emerald-500',
        emoji: '🟢',
      };
    case 'at_risk':
      return {
        label: 'At Risk',
        colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
        dotClass: 'bg-amber-500',
        emoji: '🟡',
      };
    case 'delayed':
      return {
        label: 'Delayed',
        colorClass: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
        dotClass: 'bg-rose-500',
        emoji: '🔴',
      };
    case 'completed':
      return {
        label: 'Completed',
        colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
        dotClass: 'bg-blue-500',
        emoji: '🔵',
      };
  }
}

export function getBaselineBadgeProps(status: BaselineStatus) {
  switch (status) {
    case 'draft':
      return {
        label: 'Draft',
        className: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300',
      };
    case 'confirmed':
      return {
        label: 'Confirmed',
        className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border-blue-300',
      };
    case 'locked':
      return {
        label: 'Locked',
        className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-400',
      };
  }
}

export function getMilestoneStatusBadge(status: MilestoneStatus) {
  switch (status) {
    case 'not_started':
      return { label: 'Not Started', className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' };
    case 'in_progress':
      return { label: 'In Progress', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' };
    case 'submitted':
      return { label: 'Submitted', className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' };
    case 'under_review':
      return { label: 'Under Review', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' };
    case 'approved':
      return { label: 'Approved', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' };
    case 'rejected':
      return { label: 'Rejected', className: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' };
    case 'delayed':
      return { label: 'Delayed', className: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 animate-pulse' };
  }
}

export function getFundingStatusBadge(status: FundingStatus) {
  switch (status) {
    case 'pending':
      return { label: 'Pending', className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' };
    case 'approved':
      return { label: 'Approved', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' };
    case 'released':
      return { label: 'Released', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' };
    case 'rejected':
      return { label: 'Rejected', className: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' };
  }
}

export function getPilotStatusBadge(status: PilotStatus) {
  switch (status) {
    case 'planned':
      return { label: 'Planned', className: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' };
    case 'in_progress':
      return { label: 'In Progress', className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' };
    case 'testing':
      return { label: 'Live Testing', className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' };
    case 'validated':
      return { label: 'Validated', className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' };
    case 'needs_improvement':
      return { label: 'Needs Improvement', className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' };
    case 'completed':
      return { label: 'Completed', className: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300' };
  }
}

export function getIPStatusBadge(status: string) {
  switch (status) {
    case 'not_started':
      return { label: 'Not Started', className: 'bg-slate-800 text-slate-400' };
    case 'under_review':
      return { label: 'Under Review', className: 'bg-amber-500/20 text-amber-300' };
    case 'filed':
      return { label: 'Patent Filed', className: 'bg-blue-500/20 text-blue-300' };
    case 'approved':
      return { label: 'IP Approved', className: 'bg-emerald-500/20 text-emerald-300' };
    case 'transferred':
      return { label: 'Commercialized / Transferred', className: 'bg-purple-500/20 text-purple-300' };
    case 'in_discussion':
      return { label: 'In Discussion', className: 'bg-indigo-500/20 text-indigo-300' };
    case 'agreement_drafted':
      return { label: 'Deed Drafted', className: 'bg-cyan-500/20 text-cyan-300' };
    case 'signed':
      return { label: 'Executed & Signed', className: 'bg-emerald-500/20 text-emerald-300' };
    default:
      return { label: status, className: 'bg-slate-800 text-slate-300' };
  }
}

