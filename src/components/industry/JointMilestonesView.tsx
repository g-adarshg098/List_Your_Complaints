'use client';

import React from 'react';
import { Handshake, GraduationCap, Building2, Calendar, FileCheck, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';

export const JointMilestonesView: React.FC = () => {
  const { projects } = useApp();

  // Aggregate all joint milestones across all projects
  const allJointMilestones = projects.flatMap((p) =>
    p.jointMilestones.map((jm) => ({
      ...jm,
      projectTitle: p.title,
      projectNumber: p.projectNumber,
      projectId: p.id,
      industryPartnerName: p.industryPartnerName || 'Industry Partner',
    }))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Handshake className="w-5 h-5 text-indigo-400" />
              <span>Cross-Organizational Joint Milestones Matrix</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
              {allJointMilestones.length} Joint Gates
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Bi-directional responsibility mapping detailing University technical deliverables versus Industry validation criteria.
          </p>
        </div>
      </div>

      {/* List of Joint Milestones */}
      <div className="space-y-4">
        {allJointMilestones.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/40 rounded-2xl border border-slate-800">
            No joint milestones created yet. Link an Industry Partner to define cross-organizational milestones.
          </div>
        ) : (
          allJointMilestones.map((jm) => (
            <div
              key={jm.id}
              className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 hover:border-slate-700 transition-all text-slate-100"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
                    {jm.projectNumber} • {jm.projectTitle}
                  </span>
                  <h3 className="font-bold text-white text-sm mt-0.5">{jm.title}</h3>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Due: {formatDate(jm.dueDate)}
                  </span>
                  {jm.fundingStageName && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono font-semibold border border-emerald-500/20">
                      {jm.fundingStageName}
                    </span>
                  )}
                </div>
              </div>

              {/* Dual Responsibility Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* University Responsibility */}
                <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-xs">
                      <GraduationCap className="w-4 h-4" />
                      University Responsibility
                    </span>
                    {jm.facultyApprovalRequired && (
                      <span className="text-[9px] uppercase font-bold text-slate-500 font-mono">
                        Approval Required
                      </span>
                    )}
                  </div>
                  <p className="text-slate-300 leading-relaxed">{jm.universityResponsibility}</p>
                </div>

                {/* Industry Responsibility */}
                <div className="p-4 rounded-xl bg-slate-950/80 border border-indigo-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-400 flex items-center gap-1.5 text-xs">
                      <Building2 className="w-4 h-4" />
                      Industry Responsibility ({jm.industryPartnerName})
                    </span>
                    {jm.industryApprovalRequired && (
                      <span className="text-[9px] uppercase font-bold text-slate-500 font-mono">
                        Approval Required
                      </span>
                    )}
                  </div>
                  <p className="text-slate-300 leading-relaxed">{jm.industryResponsibility}</p>
                </div>
              </div>

              {/* Deliverable & Status */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Target Deliverable:</span>
                  <span className="font-semibold text-slate-200">{jm.deliverable}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Gate Status:</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {jm.status.replace(/_/g, ' ').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
