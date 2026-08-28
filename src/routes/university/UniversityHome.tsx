import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatCardRow } from '../../components/common/StatCardRow';
import { StatusStamp } from '../../components/common/StatusStamp';
import { LifecycleTracker } from '../../components/common/LifecycleTracker';
import { Modal } from '../../components/common/Modal';
import { Challenge } from '../../types';

export const UniversityHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { challenges, projects, formTeam } = useData();

  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [facultyLead, setFacultyLead] = useState(user?.name || 'Academic Principal Investigator');
  const [studentResearchers, setStudentResearchers] = useState('S. Gupta (PostDoc), L. Chen (PhD)');
  const [successToast, setSuccessToast] = useState('');

  const userOrg = (user?.organizationName || user?.institution || '').toLowerCase().trim();
  const userSector = (user?.sectorFocus || '').toLowerCase().trim();
  const userDept = (user?.department || '').toLowerCase().trim();

  const scopedChallenges = user?.role === 'admin'
    ? challenges
    : challenges.filter((c) => {
        // 1. Matches institution name directly
        if (userOrg && c.assignedUniversity) {
          const assigned = c.assignedUniversity.toLowerCase();
          if (assigned.includes(userOrg) || userOrg.includes(assigned)) return true;
        }
        // 2. Matches user's sector focus
        if (userSector && (c.category.toLowerCase().includes(userSector) || userSector.includes(c.category.toLowerCase()))) {
          return true;
        }
        // 3. Matches user's department
        if (userDept && (c.matchedDepartment.toLowerCase().includes(userDept) || userDept.includes(c.matchedDepartment.toLowerCase()))) {
          return true;
        }
        // 4. Show challenges in academic pipeline
        return true;
      });

  const awaitingTeam = scopedChallenges.filter((c) => c.status === 'AWAITING_TEAM');
  const activeProjectsCount = projects.filter((p) => p.kanbanStage !== 'PILOTED').length;
  const proposalCount = projects.filter((p) => p.kanbanStage === 'PROPOSAL_SUBMITTED').length;
  const completedCount = projects.filter((p) => p.kanbanStage === 'APPROVED' || p.kanbanStage === 'PILOTED').length;

  const stats = [
    {
      index: '01',
      label: 'Assigned Challenges',
      value: scopedChallenges.length,
      subtext: `${awaitingTeam.length} pending squad allocation`,
      variant: 'secondary' as const,
    },
    {
      index: '02',
      label: 'Active Projects',
      value: activeProjectsCount,
      subtext: `${projects.length} multidisciplinary dossiers`,
      variant: 'primary' as const,
    },
    {
      index: '03',
      label: 'Proposals Submitted',
      value: proposalCount,
      subtext: 'Under industry & directorate review',
      variant: 'primary' as const,
    },
    {
      index: '04',
      label: 'Completed Initiatives',
      value: completedCount,
      subtext: 'Patents filed & community pilots',
      variant: 'tertiary' as const,
    },
  ];

  const handleOpenTeamModal = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setFacultyLead(user?.name || 'Academic Principal Investigator');
    setIsTeamModalOpen(true);
  };

  const handleFormTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChallenge) return;

    const teamMembersList = studentResearchers.split(',').map((s) => s.trim());
    formTeam(selectedChallenge.id, facultyLead, teamMembersList);

    setIsTeamModalOpen(false);
    setSuccessToast(`Team officially formed for "${selectedChallenge.title}". Moved to Project Kanban.`);
    setTimeout(() => setSuccessToast(''), 5000);
  };

  const institutionDisplay = user?.organizationName || 'University Academic Center';
  const departmentDisplay = user?.department || 'Civic Tech & Engineering Directorate';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#43aeff]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Academic Command Center • {institutionDisplay} ({departmentDisplay})
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              University Representative <span className="text-[#8A5A00]">Overview</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Welcome back, <strong className="text-[#1A2614]">{user?.name || 'Academic Investigator'}</strong>. Manage assigned civic challenges, organize faculty-student research squads, and track translation to industry.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => navigate('/university/assigned-challenges')}
              className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              Assigned Queue ({awaitingTeam.length})
            </button>
            <button
              onClick={() => navigate('/university/projects')}
              className="finanex-button-secondary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              Project Kanban →
            </button>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      {successToast && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>{successToast}</span>
          </div>
          <button onClick={() => setSuccessToast('')} className="text-[#1A2614] hover:opacity-75">
            ✕
          </button>
        </div>
      )}

      {/* Stat Card Row (4 Columns) */}
      <StatCardRow stats={stats} columns={4} />

      {/* Challenges Awaiting Team Formation */}
      <div className="space-y-5">
        <div className="flex justify-between items-end border-b border-[rgba(58,92,53,0.15)] pb-3">
          <div>
            <h3 className="font-sans text-xl sm:text-2xl text-[#1A2614] font-bold tracking-tight">
              Challenges Awaiting Team Formation
            </h3>
            <p className="font-sans text-xs text-[#6B7B5E] mt-0.5">
              High-priority societal problem statements routed to your institution requiring an assigned Principal Investigator and researcher cohort.
            </p>
          </div>
          <span className="font-mono text-xs text-[#ff8262] bg-[#ff8262]/10 px-3 py-1 rounded-full border border-[#ff8262]/30 font-bold">
            {awaitingTeam.length} PENDING ALLOCATION
          </span>
        </div>

        <div className="space-y-4">
          {awaitingTeam.length === 0 ? (
            <div className="p-12 rounded-2xl ss-card text-center font-sans text-[#6B7B5E]">
              All assigned challenges currently have research teams allocated. Check the Project Kanban to monitor progress.
            </div>
          ) : (
            awaitingTeam.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl ss-card p-6 space-y-4 hover:border-[#4A6741]/40 transition-all duration-300 shadow-[0_2px_12px_rgba(45,74,45,0.08)] flex flex-col gap-4 hover:-translate-y-0.5"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-[#43aeff] font-bold">
                      {item.trackingNumber}
                    </span>
                    <StatusStamp
                      label={item.priority}
                      variant={item.priority === 'CRITICAL' ? 'vermilion' : 'copper'}
                      size="sm"
                      dot
                    />
                    <StatusStamp label={item.category} variant="neutral" size="sm" />
                  </div>
                  <div className="font-mono text-xs text-[#10b981] bg-[#10b981]/10 px-2.5 py-0.5 rounded-full border border-[#10b981]/30 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">psychology</span>
                    <span>{item.aiMatchScore}% AI Domain Match</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-sans text-lg sm:text-xl text-[#1A2614] font-bold tracking-tight">
                    {item.title}
                  </h4>
                  <p className="font-sans text-sm text-[#2C3B28] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-mono text-[#6B7B5E]">
                    <span>Origin: <strong className="text-[#1A2614]">{item.citizenOrigin}</strong></span>
                    <span>•</span>
                    <span>Suggested Lab: <strong className="text-[#8A5A00]">{item.matchedDepartment}</strong></span>
                    <span>•</span>
                    <span>Routed: <strong className="text-[#1A2614]">{item.routingDate}</strong></span>
                  </div>
                </div>

                {/* 5-Stage Lifecycle Stepper */}
                <div className="pt-2">
                  <LifecycleTracker currentStage={item.lifecycleStage} compact />
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-[rgba(58,92,53,0.1)] flex justify-end gap-3 font-mono text-xs">
                  <button
                    onClick={() => navigate('/university/assigned-challenges')}
                    className="finanex-button-secondary text-xs font-mono py-2 px-4 cursor-pointer"
                  >
                    View Full Brief
                  </button>
                  <button
                    onClick={() => handleOpenTeamModal(item)}
                    className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">group_add</span>
                    <span>Form Research Team</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Secondary Bottom Split Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Upcoming Milestone Deadlines */}
        <div className="rounded-2xl ss-card p-6 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
          <h4 className="font-sans text-base text-[#1A2614] font-bold border-b border-[rgba(58,92,53,0.15)] pb-3 mb-4 flex items-center justify-between">
            <span>Upcoming Milestone Deadlines</span>
            <span className="font-mono text-xs text-[#6B7B5E]">Q3/Q4 2026</span>
          </h4>
          <div className="space-y-3 font-sans text-xs">
            {projects.slice(0, 2).map((proj, idx) => (
              <div key={proj.id || idx} className="p-3 rounded-2xl border border-[rgba(58,92,53,0.15)] bg-white/[0.02] flex justify-between items-center">
                <div>
                  <p className="font-bold text-[#1A2614] text-sm">{proj.trackingId}: {proj.title}</p>
                  <p className="text-[#6B7B5E] mt-0.5">{proj.milestones[0]?.title || 'Baseline Specification'}</p>
                </div>
                <span className="font-mono text-[#cf55fe] font-bold text-xs bg-[#cf55fe]/10 px-2.5 py-1 rounded-full border border-[#cf55fe]/30">
                  {proj.milestones[0]?.dueDate || 'OCT 30'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Co-Development Inquiries */}
        <div className="rounded-2xl ss-card p-6 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
          <h4 className="font-sans text-base text-[#1A2614] font-bold border-b border-[rgba(58,92,53,0.15)] pb-3 mb-4 flex items-center justify-between">
            <span>Recent Industry Inquiries</span>
            <span className="font-mono text-xs text-[#f59e0b] bg-[#f59e0b]/10 px-2 py-0.5 rounded-full border border-[#f59e0b]/30">ACTIVE ALLIANCES</span>
          </h4>
          <div className="space-y-3 font-sans text-xs">
            <div className="p-3 rounded-2xl border border-[rgba(58,92,53,0.15)] bg-white/[0.02] flex justify-between items-center">
              <div>
                <p className="font-bold text-[#1A2614] text-sm">Apex Industrial Consortia</p>
                <p className="text-[#6B7B5E] mt-0.5">Expressed interest in Solar Desalination Prototyping</p>
              </div>
              <button
                onClick={() => navigate('/industry/collaborations')}
                className="finanex-button-secondary font-mono text-[11px] py-1.5 px-3 cursor-pointer"
              >
                Review
              </button>
            </div>
            <div className="p-3 rounded-2xl border border-[rgba(58,92,53,0.15)] bg-white/[0.02] flex justify-between items-center">
              <div>
                <p className="font-bold text-[#1A2614] text-sm">GridDynamics Energy Partners</p>
                <p className="text-[#6B7B5E] mt-0.5">Requested telemetry data package for clean power translation</p>
              </div>
              <button
                onClick={() => navigate('/industry/collaborations')}
                className="finanex-button-secondary font-mono text-[11px] py-1.5 px-3 cursor-pointer"
              >
                Review
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Form Team Modal */}
      <Modal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        title="Form Multidisciplinary Research Team"
        subtitle={`Challenge Protocol: ${selectedChallenge?.trackingNumber}`}
        footer={
          <>
            <button
              onClick={() => setIsTeamModalOpen(false)}
              className="finanex-button-secondary text-xs font-mono py-2 px-4 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleFormTeamSubmit}
              className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase tracking-wider cursor-pointer"
            >
              Confirm Team Assignment
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-[rgba(58,92,53,0.15)] text-xs">
            <p className="font-bold text-[#1A2614] text-sm mb-1">{selectedChallenge?.title}</p>
            <p className="text-[#6B7B5E] leading-relaxed">{selectedChallenge?.description}</p>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Lead Academic Principal Investigator (PI)
            </label>
            <input
              type="text"
              value={facultyLead}
              onChange={(e) => setFacultyLead(e.target.value)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Student / PostDoc Research Cohort
            </label>
            <input
              type="text"
              value={studentResearchers}
              onChange={(e) => setStudentResearchers(e.target.value)}
              placeholder="e.g. S. Gupta (PostDoc), L. Chen (PhD)"
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] font-mono text-[11px] text-[#6B7B5E]">
            ℹ️ Forming this team will transition the challenge status to <strong className="text-[#1A2614]">TEAM_FORMED</strong> and instantiate a new Kanban tracking card.
          </div>
        </div>
      </Modal>
    </div>
  );
};
