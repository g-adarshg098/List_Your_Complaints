'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  FolderKanban,
  LayoutDashboard,
  ShieldCheck,
  ListTodo,
  Building2,
  DollarSign,
  Rocket,
  Sparkles,
  FileCheck2,
  FolderOpen,
  ShieldAlert,
  ArrowLeft,
  GraduationCap,
  Calendar,
  IndianRupee,
  Users,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { MetricsCards } from '@/components/dashboard/MetricsCards';
import { LifecyclePipeline } from '@/components/dashboard/LifecyclePipeline';
import { BaselineManager } from '@/components/projects/BaselineManager';
import { MilestoneList } from '@/components/milestones/MilestoneList';
import { FundingDashboard } from '@/components/industry/FundingDashboard';
import { IndustryPilotPanel } from '@/components/pilot/IndustryPilotPanel';
import { IPManagementPanel } from '@/components/ip/IPManagementPanel';
import { DeliverablesPanel } from '@/components/deliverables/DeliverablesPanel';
import { DocumentManager } from '@/components/documents/DocumentManager';
import { RiskMatrixPanel } from '@/components/risks/RiskMatrixPanel';
import { ProjectHealthBadge } from '@/components/dashboard/ProjectHealthBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LinkIndustryModal } from '@/components/industry/LinkIndustryModal';

