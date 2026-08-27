'use client';

import React from 'react';
import {
  DollarSign,
  IndianRupee,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Building2,
  TrendingUp,
  FileCheck,
} from 'lucide-react';
import { Project, FundingStatus, FundingStage } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDate, getFundingStatusBadge } from '@/lib/utils';

interface Props {
  project: Project;
}

export const FundingDashboard: React.FC<Props> = ({ project }) => {
  const { updateFundingStage, currentRole, currentUser } = useApp();

  const totalFunding = project.totalBudget;
  const releasedFunding = project.releasedBudget;
  const pendingFunding = totalFunding - releasedFunding;
  const releasedPercent = Math.round((releasedFunding / (totalFunding || 1)) * 100);

  const canApprove = currentRole === 'industry' || currentRole === 'faculty' || currentRole === 'admin';
  const canRelease = currentRole === 'industry' || currentRole === 'admin';

  const handleAction = (stage: FundingStage, newStatus: FundingStatus) => {
    updateFundingStage(
      project.id,
      stage.id,
      newStatus,
      `${currentUser.name} (${currentUser.title})`
    );
  };

  return (
    <div className="space-y-6">
      {/* Top 3 Metric Cards: Total / Released / Pending */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Funding */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Total Funding Commitment
            </span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-white font-mono">
              {formatCurrency(totalFunding)}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Committed by {project.industryPartnerName || 'University Innovation Grant'}
            </p>
          </div>
        </div>

        {/* Released Funding */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-emerald-500/20 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Released / Disbursed
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {formatCurrency(releasedFunding)}
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${releasedPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-1.5">{releasedPercent}% of Total Budget Disbursed</p>
          </div>
        </div>

        {/* Pending Funding */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-amber-500/20 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              Pending in Escrow
            </span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-amber-400 font-mono">
              {formatCurrency(pendingFunding)}
            </div>
            <p className="text-xs text-slate-400 mt-1">Released upon Milestone Verification</p>
          </div>
        </div>
      </div>

      {/* 4 Funding Stages Table / Cards */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>4-Stage Milestone Disbursement Pipeline</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Strict release conditions tied to faculty review and industry pilot validation
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-blue-400 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20">
            4 Tranches (30% / 30% / 25% / 15%)
          </span>
        </div>

        <div className="space-y-3">
          {project.fundingStages.map((stage) => {
            const badgeProps = getFundingStatusBadge(stage.status);

            return (
              <div
                key={stage.id}
                className={`p-4 rounded-xl border transition-all space-y-3 ${
                  stage.status === 'released'
                    ? 'bg-slate-950/80 border-emerald-500/30'
                    : stage.status === 'approved'
                    ? 'bg-slate-950/80 border-blue-500/30'
                    : 'bg-slate-950/50 border-slate-800'
                }`}
              >
                {/* Top Row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center">
                      T{stage.stageNumber}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{stage.stageName}</h4>
                      <p className="text-[11px] text-slate-400">
                        {stage.percentage}% of Project Budget
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                      {formatCurrency(stage.amount)}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${badgeProps.className}`}>
                      {badgeProps.label}
                    </span>
                  </div>
                </div>

                {/* Release condition text */}
                <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Release Condition:
                  </span>
                  <p className="text-slate-300 text-xs mt-0.5">{stage.releaseCondition}</p>
                </div>

                {/* Transaction / Approval Meta & Action Trigger */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                  <div className="text-slate-400 font-mono space-x-2">
                    {stage.approvedBy && (
                      <span>Approved by: <strong className="text-slate-200">{stage.approvedBy}</strong></span>
                    )}
                    {stage.disbursementReference && (
                      <span className="text-emerald-400">Ref: {stage.disbursementReference}</span>
                    )}
                  </div>

                  {/* Actions based on stage status */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    {stage.status === 'pending' && (
                      <button
                        onClick={() => handleAction(stage, 'approved')}
                        disabled={!canApprove}
                        className={`px-3 py-1 rounded-lg font-bold text-xs transition-colors cursor-pointer ${
                          canApprove
                            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                        title={!canApprove ? 'Requires Faculty/Industry/Admin role' : ''}
                      >
                        Approve Funding Release
                      </button>
                    )}

                    {stage.status === 'approved' && (
                      <button
                        onClick={() => handleAction(stage, 'released')}
                        disabled={!canRelease}
                        className={`px-3 py-1 rounded-lg font-bold text-xs transition-colors cursor-pointer ${
                          canRelease
                            ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 flex items-center gap-1'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                        title={!canRelease ? 'Requires Industry Partner or Admin role to disburse funds' : ''}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Disburse Funds (Escrow Release)</span>
                      </button>
                    )}

                    {stage.status === 'released' && (
                      <div className="flex items-center gap-1 text-emerald-400 font-semibold text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Disbursed on {formatDate(stage.releasedAt)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
