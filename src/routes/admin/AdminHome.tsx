import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatCardRow } from '../../components/common/StatCardRow';
import { LedgerTable, Column } from '../../components/common/LedgerTable';
import { StatusStamp } from '../../components/common/StatusStamp';
import { Modal } from '../../components/common/Modal';
import { Challenge } from '../../types';

export const AdminHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { challenges, addChallenge } = useData();

  const [isNewEntryModalOpen, setIsNewEntryModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Water Security');
  const [newSubmitter, setNewSubmitter] = useState('Municipal Environmental Board');
  const [notification, setNotification] = useState('');

  const pendingTriageCount = challenges.filter((c) => c.status === 'AWAITING_TEAM').length;

  const stats = [
    {
      index: '01',
      label: 'Active Challenges',
      value: challenges.length + 1240,
      subtext: 'In university & industry pipelines',
      variant: 'primary' as const,
    },
    {
      index: '02',
      label: 'Citizen Intakes',
      value: challenges.length + 8920,
      subtext: '+142 in last 24 hours',
      variant: 'primary' as const,
    },
    {
      index: '03',
      label: 'Pending AI Triage',
      value: pendingTriageCount,
      subtext: 'Requires administrative routing',
      variant: 'secondary' as const,
    },
    {
      index: '04',
      label: 'System Status',
      value: 'NOMINAL',
      subtext: '99.98% uptime across nodes',
      variant: 'tertiary' as const,
    },
  ];

  const handleCreateNewEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const created = addChallenge({
      title: newTitle,
      description: 'Administrative direct submission into national innovation ledger.',
      category: newCategory,
      priority: 'HIGH',
      citizenOrigin: newSubmitter,
    });

    setIsNewEntryModalOpen(false);
    setNewTitle('');
    setNotification(`New statutory intake recorded: ${created.trackingNumber}`);
    setTimeout(() => setNotification(''), 4000);
  };

  const columns: Column<Challenge>[] = [
    {
      header: 'Tracking ID / Protocol',
      accessor: (item) => (
        <div>
          <span className="font-mono text-xs font-bold text-[#43aeff] block">{item.trackingNumber}</span>
          <span className="font-bold text-[#1A2614] text-sm">{item.title}</span>
          <p className="text-xs text-[#6B7B5E] mt-0.5">Submitter: {item.citizenOrigin}</p>
        </div>
      ),
      width: '40%',
    },
    {
      header: 'Sector',
      accessor: (item) => <StatusStamp label={item.category} variant="neutral" size="sm" />,
      width: '18%',
    },
    {
      header: 'Assigned Target',
      accessor: (item) => (
        <span className="font-mono text-xs text-[#1A2614] font-bold">
          {item.assignedUniversity || 'Pending Directorate Routing'}
        </span>
      ),
      width: '22%',
    },
    {
      header: 'Timestamp',
      accessor: (item) => <span className="font-mono text-xs text-[#6B7B5E]">{item.routingDate}</span>,
      width: '10%',
    },
    {
      header: 'Status',
      accessor: (item) => (
        <StatusStamp
          label={item.status.replace('_', ' ')}
          variant={item.status === 'AWAITING_TEAM' ? 'urgent' : item.status === 'TEAM_FORMED' ? 'navy' : 'approved'}
          size="sm"
          dot
        />
      ),
      width: '10%',
    },
  ];

  const directorateDisplay = user?.organizationName || 'National Science Directorate';
  const branchDisplay = user?.department || 'Statutory Registry & Triage Wing';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Directorate General • {directorateDisplay} ({branchDisplay})
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Registry <span className="finanex-gradient-text">Overview</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Welcome back, <strong className="text-[#1A2614]">{user?.name || 'Administrator'}</strong> ({user?.designation || 'Directorate Registrar'}). Macro telemetry of national societal innovation pipelines, citizen intakes, and academic-industry translation metrics.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setIsNewEntryModalOpen(true)}
              className="finanex-button-secondary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              + Record Statutory Intake
            </button>
            <button
              onClick={() => navigate('/admin/challenge-queue')}
              className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              Triage Queue ({pendingTriageCount})
            </button>
          </div>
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

      {/* 4-Stat Metric Row */}
      <StatCardRow stats={stats} columns={4} />

      {/* Recent Filings Ledger */}
      <div className="space-y-5">
        <div className="flex justify-between items-end border-b border-[rgba(58,92,53,0.15)] pb-3">
          <div>
            <h3 className="font-sans text-xl sm:text-2xl text-[#1A2614] font-bold tracking-tight">
              Recent Statutory Filings Ledger
            </h3>
            <p className="font-sans text-xs text-[#6B7B5E] mt-0.5">
              Chronological log of verified citizen challenges, AI triage flags, and university allocation dispatches.
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/challenge-queue')}
            className="font-mono text-xs text-[#cf55fe] hover:text-[#ff8262] transition-colors"
          >
            Moderate Queue →
          </button>
        </div>

        <LedgerTable
          data={challenges.slice(0, 5)}
          columns={columns}
          keyExtractor={(item) => item.id}
          showIndex={true}
        />
      </div>

      {/* Record Intake Modal */}
      <Modal
        isOpen={isNewEntryModalOpen}
        onClose={() => setIsNewEntryModalOpen(false)}
        title="Direct Statutory Problem Statement Record"
        subtitle="National Innovation Registry Intake Protocol"
        footer={
          <>
            <button
              onClick={() => setIsNewEntryModalOpen(false)}
              className="finanex-button-secondary text-xs font-mono py-2 px-4 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateNewEntry}
              className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase tracking-wider cursor-pointer"
            >
              Commit to Registry
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Problem Statement Title
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Distributed Sensor Grid for Groundwater Nitrate Runoff"
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Originating Submitter / Municipal Entity
            </label>
            <input
              type="text"
              value={newSubmitter}
              onChange={(e) => setNewSubmitter(e.target.value)}
              placeholder="e.g. District 4 Farmers Cooperative"
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Domain Category
            </label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
            >
              <option value="Water Security">Water Security & Sanitation</option>
              <option value="Healthcare Tech">Public Healthcare & Rural Diagnostics</option>
              <option value="Clean Energy">Clean Energy & Micro-Grids</option>
              <option value="Urban Resilience">Urban Infrastructure & Resilience</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
};
