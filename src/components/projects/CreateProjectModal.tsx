'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  X,
  GraduationCap,
  Building2,
  Users,
  Calendar,
  IndianRupee,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  Clock,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TechnicalProposal } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  preselectedProposalId?: string;
}

export const CreateProjectModal: React.FC<Props> = ({
  isOpen,
  onClose,
  preselectedProposalId,
}) => {
  const router = useRouter();
  const { proposals, partners, createProjectFromProposal } = useApp();

  const [selectedProposalId, setSelectedProposalId] = useState<string>(
    preselectedProposalId || proposals[0]?.id || ''
  );
  const [selectedIndustryPartnerId, setSelectedIndustryPartnerId] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdProjectId, setCreatedProjectId] = useState<string>('');

  if (!isOpen) return null;

  const selectedProposal = proposals.find((p) => p.id === selectedProposalId);
  const confirmedPartners = partners.filter((p) => p.status === 'confirmed');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProposalId) return;

    const newProj = createProjectFromProposal(selectedProposalId, {
      industryPartnerId: selectedIndustryPartnerId || undefined,
    });

    if (newProj) {
      setCreatedProjectId(newProj.id);
      setIsSuccess(true);
    }
  };

  const handleFinish = () => {
    setIsSuccess(false);
    onClose();
    if (createdProjectId) {
      router.push(`/projects/${createdProjectId}?tab=baseline`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-gradient-to-r from-blue-950/60 to-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Create Project from Approved Proposal</h2>
              <p className="text-xs text-slate-400">
                Direct dependency ingestion from University Collaboration & Industry Partnership modules
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {isSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">Project Baseline Successfully Established!</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                All 11 baseline fields, deliverables, milestone structures, and student team rosters have been automatically bound from Technical Proposal <strong>{selectedProposal?.proposalNumber}</strong>.
              </p>
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-left text-xs max-w-md mx-auto space-y-1 font-mono">
                <div className="text-blue-400 font-bold">Baseline Status: DRAFT</div>
                <div className="text-slate-400">Title: {selectedProposal?.title}</div>
                <div className="text-slate-400">Budget: {formatCurrency(selectedProposal?.estimatedBudget || 0)}</div>
                <div className="text-slate-400">Duration: {selectedProposal?.durationMonths} Months</div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCreate} className="space-y-6">
              {/* Dependency 1: Select Approved Proposal */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>1. Select Approved Technical Proposal (University Module)</span>
                </label>
                <select
                  value={selectedProposalId}
                  onChange={(e) => setSelectedProposalId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  required
                >
                  {proposals.map((prop) => (
                    <option key={prop.id} value={prop.id}>
                      {prop.proposalNumber} — {prop.title} ({prop.university}) {prop.isProjectCreated ? '• [Already Baselined]' : '• [Eligible for Baseline]'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Automatically Populated Metadata Preview Box */}
              {selectedProposal && (
                <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Auto-Populated Parameters from Proposal
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                      Approved by {selectedProposal.approvalAuthority}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-medium">Project Title:</span>
                      <p className="font-semibold text-slate-100 mt-0.5">{selectedProposal.title}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium">University & Department:</span>
                      <p className="font-semibold text-slate-100 mt-0.5">
                        {selectedProposal.university} • {selectedProposal.department}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium">Assigned Student Team:</span>
                      <p className="font-semibold text-blue-400 mt-0.5 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {selectedProposal.studentTeamName}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium">Faculty Mentor:</span>
                      <p className="font-semibold text-indigo-300 mt-0.5">{selectedProposal.facultyMentorName}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium">Approved Duration:</span>
                      <p className="font-semibold text-slate-100 mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {selectedProposal.durationMonths} Months
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium">Allocated Budget:</span>
                      <p className="font-semibold text-emerald-400 mt-0.5 font-mono">
                        {formatCurrency(selectedProposal.estimatedBudget)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 font-medium text-xs">Problem Statement:</span>
                    <p className="text-slate-300 text-xs mt-1 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                      {selectedProposal.problemStatement}
                    </p>
                  </div>

                  <div>
                    <span className="text-slate-400 font-medium text-xs">Approved Objectives:</span>
                    <ul className="mt-1 space-y-1">
                      {selectedProposal.objectives.map((obj, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-blue-400 font-bold">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-slate-400 font-medium text-xs">Expected Deliverables:</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {selectedProposal.expectedDeliverables.map((del, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-slate-300"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Dependency 2: Optional Link Confirmed Industry Partner */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  <span>2. Link Confirmed Industry Partner (Industry Module — Optional at Baseline)</span>
                </label>
                <select
                  value={selectedIndustryPartnerId}
                  onChange={(e) => setSelectedIndustryPartnerId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                >
                  <option value="">-- No Industry Partner Linked (University Solo Project) --</option>
                  {confirmedPartners.map((partner) => (
                    <option key={partner.id} value={partner.id}>
                      {partner.name} — {partner.partnershipType} (₹{partner.fundingCommitment.toLocaleString('en-IN')} Commitment)
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-400">
                  Linking a confirmed partner will automatically configure joint milestones, industry mentorship, and funding stages.
                </p>
              </div>

              {/* Confirm baseline action */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Establish Project Baseline</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer when success */}
        {isSuccess && (
          <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-blue-600/30"
            >
              <span>Go to Project Baseline Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
