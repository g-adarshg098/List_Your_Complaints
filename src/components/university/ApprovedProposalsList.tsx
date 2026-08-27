'use client';

import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  IndianRupee,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  PlusCircle,
  FileText,
  Search,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TechnicalProposal } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CreateProjectModal } from '@/components/projects/CreateProjectModal';

export const ApprovedProposalsList: React.FC = () => {
  const { proposals } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProposalForModal, setSelectedProposalForModal] = useState<string | null>(null);

  const filteredProposals = proposals.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.proposalNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.studentTeamName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-blue-400" />
              <span>Approved University Technical Proposals</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
              University Collaboration Feeds
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Only approved technical proposals from the University Collaboration module can be used to establish a Project Baseline.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search proposals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Grid of Approved Proposals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProposals.map((prop) => (
          <div
            key={prop.id}
            className={`p-6 rounded-2xl bg-slate-900/90 border transition-all shadow-xl space-y-4 flex flex-col justify-between ${
              prop.isProjectCreated
                ? 'border-slate-800 bg-slate-900/50'
                : 'border-blue-500/40 bg-blue-950/10 hover:border-blue-500/80 ring-1 ring-blue-500/20'
            }`}
          >
            <div className="space-y-3">
              {/* Proposal Number & Approval Tag */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 text-xs">
                <span className="font-mono font-bold text-blue-400">{prop.proposalNumber}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center gap-1 border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" />
                  Approved by {prop.approvalAuthority}
                </span>
              </div>

              {/* Title & University */}
              <div>
                <h3 className="font-bold text-white text-sm leading-snug">{prop.title}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {prop.university} • <span className="text-slate-300">{prop.department}</span>
                </p>
              </div>

              {/* Team & Faculty Mentor */}
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <Users className="w-3 h-3 text-blue-400" />
                    Assigned Team:
                  </span>
                  <p className="font-semibold text-slate-200 mt-0.5">{prop.studentTeamName}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 text-indigo-400" />
                    Faculty Mentor:
                  </span>
                  <p className="font-semibold text-slate-200 mt-0.5">{prop.facultyMentorName}</p>
                </div>
              </div>

              {/* Objectives */}
              <div className="space-y-1 text-xs">
                <span className="text-[10px] uppercase font-bold text-slate-400">Objectives:</span>
                <ul className="space-y-1">
                  {prop.objectives.slice(0, 2).map((obj, i) => (
                    <li key={i} className="text-slate-300 text-[11px] line-clamp-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Budget & Duration */}
              <div className="flex items-center justify-between text-xs pt-1 font-mono">
                <span className="text-emerald-400 font-bold">{formatCurrency(prop.estimatedBudget)}</span>
                <span className="text-slate-400">{prop.durationMonths} Months Duration</span>
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[10px] text-slate-500 font-mono">
                Approved: {formatDate(prop.approvedDate)}
              </span>

              {prop.isProjectCreated ? (
                <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Project Baseline Established</span>
                </span>
              ) : (
                <button
                  onClick={() => setSelectedProposalForModal(prop.id)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Establish Project Baseline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal for creation */}
      {selectedProposalForModal && (
        <CreateProjectModal
          isOpen={!!selectedProposalForModal}
          onClose={() => setSelectedProposalForModal(null)}
          preselectedProposalId={selectedProposalForModal}
        />
      )}
    </div>
  );
};
