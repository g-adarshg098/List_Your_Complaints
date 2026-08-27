'use client';

import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MessageSquare,
  GraduationCap,
  Building2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Milestone, ReviewStatus } from '@/types';
import { useApp } from '@/context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  milestone: Milestone;
  projectId: string;
}

export const ReviewWorkflowModal: React.FC<Props> = ({
  isOpen,
  onClose,
  milestone,
  projectId,
}) => {
  const { reviewMilestone, currentRole, currentUser } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<ReviewStatus>('approved');
  const [feedback, setFeedback] = useState('');

  if (!isOpen) return null;

  // Determine reviewer role
  const reviewerRole: 'faculty' | 'industry' | 'admin' =
    currentRole === 'industry'
      ? 'industry'
      : currentRole === 'admin'
      ? 'admin'
      : 'faculty';

  const roleLabels = {
    faculty: 'Faculty Mentor Review',
    industry: 'Industry Partner Validation Review',
    admin: 'Platform Admin Final Sign-off',
  };

  const roleIcons = {
    faculty: GraduationCap,
    industry: Building2,
    admin: ShieldCheck,
  };

  const RoleIcon = roleIcons[reviewerRole];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    reviewMilestone(
      projectId,
      milestone.id,
      reviewerRole,
      `${currentUser.name} (${currentUser.title})`,
      selectedStatus,
      feedback || `Milestone ${selectedStatus} by ${currentUser.name}`
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-xl w-full flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 bg-gradient-to-r from-blue-950/60 to-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <RoleIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">{roleLabels[reviewerRole]}</h2>
              <p className="text-xs text-slate-400">Milestone {milestone.milestoneNumber}: {milestone.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Milestone Details Card */}
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-300">Deliverables Attached:</span>
              <span className="font-mono text-blue-400 font-bold">{milestone.percentageWeight}% Weight</span>
            </div>
            <ul className="space-y-1">
              {milestone.deliverablesSummary.map((del, i) => (
                <li key={i} className="text-slate-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  <span>{del}</span>
                </li>
              ))}
            </ul>
            {milestone.submissionNotes && (
              <div className="mt-2 pt-2 border-t border-slate-800">
                <span className="text-[10px] font-bold uppercase text-slate-500">Student Submission Notes:</span>
                <p className="text-slate-300 italic mt-0.5">{milestone.submissionNotes}</p>
              </div>
            )}
          </div>

          {/* Decision Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Review Decision:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedStatus('approved')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  selectedStatus === 'approved'
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-xs">Approve</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedStatus('changes_requested')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  selectedStatus === 'changes_requested'
                    ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <span className="text-xs">Request Changes</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedStatus('rejected')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  selectedStatus === 'rejected'
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <XCircle className="w-5 h-5 text-rose-400" />
                <span className="text-xs">Reject</span>
              </button>
            </div>
          </div>

          {/* Feedback text */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Feedback & Evaluation Notes:</span>
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={3}
              placeholder="Provide technical evaluation, test parameter verification, or required modifications..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
            >
              <span>Submit Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
