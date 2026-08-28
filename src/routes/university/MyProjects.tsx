import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatusStamp } from '../../components/common/StatusStamp';

type KanbanColumnId = 'TEAM_FORMED' | 'IN_PROGRESS' | 'PROPOSAL_SUBMITTED' | 'APPROVED' | 'PILOTED';

interface KanbanColumnConfig {
  id: KanbanColumnId;
  label: string;
  countBadgeVariant: 'navy' | 'green' | 'copper' | 'vermilion' | 'neutral';
}

const COLUMNS: KanbanColumnConfig[] = [
  { id: 'TEAM_FORMED', label: 'Team Formed', countBadgeVariant: 'navy' },
  { id: 'IN_PROGRESS', label: 'In Progress', countBadgeVariant: 'copper' },
  { id: 'PROPOSAL_SUBMITTED', label: 'Proposal Submitted', countBadgeVariant: 'neutral' },
  { id: 'APPROVED', label: 'Approved', countBadgeVariant: 'green' },
  { id: 'PILOTED', label: 'Piloted', countBadgeVariant: 'vermilion' },
];

export const MyProjects: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { projects, advanceProjectStage } = useData();

  const [notification, setNotification] = useState('');
  const [categoryFilter] = useState('ALL');

  const handleAdvanceStage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    advanceProjectStage(id);

    const prj = projects.find((p) => p.id === id);
    setNotification(`Advanced "${prj?.title}" to next statutory milestone.`);
    setTimeout(() => setNotification(''), 4000);
  };

  const filteredProjects = projects.filter((p) => {
    if (categoryFilter === 'ALL') return true;
    return p.category.includes(categoryFilter);
  });

  const institutionDisplay = user?.organizationName || 'University Academic Center';
  const departmentDisplay = user?.department || 'R&D Labs';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#43aeff]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Academic Translation Pipeline • {institutionDisplay} ({departmentDisplay})
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Active Research <span className="text-[#8A5A00]">Projects</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Track multi-disciplinary research initiatives across statutory translation milestones from initial teaming to municipal piloting.
            </p>
          </div>
          <button
            onClick={() => navigate('/university/assigned-challenges')}
            className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Assign New Challenge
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

      {/* Kanban Board */}
      <div className="w-full overflow-x-auto pb-4">
        <div className="grid min-w-[950px] grid-cols-5 gap-4">
          {COLUMNS.map((col) => {
            const colProjects = filteredProjects.filter((p) => p.kanbanStage === col.id);

            return (
              <div
                key={col.id}
                className="rounded-3xl bg-[#0B1120]/70 backdrop-blur-xl border border-[rgba(58,92,53,0.15)] flex flex-col min-h-[580px] shadow-[0_2px_12px_rgba(45,74,45,0.08)]"
              >
                {/* Column Header */}
                <div className="p-4 border-b border-[rgba(58,92,53,0.15)] flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                    {col.label}
                  </span>
                  <StatusStamp
                    label={String(colProjects.length)}
                    variant={col.countBadgeVariant}
                    size="sm"
                  />
                </div>

                {/* Column Cards */}
                <div className="p-3 space-y-3 flex-1">
                  {colProjects.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#6B7B5E] font-mono border border-dashed border-[rgba(58,92,53,0.15)] rounded-2xl">
                      No active dossiers
                    </div>
                  ) : (
                    colProjects.map((project) => (
                      <div
                        key={project.id}
                        onClick={() => navigate(`/university/project-detail?projectId=${encodeURIComponent(project.id)}`)}
                        className="p-4 rounded-2xl bg-[#030712]/80 border border-[rgba(58,92,53,0.15)] hover:border-[#cf55fe]/50 cursor-pointer transition-all duration-300 space-y-2.5 group hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                      >
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-[11px] font-bold text-[#43aeff]">
                            {project.trackingId}
                          </span>
                          <StatusStamp
                            label={project.category.split('&')[0].trim()}
                            variant="neutral"
                            size="sm"
                          />
                        </div>

                        <h4 className="font-sans font-bold text-xs text-white group-hover:text-[#cf55fe] line-clamp-2 leading-snug transition-colors">
                          {project.title}
                        </h4>

                        <div className="text-[11px] font-sans text-[#6B7B5E] space-y-0.5">
                          <p>PI: <strong className="text-[#1A2614]">{project.leadPI || user?.name}</strong></p>
                          <p className="truncate">Org: {project.leadInstitution || institutionDisplay}</p>
                        </div>

                        {/* Advance Stage Button */}
                        {col.id !== 'PILOTED' && (
                          <div className="pt-2 border-t border-[rgba(58,92,53,0.1)] flex justify-end">
                            <button
                              onClick={(e) => handleAdvanceStage(project.id, e)}
                              className="finanex-button-secondary font-mono text-[10px] py-1 px-2.5 uppercase tracking-wider cursor-pointer"
                            >
                              Advance →
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
