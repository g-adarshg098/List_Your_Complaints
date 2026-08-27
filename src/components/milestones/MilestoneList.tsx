'use client';

import React, { useState } from 'react';
import {
  ListTodo,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Send,
  GraduationCap,
  Building2,
  ShieldCheck,
  Plus,
  Handshake,
  MessageSquare,
  FileText,
  Calendar,
  User,
  ExternalLink,
} from 'lucide-react';
import { Milestone, Project, MilestoneStatus } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatDate, getMilestoneStatusBadge } from '@/lib/utils';
import { ReviewWorkflowModal } from './ReviewWorkflowModal';
import { CreateMilestoneModal } from './CreateMilestoneModal';
import { CreateJointMilestoneModal } from './CreateJointMilestoneModal';

interface Props {
  project: Project;
}

export const MilestoneList: React.FC<Props> = ({ project }) => {
  const { currentRole, currentUser, submitMilestone } = useApp();
  const [selectedMilestoneForReview, setSelectedMilestoneForReview] = useState<Milestone | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [selectedMilestoneForSubmit, setSelectedMilestoneForSubmit] = useState<Milestone | null>(null);
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreateJointModalOpen, setIsCreateJointModalOpen] = useState(false);

  const totalPercentage = project.milestones.reduce((acc, m) => acc + m.percentageWeight, 0);

  const handleOpenSubmit = (ms: Milestone) => {
    setSelectedMilestoneForSubmit(ms);
    setSubmissionNotes(`Completed deliverables for Milestone ${ms.milestoneNumber}: ${ms.name}`);
    setIsSubmitModalOpen(true);
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMilestoneForSubmit) return;
    submitMilestone(project.id, selectedMilestoneForSubmit.id, submissionNotes);
    setIsSubmitModalOpen(false);
    setSelectedMilestoneForSubmit(null);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar with % Allocation & Actions */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ListTodo className="w-5 h-5 text-blue-400" />
              <span>Project Milestones & Joint Review Gates</span>
            </h2>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-bold ${
                totalPercentage === 100
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}
            >
              {totalPercentage}% Allocated
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Dual-review approval architecture requiring Faculty Mentor and Industry Partner validation.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
          >
            <Plus className="w-4 h-4" />
            <span>Add Milestone</span>
          </button>

          {project.isIndustryLinked && (
            <button
              onClick={() => setIsCreateJointModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-indigo-500/40"
            >
              <Handshake className="w-4 h-4" />
              <span>Create Joint Milestone</span>
            </button>
          )}
        </div>
      </div>

      {/* Milestone Cards List */}
      <div className="space-y-4">
        {project.milestones.map((ms) => {
          const badgeProps = getMilestoneStatusBadge(ms.status);
          const isJoint = ms.isJointMilestone;
          const matchingJoint = project.jointMilestones.find((jm) => jm.milestoneId === ms.id);

          return (
            <div
              key={ms.id}
              className={`p-6 rounded-2xl bg-slate-900/90 border transition-all shadow-xl space-y-4 ${
                ms.status === 'approved'
                  ? 'border-emerald-500/30'
                  : ms.status === 'delayed'
                  ? 'border-rose-500/40 bg-rose-950/10'
                  : ms.status === 'submitted' || ms.status === 'under_review'
                  ? 'border-blue-500/40'
                  : 'border-slate-800'
              }`}
            >
              {/* Top Row: Milestone Info & Status */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 text-blue-400 font-mono font-bold text-sm flex items-center justify-center">
                    M{ms.milestoneNumber}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-sm">{ms.name}</h3>
                      {isJoint && (
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
                          <Handshake className="w-3 h-3" />
                          Joint Milestone
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(ms.startDate)} ➔ {formatDate(ms.dueDate)}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <User className="w-3 h-3 text-blue-400" />
                        {ms.responsiblePerson} ({ms.responsibleRole})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
                    {ms.percentageWeight}% Weight
                  </span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${badgeProps.className}`}>
                    {badgeProps.label}
                  </span>
                </div>
              </div>

              {/* Description & Deliverables */}
              <div className="space-y-2 text-xs">
                <p className="text-slate-300">{ms.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ms.deliverablesSummary.map((del, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300 text-[11px] flex items-center gap-1"
                    >
                      <FileText className="w-3 h-3 text-blue-400" />
                      <span>{del}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Joint Milestone Responsibility Matrix (if joint) */}
              {matchingJoint && (
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-indigo-500/20 text-xs space-y-2">
                  <div className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">
                    Joint Responsibility Allocation Matrix:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="font-semibold text-emerald-400 flex items-center gap-1 text-[11px]">
                        <GraduationCap className="w-3.5 h-3.5" />
                        University Responsibility:
                      </span>
                      <p className="text-slate-300 text-[11px] mt-1">{matchingJoint.universityResponsibility}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="font-semibold text-indigo-400 flex items-center gap-1 text-[11px]">
                        <Building2 className="w-3.5 h-3.5" />
                        Industry Responsibility:
                      </span>
                      <p className="text-slate-300 text-[11px] mt-1">{matchingJoint.industryResponsibility}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 3-Tier Dual Review Gate Status Badges */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-800/60 text-xs">
                {/* Faculty Review Status */}
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-300 flex items-center gap-1.5 text-[11px]">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                      Faculty Review:
                    </span>
                    <p className="text-[11px] text-slate-400 italic">
                      {ms.facultyReview.feedback ? `"${ms.facultyReview.feedback}"` : 'Pending faculty evaluation'}
                    </p>
                    {ms.facultyReview.reviewerName && (
                      <p className="text-[10px] text-slate-500 font-mono">By {ms.facultyReview.reviewerName}</p>
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                      ms.facultyReview.status === 'approved'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : ms.facultyReview.status === 'rejected'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {ms.facultyReview.status.toUpperCase()}
                  </span>
                </div>

                {/* Industry Review Status */}
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-300 flex items-center gap-1.5 text-[11px]">
                      <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                      Industry Review:
                    </span>
                    <p className="text-[11px] text-slate-400 italic">
                      {ms.industryReview.feedback ? `"${ms.industryReview.feedback}"` : 'Pending industry validation'}
                    </p>
                    {ms.industryReview.reviewerName && (
                      <p className="text-[10px] text-slate-500 font-mono">By {ms.industryReview.reviewerName}</p>
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                      ms.industryReview.status === 'approved'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : ms.industryReview.status === 'rejected'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {ms.industryReview.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Action Buttons for Roles */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs">
                <span className="text-[10px] font-mono text-slate-500">
                  {ms.submissionDate ? `Submitted on ${formatDate(ms.submissionDate)}` : 'Awaiting Submission'}
                </span>

                <div className="flex items-center gap-2">
                  {/* Student Submit Button */}
                  {(ms.status === 'not_started' || ms.status === 'in_progress' || ms.status === 'delayed' || ms.status === 'rejected') && (
                    <button
                      onClick={() => handleOpenSubmit(ms)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1.5 text-xs transition-colors cursor-pointer shadow-md shadow-blue-600/20"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Deliverables</span>
                    </button>
                  )}

                  {/* Review Button for Faculty / Industry / Admin */}
                  <button
                    onClick={() => setSelectedMilestoneForReview(ms)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center gap-1.5 text-xs transition-colors cursor-pointer border border-slate-700"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                    <span>Review Milestone</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Review */}
      {selectedMilestoneForReview && (
        <ReviewWorkflowModal
          isOpen={!!selectedMilestoneForReview}
          onClose={() => setSelectedMilestoneForReview(null)}
          milestone={selectedMilestoneForReview}
          projectId={project.id}
        />
      )}

      {/* Modal for Student Deliverables Submission */}
      {isSubmitModalOpen && selectedMilestoneForSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-slate-100">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Send className="w-4 h-4 text-blue-400" />
              <span>Submit Milestone {selectedMilestoneForSubmit.milestoneNumber} Deliverables</span>
            </h3>
            <p className="text-xs text-slate-400">{selectedMilestoneForSubmit.name}</p>

            <form onSubmit={handleConfirmSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Submission Notes & Verification Summary:
                </label>
                <textarea
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Deliverable Artifact Link (Supabase Storage):
                </label>
                <input
                  type="text"
                  defaultValue="/storage/docs/milestone_deliverable_bundle.zip"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 shadow-md shadow-blue-600/30"
                >
                  Confirm Submission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Creating Milestone */}
      <CreateMilestoneModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        projectId={project.id}
        nextNumber={project.milestones.length + 1}
      />

      {/* Modal for Creating Joint Milestone */}
      <CreateJointMilestoneModal
        isOpen={isCreateJointModalOpen}
        onClose={() => setIsCreateJointModalOpen(false)}
        project={project}
      />
    </div>
  );
};
