'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  CheckCircle,
  FileText,
  Calendar,
  IndianRupee,
  Building,
  GraduationCap,
  Users,
  Target,
  Sparkles,
  AlertTriangle,
  FileCheck2,
  Copy,
  Check,
} from 'lucide-react';
import { Project, BaselineStatus } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate, getBaselineBadgeProps } from '@/lib/utils';

interface Props {
  project: Project;
}

export const BaselineManager: React.FC<Props> = ({ project }) => {
  const { updateBaselineStatus, currentRole, currentUser } = useApp();
  const [isCopied, setIsCopied] = useState(false);
  const baseline = project.baseline;
  const badgeProps = getBaselineBadgeProps(baseline.status);

  const canConfirm = currentRole === 'faculty' || currentRole === 'admin';
  const canLock = currentRole === 'admin';

  const copyHash = () => {
    if (baseline.integrityHash) {
      navigator.clipboard.writeText(baseline.integrityHash);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Status & Action Controls */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/40 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold shadow-lg ${
              baseline.status === 'locked'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : baseline.status === 'confirmed'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
            }`}
          >
            {baseline.status === 'locked' ? (
              <Lock className="w-6 h-6" />
            ) : baseline.status === 'confirmed' ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <FileCheck2 className="w-6 h-6" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">Project Baseline Status:</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badgeProps.className}`}>
                {badgeProps.label.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {baseline.status === 'locked'
                ? 'Project baseline is locked and cryptographically sealed against scope creep.'
                : baseline.status === 'confirmed'
                ? 'Project baseline confirmed by faculty mentor. Awaiting admin final cryptographic lock.'
                : 'Draft baseline established from Technical Proposal. Pending review & confirmation.'}
            </p>
          </div>
        </div>

        {/* State Transition Actions */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          {baseline.status === 'draft' && (
            <button
              onClick={() => updateBaselineStatus(project.id, 'confirmed', `${currentUser.name} (${currentUser.title})`)}
              disabled={!canConfirm}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                canConfirm
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
              title={!canConfirm ? 'Only Faculty Mentor or Admin can confirm baseline' : ''}
            >
              <CheckCircle className="w-4 h-4" />
              <span>Confirm Project Baseline</span>
            </button>
          )}

          {baseline.status === 'confirmed' && (
            <button
              onClick={() => updateBaselineStatus(project.id, 'locked', `${currentUser.name} (${currentUser.title})`)}
              disabled={!canLock}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                canLock
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
              title={!canLock ? 'Only Platform Admin can lock the baseline' : ''}
            >
              <Lock className="w-4 h-4" />
              <span>Lock Baseline (SHA-256 Seal)</span>
            </button>
          )}

          {baseline.status === 'locked' && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Project Baseline Successfully Established & Locked</span>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation & Lock Metadata Seals */}
      {(baseline.confirmedBy || baseline.lockedBy) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {baseline.confirmedBy && (
            <div className="p-4 rounded-xl bg-slate-900/80 border border-blue-500/20 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-400 shrink-0" />
              <div className="text-xs">
                <p className="text-slate-400 font-medium">Confirmed By:</p>
                <p className="font-semibold text-slate-200">{baseline.confirmedBy}</p>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">{formatDate(baseline.confirmedAt)}</p>
              </div>
            </div>
          )}

          {baseline.lockedBy && (
            <div className="p-4 rounded-xl bg-slate-900/80 border border-emerald-500/20 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-xs">
                  <p className="text-slate-400 font-medium">Locked By Admin:</p>
                  <p className="font-semibold text-slate-200">{baseline.lockedBy}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{formatDate(baseline.lockedAt)}</p>
                </div>
              </div>
              {baseline.integrityHash && (
                <button
                  onClick={copyHash}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-mono text-emerald-400 flex items-center gap-1 border border-slate-700"
                  title="Copy SHA-256 Integrity Hash"
                >
                  {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{isCopied ? 'Copied' : 'Hash Seal'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* 15 Baseline Fields Display (Grid & Detail Cards) */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl">
        <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <span>Complete Baseline Specification</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            Linked to Source Proposal {project.sourceProposalNumber}
          </span>
        </div>

        {/* Essential Key-Value Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400">Project Identifier</span>
            <p className="text-sm font-bold text-blue-400 font-mono mt-1">{baseline.projectNumber}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 md:col-span-2">
            <span className="text-[10px] uppercase font-bold text-slate-400">Project Title</span>
            <p className="text-sm font-bold text-slate-100 mt-1">{baseline.projectTitle}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
              University & Department
            </span>
            <p className="font-semibold text-slate-200 mt-1">{baseline.university}</p>
            <p className="text-[11px] text-slate-400">{baseline.department}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              Assigned Student Team
            </span>
            <p className="font-semibold text-blue-300 mt-1">{baseline.studentTeamName}</p>
            <p className="text-[11px] text-slate-400">Lead: {project.studentTeamName}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Building className="w-3.5 h-3.5 text-indigo-400" />
              Industry Partner
            </span>
            <p className="font-semibold text-indigo-300 mt-1">
              {baseline.industryPartnerName || 'No Industry Partner Linked'}
            </p>
            <p className="text-[11px] text-slate-400">Faculty Mentor: {baseline.facultyMentorName}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Baseline Timeline
            </span>
            <p className="font-semibold text-slate-200 mt-1">
              {formatDate(baseline.startDate)} ➔ {formatDate(baseline.endDate)}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
              Allocated Budget
            </span>
            <p className="font-bold text-emerald-400 font-mono text-sm mt-1">{formatCurrency(baseline.budget)}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Target className="w-3.5 h-3.5 text-amber-400" />
              Deliverables Committed
            </span>
            <p className="font-bold text-slate-200 mt-1">{baseline.deliverables.length} Deliverable Items</p>
          </div>
        </div>

        {/* Problem Statement & Scope */}
        <div className="space-y-4 text-xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Problem Statement
            </span>
            <p className="mt-1.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 leading-relaxed">
              {baseline.problemStatement}
            </p>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Approved Scope of Work
            </span>
            <p className="mt-1.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 leading-relaxed">
              {baseline.scope}
            </p>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Project Objectives
            </span>
            <ul className="mt-1.5 space-y-1.5">
              {baseline.objectives.map((obj, i) => (
                <li key={i} className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 text-slate-300 flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 font-bold text-[10px] flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Committed Deliverables
            </span>
            <div className="mt-1.5 grid grid-cols-1 md:grid-cols-2 gap-2">
              {baseline.deliverables.map((del, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 text-slate-300 flex items-center gap-2"
                >
                  <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate">{del}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Success & Acceptance Criteria
            </span>
            <ul className="mt-1.5 space-y-1.5">
              {baseline.successCriteria.map((crit, i) => (
                <li
                  key={i}
                  className="p-2.5 rounded-lg bg-slate-950/70 border border-emerald-500/20 text-slate-300 flex items-start gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{crit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
