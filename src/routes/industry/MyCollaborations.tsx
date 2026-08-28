import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatusStamp } from '../../components/common/StatusStamp';
import { LifecycleTracker } from '../../components/common/LifecycleTracker';

export const MyCollaborations: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { collaborations, projects } = useData();

  const [notification, setNotification] = useState('');

  const handleDownloadMOU = (code: string) => {
    const collab = collaborations.find((c) => c.code === code);
    const content = `STATUTORY CO-DEVELOPMENT MEMORANDUM OF UNDERSTANDING\n=======================================================\n\nMoU Reference: ${code}\nInitiative: ${collab?.title || 'Joint Industry Translation'}\nCorporate Partner: ${collab?.corporateLiaison || companyDisplay}\nPartner University: ${collab?.universityPartner || 'Accredited Academic Institution'}\nLead Academic PI: ${collab?.leadAcademicPI || 'Assigned PI'}\nCapital Commitment: ${collab?.budgetCommitted || '$120,000'}\nPartnership Stage: ${collab?.partnershipStage || 'STAGE 4: CO-DEVELOPMENT'}\nStatus: ${collab?.status || 'AGREEMENT_FINALIZED'}\nTimestamp: ${new Date().toISOString()}\n\nThis statutory document certifies formal co-development under the National Innovation Framework.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `MoU_${code}_Statutory_Agreement.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotification(`Statutory Co-Development Agreement for ${code} downloaded.`);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleInspectWorkspace = (collab: typeof collaborations[0]) => {
    const matchingProject = projects.find(
      (p) => p.title.toLowerCase() === collab.title.toLowerCase() || p.trackingId === collab.code
    ) || projects[0];

    if (matchingProject) {
      navigate(`/university/project-detail?projectId=${encodeURIComponent(matchingProject.id)}`);
    } else {
      navigate('/university/projects');
    }
  };

  const companyDisplay = user?.organizationName || 'Corporate Innovation Consortia';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Corporate Alliances Ledger • {companyDisplay}
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Active Industry <span className="text-[#8A5A00]">Alliances</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Track multi-lateral joint ventures, testbed deployments, funding pledges, and milestone deliveries with accredited university partners.
            </p>
          </div>
          <button
            onClick={() => navigate('/industry/opportunities')}
            className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer"
          >
            + New Collaboration
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            {notification}
          </span>
          <button onClick={() => setNotification('')} className="text-[#10b981] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Collaborations Cards List */}
      <div className="space-y-5">
        {collaborations.length === 0 ? (
          <div className="p-12 rounded-2xl ss-card text-center font-sans text-[#6B7B5E]">
            No active corporate alliances yet. Explore open research opportunities to submit an Expression of Interest.
          </div>
        ) : (
          collaborations.map((collab) => (
            <div
              key={collab.id}
              className="group rounded-2xl ss-card p-6 space-y-5 hover:border-[#4A6741]/40 transition-all duration-300 shadow-[0_2px_12px_rgba(45,74,45,0.08)] hover:-translate-y-0.5"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[rgba(58,92,53,0.15)] pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-[#43aeff]">{collab.code}</span>
                    <StatusStamp label={collab.stageBadge} variant="copper" size="sm" dot />
                    <StatusStamp label={collab.status} variant="green" size="sm" />
                  </div>
                  <h3 className="font-sans text-xl text-[#1A2614] font-bold tracking-tight">
                    {collab.title}
                  </h3>
                  <p className="font-sans text-xs text-[#6B7B5E]">
                    Academic Partner: <strong className="text-[#1A2614]">{collab.universityPartner}</strong> (Lead PI: {collab.leadAcademicPI})
                  </p>
                </div>

                <div className="bg-white/[0.02] border border-[rgba(58,92,53,0.15)] rounded-2xl p-4 text-xs font-mono text-right min-w-[220px]">
                  <span className="text-[#6B7B5E] text-[10px] uppercase block font-semibold">Corporate Resource Commitment</span>
                  <span className="font-sans text-[#10b981] font-bold text-base block mt-0.5">{collab.budgetCommitted}</span>
                  <span className="text-[10px] text-[#6B7B5E] mt-1 block">
                    Liaison: {collab.corporateLiaison || user?.name}
                  </span>
                </div>
              </div>

              {/* Partnership Stage & Upcoming Milestone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] space-y-1">
                  <span className="font-mono text-[10px] text-[#cf55fe] uppercase font-bold block">Current Joint Milestone</span>
                  <p className="font-bold text-[#1A2614] text-sm">{collab.nextMilestone}</p>
                  <p className="font-mono text-xs text-[#6B7B5E]">Target Delivery: {collab.nextMilestoneDate}</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] space-y-1">
                  <span className="font-mono text-[10px] text-[#43aeff] uppercase font-bold block">Statutory Governance</span>
                  <p className="font-bold text-[#1A2614] text-sm">Bi-Weekly Directorate Audit Protocol</p>
                  <p className="text-[#6B7B5E] font-sans">Next joint review cycle on schedule</p>
                </div>
              </div>

              {/* Lifecycle */}
              <div className="pt-2">
                <LifecycleTracker currentStage={collab.lifecycleStage} compact />
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-[rgba(58,92,53,0.1)] flex justify-end gap-3 font-mono text-xs">
                <button
                  onClick={() => handleDownloadMOU(collab.code)}
                  className="finanex-button-secondary text-xs font-mono py-2 px-4 flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  Download Executed MoU
                </button>
                <button
                  onClick={() => handleInspectWorkspace(collab)}
                  className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase cursor-pointer"
                >
                  Inspect Shared Workspace →
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
