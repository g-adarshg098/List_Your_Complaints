'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FolderKanban,
  Search,
  Filter,
  PlusCircle,
  ArrowRight,
  TrendingUp,
  Building2,
  GraduationCap,
  Sparkles,
  LayoutGrid,
  List,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProjectHealthBadge } from '@/components/dashboard/ProjectHealthBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CreateProjectModal } from '@/components/projects/CreateProjectModal';

export default function ProjectsPage() {
  const { projects, currentRole, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHealth, setSelectedHealth] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'my'>('all');

  const filteredProjects = projects.filter((p) => {
    // Tab filter
    if (activeTab === 'my') {
      if (currentRole === 'faculty' && p.facultyMentorEmail !== currentUser.email) return false;
      if (currentRole === 'student' && p.studentTeamId !== 'team-alpha') return false;
      if (currentRole === 'industry' && p.industryPartnerId !== 'ind-xyz-tech') return false;
    }

    // Health filter
    if (selectedHealth !== 'all' && p.health !== selectedHealth) return false;

    // Search filter
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.projectNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.industryPartnerName && p.industryPartnerName.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSearch;
  });

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <FolderKanban className="w-6 h-6 text-blue-400" />
              <span>Project Baselines & Portfolio Hub</span>
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-500/30">
              {filteredProjects.length} Projects
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Browse, manage, and monitor all active lifecycle baselines created from approved technical proposals.
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Project from Approved Proposal</span>
        </button>
      </div>

      {/* Tabs & Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 self-start">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab('my')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'my' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            My Assigned Projects ({currentRole.toUpperCase()})
          </button>
        </div>

        {/* Search & Health Filter & View Mode */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-44 md:w-56"
            />
          </div>

          <select
            value={selectedHealth}
            onChange={(e) => setSelectedHealth(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          >
            <option value="all">All Health Statuses</option>
            <option value="on_track">🟢 On Track</option>
            <option value="at_risk">🟡 At Risk</option>
            <option value="delayed">🔴 Delayed</option>
            <option value="completed">🔵 Completed</option>
          </select>

          <div className="hidden sm:flex items-center bg-slate-900 rounded-xl border border-slate-800 p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-slate-800 text-blue-400' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-slate-800 text-blue-400' : 'text-slate-500 hover:text-slate-300'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* View: Grid or Table */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 transition-all shadow-xl space-y-4 flex flex-col justify-between hover:border-slate-700"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-blue-400">{proj.projectNumber}</span>
                  <ProjectHealthBadge health={proj.health} size="sm" />
                </div>

                <div>
                  <h3 className="font-bold text-white text-sm line-clamp-2 leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 truncate">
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

                {/* Progress */}
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">
                      Stage: <strong className="text-slate-200">{proj.currentStage.replace(/_/g, ' ').toUpperCase()}</strong>
                    </span>
                    <span className="font-mono text-blue-400 font-bold">{proj.progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full rounded-full"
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
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white font-bold text-[11px] flex items-center gap-1 transition-all border border-blue-500/30"
                >
                  <span>Open Hub</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-2">Project</th>
                <th className="pb-3">University</th>
                <th className="pb-3">Partner</th>
                <th className="pb-3">Current Stage</th>
                <th className="pb-3">Health</th>
                <th className="pb-3">Budget</th>
                <th className="pb-3">Progress</th>
                <th className="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredProjects.map((proj) => (
                <tr key={proj.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 pl-2">
                    <div className="font-bold text-slate-100">{proj.projectNumber}</div>
                    <div className="text-slate-300 truncate max-w-[200px]">{proj.title}</div>
                  </td>
                  <td className="py-3 text-slate-400 truncate max-w-[150px]">{proj.university}</td>
                  <td className="py-3 text-indigo-300 truncate max-w-[140px]">
                    {proj.industryPartnerName || '—'}
                  </td>
                  <td className="py-3">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold uppercase">
                      {proj.currentStage.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3">
                    <ProjectHealthBadge health={proj.health} size="sm" />
                  </td>
                  <td className="py-3 font-mono font-bold text-emerald-400">
                    {formatCurrency(proj.totalBudget)}
                  </td>
                  <td className="py-3 font-mono text-blue-400 font-bold">{proj.progressPercentage}%</td>
                  <td className="py-3 text-right pr-2">
                    <Link
                      href={`/projects/${proj.id}`}
                      className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px]"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CreateProjectModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
