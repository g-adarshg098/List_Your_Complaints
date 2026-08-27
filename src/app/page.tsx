'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  GraduationCap,
  Building2,
  Layers,
  ArrowRight,
  PlusCircle,
  FileCheck2,
  TrendingUp,
  CheckCircle2,
  FolderKanban,
  Rocket,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { MetricsCards } from '@/components/dashboard/MetricsCards';
import { LifecyclePipeline } from '@/components/dashboard/LifecyclePipeline';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { ProjectHealthBadge } from '@/components/dashboard/ProjectHealthBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CreateProjectModal } from '@/components/projects/CreateProjectModal';

export default function DashboardPage() {
  const { projects, activeProject, proposals, partners, currentRole, currentUser } = useApp();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const unbaselineProposals = proposals.filter((p) => !p.isProjectCreated);

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner with Module Dependency Architecture Highlight */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/70 border border-blue-500/30 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Integrated PLMS Hub
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Viewing as: <strong className="text-white">{currentUser.name} ({currentRole.toUpperCase()})</strong>
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Project Lifecycle Management System
            </h1>
            <p className="text-xs md:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Execution engine bounded by approved technical proposals from the <strong>University Collaboration Module</strong> and confirmed CSR / industry co-developers from the <strong>Industry Partnership Module</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Project from Approved Proposal</span>
            </button>
            <Link
              href="/schema"
              className="px-4 py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Supabase Schema</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 3-Pillar Dependency Architecture Visual Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                1. University Module Ingestion
              </span>
              <span className="font-mono text-slate-400">{proposals.length} Proposals</span>
            </div>
            <p className="text-slate-400 text-[11px]">
              Ingests student team rosters, faculty mentors, approved scope, and technical budgets.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-blue-400">
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                2. PLMS Execution & Baseline
              </span>
              <span className="font-mono text-slate-400">{projects.length} Projects</span>
            </div>
            <p className="text-slate-400 text-[11px]">
              Establishes immutable project baselines, tracks milestones, deliverables, and risks.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-indigo-400">
              <span className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4" />
                3. Industry Module Synergy
              </span>
              <span className="font-mono text-slate-400">{partners.length} Partners</span>
            </div>
            <p className="text-slate-400 text-[11px]">
              Binds joint milestones, 4-stage funding tranches, field pilot testing, and patent IP transfers.
            </p>
          </div>
        </div>
      </div>

      {/* Active Project Focus Section */}
      {activeProject && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">
                Focused Baseline Execution
              </span>
              <h2 className="text-lg font-extrabold text-white">
                {activeProject.projectNumber}: {activeProject.title}
              </h2>
            </div>
            <Link
              href={`/projects/${activeProject.id}`}
              className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>Open Project Detail Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 6 Key Metrics Cards */}
          <MetricsCards project={activeProject} />

          {/* 11-Stage Visual Lifecycle Timeline */}
          <LifecyclePipeline currentStage={activeProject.currentStage} projectId={activeProject.id} />
        </div>
      )}

      {/* Portfolio Grid: 5 Realistic Projects */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-blue-400" />
              <span>Project Portfolio Overview</span>
            </h2>
            <p className="text-xs text-slate-400">
              Real-world baselines across Proposal, Development, At Risk, Industry Pilot, and Completed stages.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
          >
            <span>View All ({projects.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className={`p-6 rounded-2xl bg-slate-900/90 border transition-all shadow-xl space-y-4 flex flex-col justify-between hover:border-slate-700 ${
                proj.id === activeProject?.id ? 'ring-2 ring-blue-500/40 border-blue-500/50' : 'border-slate-800'
              }`}
            >
              <div className="space-y-3">
                {/* Number & Health Badge */}
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-blue-400">{proj.projectNumber}</span>
                  <ProjectHealthBadge health={proj.health} size="sm" />
                </div>

                {/* Title */}
                <div>
                  <h3 className="font-bold text-white text-sm line-clamp-2 leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {proj.university} • <span className="text-slate-300">{proj.department}</span>
                  </p>
                </div>

                {/* Team & Partner */}
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Team:</span>
                    <span className="font-semibold text-slate-200">{proj.studentTeamName}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Partner:</span>
                    <span className="font-semibold text-indigo-300 truncate max-w-[140px]">
                      {proj.industryPartnerName || 'Solo University'}
                    </span>
                  </div>
                </div>

                {/* Progress Bar & Stage */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">
                      Stage: <strong className="text-slate-200">{proj.currentStage.replace(/_/g, ' ').toUpperCase()}</strong>
                    </span>
                    <span className="font-mono text-blue-400 font-bold">{proj.progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
                      style={{ width: `${proj.progressPercentage}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-mono font-bold text-[11px]">
                  {formatCurrency(proj.totalBudget)}
                </span>
                <Link
                  href={`/projects/${proj.id}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-white font-bold text-[11px] flex items-center gap-1 transition-colors"
                >
                  <span>Open Hub</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 2-Column: Unbaselined Proposals Banner & Realtime Activity Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Unbaselined Proposals Callout */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 shadow-xl space-y-4 text-slate-100 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-emerald-400" />
                <span>Approved Technical Proposals Ready for Baseline</span>
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                {unbaselineProposals.length} Eligible
              </span>
            </div>

            <p className="text-xs text-slate-400">
              Proposals approved by University Research Boards awaiting baseline formalization in the PLMS:
            </p>

            <div className="space-y-2">
              {unbaselineProposals.map((prop) => (
                <div
                  key={prop.id}
                  className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-[10px] text-blue-400 font-bold">{prop.proposalNumber}</span>
                    <h4 className="font-semibold text-slate-200 truncate max-w-[260px]">{prop.title}</h4>
                    <p className="text-[10px] text-slate-500">{prop.university}</p>
                  </div>
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] whitespace-nowrap shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    Establish Baseline
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-right">
            <Link
              href="/university/proposals"
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold"
            >
              Browse All Approved Proposals →
            </Link>
          </div>
        </div>

        {/* Realtime Project Activity Stream */}
        <RecentActivity activities={activeProject?.activities || []} />
      </div>

      {/* Modal for Creation */}
      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
