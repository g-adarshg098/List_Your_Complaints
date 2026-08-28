import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatusStamp } from '../../components/common/StatusStamp';
import { LifecycleTracker } from '../../components/common/LifecycleTracker';
import { LedgerTable, Column } from '../../components/common/LedgerTable';
import { Deliverable, PatentRecord, TestingLog } from '../../types';

export const ProjectDetail: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { projects, toggleMilestone } = useData();

  const projectId = searchParams.get('projectId');
  const project = projects.find((item) => item.id === projectId || item.trackingId === projectId);

  const [activeTab, setActiveTab] = useState<'milestones' | 'deliverables' | 'testing' | 'patents'>('milestones');
  const [notification, setNotification] = useState('');

  const handleToggle = async (mId: string) => {
    if (!project) return;
    try {
      await toggleMilestone(project.id, mId);
      setNotification('Milestone verification status updated.');
    } catch {
      setNotification('Unable to update milestone status.');
    }
    setTimeout(() => setNotification(''), 3000);
  };

  const deliverableColumns: Column<Deliverable>[] = [
    {
      header: 'Code / Title',
      accessor: (item) => (
        <div>
          <span className="font-mono text-xs font-bold text-[#43aeff] mr-2">{item.code}</span>
          <span className="font-bold text-[#1A2614]">{item.title}</span>
          <p className="text-xs text-[#6B7B5E] mt-0.5">{item.type} • {item.fileSize || '2.4 MB'}</p>
        </div>
      ),
      width: '50%',
    },
    {
      header: 'Filing Date',
      accessor: (item) => <span className="font-mono text-xs text-[#2C3B28]">{item.date}</span>,
      width: '20%',
    },
    {
      header: 'Audit Status',
      accessor: (item) => (
        <StatusStamp
          label={item.status.replace('_', ' ')}
          variant={item.status === 'VERIFIED' ? 'green' : item.status === 'IN_REVIEW' ? 'copper' : 'neutral'}
          size="sm"
          dot
        />
      ),
      width: '30%',
    },
  ];

  const patentColumns: Column<PatentRecord>[] = [
    {
      header: 'Registration / Title',
      accessor: (item) => (
        <div>
          <span className="font-mono text-xs font-bold text-[#43aeff] block">{item.filingNumber}</span>
          <span className="font-bold text-[#1A2614] text-sm">{item.title}</span>
          <p className="text-xs text-[#6B7B5E] mt-0.5">Assignees: {item.assignees.join(', ')}</p>
        </div>
      ),
      width: '55%',
    },
    {
      header: 'Jurisdiction',
      accessor: (item) => <span className="font-mono text-xs text-[#2C3B28]">{item.jurisdiction}</span>,
      width: '25%',
    },
    {
      header: 'Statutory Status',
      accessor: (item) => (
        <StatusStamp
          label={item.status.replace('_', ' ')}
          variant={item.status === 'GRANTED' ? 'green' : 'navy'}
          size="sm"
        />
      ),
      width: '20%',
    },
  ];

  if (!project) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => navigate('/university/projects')}
          className="font-mono text-xs text-[#6B7B5E] hover:text-[#cf55fe] flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>← Back to Project Kanban</span>
        </button>

        <div className="rounded-2xl ss-card p-12 text-center space-y-4 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
          <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-red-500/10 text-red-400">
            <span className="material-symbols-outlined text-2xl">folder_off</span>
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="font-sans font-bold text-lg text-[#1A2614]">Project Dossier Not Found</h3>
            <p className="font-sans text-xs text-[#6B7B5E]">
              {projectId ? `No active research dossier found with ID "${projectId}".` : 'No project was specified in the route.'}
            </p>
          </div>
          <div className="pt-2 flex justify-center gap-3">
            <button
              onClick={() => navigate('/university/projects')}
              className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase cursor-pointer"
            >
              Browse Active Projects
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back navigation */}
      <button
        onClick={() => navigate('/university/projects')}
        className="font-mono text-xs text-[#6B7B5E] hover:text-[#cf55fe] flex items-center gap-1.5 transition-colors cursor-pointer"
      >
        <span>← Back to Project Kanban</span>
      </button>

      {/* Project Letterhead Header */}
      <div className="rounded-2xl ss-card p-6 md:p-8 space-y-6 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-[rgba(58,92,53,0.15)] pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-[#43aeff]">
                {project.trackingId}
              </span>
              <StatusStamp label={project.kanbanStage.replace('_', ' ')} variant="copper" size="sm" dot />
              <StatusStamp label={project.category} variant="neutral" size="sm" />
            </div>
            <h2 className="font-sans text-2xl md:text-3xl text-[#1A2614] font-extrabold tracking-tight">
              {project.title}
            </h2>
            <p className="font-sans text-sm text-[#2C3B28] mt-2 leading-relaxed max-w-3xl">
              {project.abstract}
            </p>
          </div>

          <div className="flex flex-col gap-3 min-w-[220px] md:border-l md:border-[rgba(58,92,53,0.15)] md:pl-6">
            <div>
              <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block font-semibold">Principal Investigator</span>
              <p className="font-bold text-xs text-[#1A2614] mt-0.5">{project.leadPI || user?.name}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block font-semibold">Academic Institution</span>
              <p className="font-bold text-xs text-[#1A2614] mt-0.5">{project.leadInstitution || user?.organizationName}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block font-semibold">Statutory Grant</span>
              <p className="font-sans text-base text-[#10b981] font-bold mt-0.5">{project.budgetAllocated}</p>
            </div>
          </div>
        </div>

        {/* 5-Stage Lifecycle Stepper */}
        <div>
          <span className="font-mono text-[11px] text-[#6B7B5E] uppercase font-bold block mb-3">
            National Registry Lifecycle Progression
          </span>
          <LifecycleTracker currentStage={project.lifecycleStage} />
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

      {/* Tabbed Dossier Sections */}
      <div className="space-y-5">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(['milestones', 'deliverables', 'testing', 'patents'] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#ff8262] via-[#cf55fe] to-[#43aeff] text-white shadow-[0_0_15px_rgba(207,85,254,0.35)]'
                    : 'bg-white/[0.04] text-[#2C3B28] border border-[rgba(58,92,53,0.15)] hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {tab === 'milestones' && `Milestones (${project.milestones.length})`}
                {tab === 'deliverables' && `Deliverables (${project.deliverables.length})`}
                {tab === 'testing' && `Field Testing Logs (${project.testingLogs.length})`}
                {tab === 'patents' && `IP & Patents (${project.patents.length})`}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Milestones */}
        {activeTab === 'milestones' && (
          <div className="rounded-2xl ss-card p-6 space-y-4 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
            <h3 className="font-sans text-xl text-[#1A2614] font-bold tracking-tight">
              Formal Milestone Verification Checklist
            </h3>
            <div className="space-y-3">
              {project.milestones.map((m) => (
                <div
                  key={m.id}
                  onClick={() => handleToggle(m.id)}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start justify-between gap-4 ${
                    m.completed
                      ? 'bg-white/[0.02] border-[rgba(58,92,53,0.15)] opacity-75'
                      : 'bg-[#030712]/80 border-[rgba(58,92,53,0.15)] hover:border-[#4A6741]/40'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <input
                      type="checkbox"
                      checked={m.completed}
                      onChange={() => {}}
                      className="mt-1 h-4 w-4 rounded accent-[#cf55fe] cursor-pointer"
                    />
                    <div>
                      <h4 className={`font-sans text-sm font-bold ${m.completed ? 'line-through text-[#6B7B5E]' : 'text-white'}`}>
                        {m.title}
                      </h4>
                      <p className="text-xs text-[#6B7B5E] mt-0.5">{m.description}</p>
                    </div>
                  </div>

                  <div className="text-right font-mono text-xs">
                    <span className="text-[#6B7B5E] block">Due: {m.dueDate}</span>
                    {m.completed ? (
                      <span className="text-[#10b981] font-bold">✔ Verified</span>
                    ) : (
                      <span className="text-[#ff8262] font-bold">Pending</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Deliverables */}
        {activeTab === 'deliverables' && (
          <div className="space-y-4">
            <LedgerTable
              data={project.deliverables}
              columns={deliverableColumns}
              keyExtractor={(item) => item.id}
              showIndex={true}
              emptyMessage="No statutory deliverables logged yet."
            />
          </div>
        )}

        {/* Tab 3: Testing */}
        {activeTab === 'testing' && (
          <div className="rounded-2xl ss-card p-6 space-y-4 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
            <h3 className="font-sans text-xl text-[#1A2614] font-bold tracking-tight">
              Benchtop & Municipal Field Validation Logs
            </h3>
            {project.testingLogs.length === 0 ? (
              <div className="p-8 text-center text-xs font-mono text-[#6B7B5E] border border-dashed border-[rgba(58,92,53,0.15)] rounded-2xl">
                No testing telemetry logs uploaded yet. Field trials pending prototype completion.
              </div>
            ) : (
              <div className="space-y-3">
                {project.testingLogs.map((log) => (
                  <div key={log.id} className="p-4 rounded-2xl border border-[rgba(58,92,53,0.15)] bg-white/[0.02] text-xs space-y-1.5">
                    <div className="flex justify-between font-mono">
                      <span className="font-bold text-[#1A2614]">{log.logId} • {log.date}</span>
                      <StatusStamp label={log.status} variant={log.status === 'PASSED' ? 'green' : 'copper'} size="sm" />
                    </div>
                    <p className="text-[#2C3B28] leading-relaxed">{log.notes}</p>
                    <p className="font-mono text-[10px] text-[#6B7B5E] pt-1">Evaluator: {log.evaluator} • Location: {log.location}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Patents */}
        {activeTab === 'patents' && (
          <div className="space-y-4">
            <LedgerTable
              data={project.patents}
              columns={patentColumns}
              keyExtractor={(item) => item.id}
              showIndex={true}
              emptyMessage="No patent or IP filings registered yet."
            />
          </div>
        )}
      </div>
    </div>
  );
};