export default function ProjectDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const projectId = params?.id as string;
  const initialTab = searchParams?.get('tab') || 'overview';

  const { projects, setActiveProjectId } = useApp();
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);

  const project = projects.find((p) => p.id === projectId) || projects[0];

  useEffect(() => {
    if (project) {
      setActiveProjectId(project.id);
    }
  }, [project, setActiveProjectId]);

  useEffect(() => {
    const tabFromUrl = searchParams?.get('tab');
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  if (!project) {
    return (
      <div className="p-12 text-center text-slate-400 space-y-4">
        <h2 className="text-lg font-bold text-white">Project Not Found</h2>
        <Link href="/projects" className="text-blue-400 font-semibold underline">
          Return to Projects Catalog
        </Link>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'baseline', label: 'Baseline', icon: ShieldCheck, badge: project.baseline.status.toUpperCase() },
    { id: 'milestones', label: 'Milestones & Reviews', icon: ListTodo, badge: project.milestones.length.toString() },
    { id: 'industry', label: 'Industry Collab', icon: Building2, badge: project.isIndustryLinked ? 'Linked' : 'Solo' },
    { id: 'funding', label: 'Funding & Tranches', icon: DollarSign, badge: '₹ Stages' },
    { id: 'pilot', label: 'Industry Pilot & Map', icon: Rocket },
    { id: 'ip', label: 'IP & Tech Transfer', icon: Sparkles },
    { id: 'deliverables', label: 'Deliverables', icon: FileCheck2, badge: project.deliverables.length.toString() },
    { id: 'documents', label: 'Storage Docs', icon: FolderOpen, badge: project.documents.length.toString() },
    { id: 'risks', label: 'Risks & Health', icon: ShieldAlert, badge: project.risks.length.toString() },
  ];

  return (
    <div className="space-y-6 text-slate-100">
      {/* Breadcrumb & Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/projects" className="hover:text-slate-200 flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="font-mono text-blue-400 font-bold">{project.projectNumber}</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-slate-200 font-semibold truncate max-w-[280px]">{project.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <ProjectHealthBadge health={project.health} size="md" />
          <span className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 font-mono font-bold border border-blue-500/20">
            {project.progressPercentage}% Completed
          </span>
        </div>
      </div>

      {/* Project Header Title Banner */}
      <div className="p-6 rounded-3xl bg-slate-900/95 border border-slate-800 shadow-2xl space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {project.projectNumber}
              </span>
              <span className="text-xs text-slate-400">
                Derived from Proposal <strong>{project.sourceProposalNumber}</strong>
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-black text-white">{project.title}</h1>
            <p className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>🏛️ {project.university} ({project.department})</span>
              <span>👥 Team: {project.studentTeamName}</span>
              <span>🎓 Mentor: {project.facultyMentorName}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 self-end lg:self-center">
            {!project.isIndustryLinked && (
              <button
                onClick={() => setIsLinkModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-colors cursor-pointer"
              >
                <Building2 className="w-4 h-4" />
                <span>Link Industry Partner</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-3 border-t border-slate-800 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-950/80 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                      isActive ? 'bg-blue-700 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Display */}
      <div>
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 6 Key Metrics */}
            <MetricsCards project={project} />

            {/* 11-Stage Visual Lifecycle */}
            <LifecyclePipeline currentStage={project.currentStage} projectId={project.id} />

            {/* Quick Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Problem & Scope */}
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 text-xs">
                <h3 className="text-sm font-bold text-white">Problem Statement & Scope</h3>
                <p className="text-slate-300 leading-relaxed bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                  {project.problemStatement}
                </p>
                <div className="pt-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Approved Objectives:</span>
                  <ul className="mt-1.5 space-y-1">
                    {project.objectives.map((obj, i) => (
                      <li key={i} className="text-slate-300 flex items-start gap-2">
                        <span className="text-blue-400 font-bold">•</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Industry & Academic Synergy Card */}
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3 text-xs">
                <h3 className="text-sm font-bold text-white">Academic & Industry Integration</h3>
                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      University Partner:
                    </span>
                    <p className="font-semibold text-slate-200 mt-0.5">{project.university}</p>
                    <p className="text-[11px] text-slate-400">Faculty Lead: {project.facultyMentorName}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      Industry Partner:
                    </span>
                    <p className="font-semibold text-slate-200 mt-0.5">
                      {project.industryPartnerName || 'No Industry Partner Linked'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {project.isIndustryLinked ? 'Active Joint Milestones & Co-Funding' : 'Eligible for Industry Linkage'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'baseline' && <BaselineManager project={project} />}
        {activeTab === 'milestones' && <MilestoneList project={project} />}
        {activeTab === 'industry' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-indigo-400" />
                  <span>Industry Collaboration Panel</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Confirmed industry partner binding, requirements, and mentorship channels.
                </p>
              </div>
              {!project.isIndustryLinked && (
                <button
                  onClick={() => setIsLinkModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30"
                >
                  Link Confirmed Partner
                </button>
              )}
            </div>

            {project.isIndustryLinked ? (
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="font-bold text-white text-base">{project.industryPartnerName}</h3>
                    <p className="text-slate-400">Linked Industry & Technology Transfer Co-Developer</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                    {formatCurrency(project.totalBudget)} Budget
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Joint Milestones:</span>
                    <p className="font-semibold text-slate-200">{project.jointMilestones.length} Joint Gates Configured</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Funding Tranches:</span>
                    <p className="font-semibold text-slate-200">{project.fundingStages.length} Disbursement Stages</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/40 rounded-2xl border border-slate-800 space-y-3">
                <Building2 className="w-10 h-10 text-slate-600 mx-auto" />
                <h3 className="text-sm font-bold text-white">No Industry Partner Linked to this Project</h3>
                <p className="text-xs max-w-md mx-auto">
                  Select a confirmed partner from the Industry Partnership module to activate joint milestones, funding stages, and field pilot trials.
                </p>
              </div>
            )}
          </div>
        )}
        {activeTab === 'funding' && <FundingDashboard project={project} />}
        {activeTab === 'pilot' && <IndustryPilotPanel project={project} />}
        {activeTab === 'ip' && <IPManagementPanel project={project} />}
        {activeTab === 'deliverables' && <DeliverablesPanel project={project} />}
        {activeTab === 'documents' && <DocumentManager project={project} />}
        {activeTab === 'risks' && <RiskMatrixPanel project={project} />}
      </div>

      {/* Modal for linking industry partner */}
      <LinkIndustryModal
        isOpen={isLinkModalOpen}
        onClose={() => setIsLinkModalOpen(false)}
        projectId={project.id}
      />
    </div>
  );
}
