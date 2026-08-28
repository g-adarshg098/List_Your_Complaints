import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { LedgerTable, Column } from '../../components/common/LedgerTable';
import { StatusStamp } from '../../components/common/StatusStamp';
import { LifecycleTracker } from '../../components/common/LifecycleTracker';
import { Modal } from '../../components/common/Modal';
import { Challenge } from '../../types';

export const AssignedChallenges: React.FC = () => {
  const { user } = useAuth();
  const { challenges, formTeam } = useData();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedPriority, setSelectedPriority] = useState<string>('ALL');
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [isBriefModalOpen, setIsBriefModalOpen] = useState(false);
  const [facultyLead, setFacultyLead] = useState(user?.name || 'Academic Principal Investigator');
  const [teamMembers, setTeamMembers] = useState('A. Sen (PhD), R. Mehta (PostDoc)');
  const [notification, setNotification] = useState('');

  const categories = ['ALL', 'Water & Agriculture', 'Civic Healthcare', 'Urban Ecology', 'Clean Energy & Food', 'Energy Infrastructure'];
  const priorities = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'];

  const userOrg = (user?.organizationName || user?.institution || '').toLowerCase().trim();
  const userSector = (user?.sectorFocus || '').toLowerCase().trim();
  const userDept = (user?.department || '').toLowerCase().trim();

  // Scope base challenges to university representative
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

  // Filter challenges
  const filtered = scopedChallenges.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
      c.citizenOrigin.toLowerCase().includes(search.toLowerCase()) ||
      c.matchedDepartment.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || c.category.includes(selectedCategory);
    const matchesPriority = selectedPriority === 'ALL' || c.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  const handleFormTeamClick = (c: Challenge) => {
    setSelectedChallenge(c);
    setFacultyLead(user?.name || 'Academic Principal Investigator');
    setIsTeamModalOpen(true);
  };

  const handleViewBriefClick = (c: Challenge) => {
    setSelectedChallenge(c);
    setIsBriefModalOpen(true);
  };

  const handleConfirmTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChallenge) return;

    formTeam(selectedChallenge.id, facultyLead, teamMembers.split(',').map((t) => t.trim()));

    setIsTeamModalOpen(false);
    setNotification(`Team assigned for ${selectedChallenge.trackingNumber}. Status updated to TEAM_FORMED and registered in Project Kanban.`);
    setTimeout(() => setNotification(''), 4000);
  };

  const columns: Column<Challenge>[] = [
    {
      header: 'Protocol / Title',
      accessor: (item) => (
        <div className="min-w-0 max-w-full space-y-1 overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#43aeff]">
              {item.trackingNumber}
            </span>
            <span className="font-mono text-[10px] text-[#6B7B5E]">
              • {item.routingDate}
            </span>
          </div>
          <p
            className="min-w-0 truncate font-bold text-[#1A2614] hover:text-[#4A6741] transition-colors cursor-pointer"
            onClick={() => handleViewBriefClick(item)}
            title={item.title}
          >
            {item.title}
          </p>
          <p className="min-w-0 break-words text-xs text-[#6B7B5E]">
            Origin: {item.citizenOrigin}
          </p>
        </div>
      ),
      width: '38%',
    },
    {
      header: 'AI Category & Department Match',
      accessor: (item) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <StatusStamp label={item.category} variant="neutral" size="sm" />
            <span className="font-mono text-[11px] text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded-full border border-[#10b981]/30 font-bold">
              {item.aiMatchScore}%
            </span>
          </div>
          <p className="font-mono text-xs text-[#2C3B28]">
            {item.matchedDepartment}
          </p>
        </div>
      ),
      width: '26%',
    },
    {
      header: 'Priority',
      accessor: (item) => (
        <StatusStamp
          label={item.priority}
          variant={item.priority === 'CRITICAL' ? 'vermilion' : item.priority === 'HIGH' ? 'copper' : 'neutral'}
          size="sm"
          dot
        />
      ),
      width: '12%',
    },
    {
      header: 'Status',
      accessor: (item) => (
        <StatusStamp
          label={item.status.replace('_', ' ')}
          variant={item.status === 'AWAITING_TEAM' ? 'urgent' : item.status === 'TEAM_FORMED' ? 'navy' : 'approved'}
          size="sm"
        />
      ),
      width: '14%',
    },
    {
      header: 'Action',
      accessor: (item) => (
        <div className="flex items-center gap-2">
          {item.status === 'AWAITING_TEAM' ? (
            <button
              onClick={() => handleFormTeamClick(item)}
              className="finanex-button-primary text-xs font-mono py-1.5 px-3.5 uppercase tracking-wider font-bold cursor-pointer"
            >
              Form Team
            </button>
          ) : (
            <span className="font-mono text-xs text-[#10b981] flex items-center gap-1 font-bold">
              <span className="material-symbols-outlined text-sm">verified</span>
              {item.leadPI ? item.leadPI.split(' ')[0] + ' Squad' : 'Allocated'}
            </span>
          )}
        </div>
      ),
      width: '10%',
    },
  ];

  const institutionDisplay = user?.organizationName || 'University Academic Center';
  const departmentDisplay = user?.department || 'Academic Engineering & R&D Labs';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#43aeff]" />
            <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
              Statutory Challenge Dispatch • {institutionDisplay} ({departmentDisplay})
            </span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
            Assigned Challenges <span className="text-[#8A5A00]">Ledger</span>
          </h2>
          <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
            Official statutory registry of societal problems routed by the National Directorate to your accredited research faculty.
          </p>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            {notification}
          </span>
          <button onClick={() => setNotification('')} className="text-[#10b981] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="rounded-2xl ss-card p-5 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search protocol number, keywords, citizen origin, or lab..."
            className="w-full bg-[#030712] border border-white/15 rounded-2xl pl-10 pr-4 py-2.5 font-sans text-sm text-white focus:outline-none focus:border-[#cf55fe] focus:shadow-[0_0_15px_rgba(207,85,254,0.2)] transition-all"
          />
          <span className="material-symbols-outlined absolute left-3 top-3 text-[#6B7B5E] text-base">
            search
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 items-center">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
          >
            {priorities.map((prio) => (
              <option key={prio} value={prio}>
                Priority: {prio}
              </option>
            ))}
          </select>

          <span className="font-mono text-xs text-[#6B7B5E] ml-2">
            Showing <strong className="text-[#1A2614]">{filtered.length}</strong> of {scopedChallenges.length}
          </span>
        </div>
      </div>

      {/* Main Ledger Table */}
      <LedgerTable
        data={filtered}
        columns={columns}
        keyExtractor={(item) => item.id}
        showIndex={true}
        emptyMessage="No assigned challenges matching the specified filter criteria."
      />

      {/* Form Team Modal */}
      <Modal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        title="Form Faculty Research Team"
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
              onClick={handleConfirmTeam}
              className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase tracking-wider cursor-pointer"
            >
              Commit Team Allocation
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
              Principal Investigator (Faculty Lead)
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
              Student / Research Fellows
            </label>
            <input
              type="text"
              value={teamMembers}
              onChange={(e) => setTeamMembers(e.target.value)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] font-mono text-[11px] text-[#6B7B5E]">
            Allocating a team automatically moves this filing from the Assigned Queue to your active Project Kanban board.
          </div>
        </div>
      </Modal>

      {/* View Brief Modal */}
      <Modal
        isOpen={isBriefModalOpen}
        onClose={() => setIsBriefModalOpen(false)}
        title={selectedChallenge?.title || 'Challenge Brief'}
        subtitle={`Statutory Protocol: ${selectedChallenge?.trackingNumber} • Priority: ${selectedChallenge?.priority}`}
        footer={
          <button
            onClick={() => setIsBriefModalOpen(false)}
            className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase tracking-wider cursor-pointer"
          >
            Close Dossier
          </button>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl border border-[rgba(58,92,53,0.15)] bg-white/[0.02] text-xs space-y-2">
            <p className="text-[#2C3B28] leading-relaxed">{selectedChallenge?.description}</p>
            <div className="pt-3 border-t border-[rgba(58,92,53,0.15)] flex justify-between font-mono text-[11px] text-[#6B7B5E]">
              <span>Origin: <strong className="text-[#1A2614]">{selectedChallenge?.citizenOrigin}</strong></span>
              <span>AI Match: <strong className="text-[#10b981]">{selectedChallenge?.aiMatchScore}%</strong></span>
            </div>
          </div>

          {/* Photographic or Video Proof Media Evidence if Attached */}
          {selectedChallenge?.proofAttachment && (
            <div className="p-4 rounded-2xl border border-[rgba(58,92,53,0.15)] bg-[#030712] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#cf55fe] text-lg">
                    {selectedChallenge.proofAttachment.type === 'video' ? 'videocam' : 'image'}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1A2614]">
                    Ground Proof Attachment: {selectedChallenge.proofAttachment.name}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded-full border border-[#10b981]/30">
                  {selectedChallenge.proofAttachment.type.toUpperCase()} ({selectedChallenge.proofAttachment.size || 'Verified'})
                </span>
              </div>

              {selectedChallenge.proofAttachment.dataUrl && (
                <div className="rounded-xl overflow-hidden border border-[rgba(58,92,53,0.15)] bg-black/40 flex items-center justify-center max-h-[320px]">
                  {selectedChallenge.proofAttachment.type === 'image' ? (
                    <img
                      src={selectedChallenge.proofAttachment.dataUrl}
                      alt={selectedChallenge.proofAttachment.name}
                      className="w-full max-h-[320px] object-contain rounded-xl"
                    />
                  ) : (
                    <video
                      src={selectedChallenge.proofAttachment.dataUrl}
                      controls
                      className="w-full max-h-[320px] rounded-xl"
                    >
                      Your browser does not support video.
                    </video>
                  )}
                </div>
              )}
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-bold text-[#1A2614] uppercase mb-2">Lifecycle Position</h4>
            <LifecycleTracker currentStage={selectedChallenge?.lifecycleStage || 'university'} />
          </div>
        </div>
      </Modal>
    </div>
  );
};
