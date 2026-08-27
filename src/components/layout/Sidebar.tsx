'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  GraduationCap,
  Building2,
  ListTodo,
  Rocket,
  ShieldAlert,
  BarChart3,
  Bell,
  Database,
  FileCheck2,
  Users2,
  Handshake,
  DollarSign,
  Layers,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { projects, proposals, partners, notifications, activeProject } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const unbaselineProposals = proposals.filter((p) => !p.isProjectCreated).length;
  const confirmedPartnersCount = partners.filter((p) => p.status === 'confirmed').length;

  const navSections = [
    {
      title: 'Core Platform',
      items: [
        {
          name: 'Executive Dashboard',
          href: '/',
          icon: LayoutDashboard,
          badge: undefined,
        },
        {
          name: 'All Projects',
          href: '/projects',
          icon: FolderKanban,
          badge: projects.length.toString(),
        },
        {
          name: '11-Stage Visual Lifecycle',
          href: '/lifecycle',
          icon: Layers,
          badge: 'Live',
          badgeColor: 'bg-blue-500/20 text-blue-400',
        },
      ],
    },
    {
      title: 'University Dependency',
      subtitle: 'Upstream Module 1',
      items: [
        {
          name: 'Approved Proposals',
          href: '/university/proposals',
          icon: GraduationCap,
          badge: unbaselineProposals > 0 ? `${unbaselineProposals} New` : proposals.length.toString(),
          badgeColor: unbaselineProposals > 0 ? 'bg-amber-500/20 text-amber-300 animate-pulse' : undefined,
        },
        {
          name: 'Assigned Student Teams',
          href: '/university/teams',
          icon: Users2,
          badge: undefined,
        },
      ],
    },
    {
      title: 'Industry Dependency',
      subtitle: 'Upstream Module 2',
      items: [
        {
          name: 'Confirmed Partners',
          href: '/industry/partners',
          icon: Building2,
          badge: confirmedPartnersCount.toString(),
        },
        {
          name: 'Joint Milestones',
          href: '/industry/joint-milestones',
          icon: Handshake,
          badge: undefined,
        },
        {
          name: 'Funding & Tranches',
          href: '/industry/funding',
          icon: DollarSign,
          badge: '₹ Stages',
        },
      ],
    },
    {
      title: 'Active Project Deep Dive',
      subtitle: activeProject ? activeProject.projectNumber : undefined,
      items: [
        {
          name: 'Project Baseline',
          href: activeProject ? `/projects/${activeProject.id}?tab=baseline` : '/projects',
          icon: FileCheck2,
          badge: activeProject?.baseline.status.toUpperCase(),
          badgeColor:
            activeProject?.baseline.status === 'locked'
              ? 'bg-emerald-500/20 text-emerald-400'
              : 'bg-blue-500/20 text-blue-400',
        },
        {
          name: 'Milestones & Reviews',
          href: activeProject ? `/projects/${activeProject.id}?tab=milestones` : '/projects',
          icon: ListTodo,
          badge: activeProject?.milestones.length.toString(),
        },
        {
          name: 'Industry Pilot & Map',
          href: '/pilot',
          icon: Rocket,
          badge: 'Leaflet',
        },
        {
          name: 'IP & Tech Transfer',
          href: '/ip',
          icon: Sparkles,
          badge: undefined,
        },
      ],
    },
    {
      title: 'Governance & Analytics',
      items: [
        {
          name: 'Risk & Health Engine',
          href: activeProject ? `/projects/${activeProject.id}?tab=risks` : '/projects',
          icon: ShieldAlert,
          badge: activeProject?.risks.filter((r) => r.status !== 'closed').length.toString(),
          badgeColor: 'bg-rose-500/20 text-rose-400',
        },
        {
          name: 'Platform Analytics',
          href: '/analytics',
          icon: BarChart3,
          badge: undefined,
        },
        {
          name: 'Realtime Notifications',
          href: '/notifications',
          icon: Bell,
          badge: unreadCount > 0 ? `${unreadCount} New` : undefined,
          badgeColor: 'bg-indigo-500/20 text-indigo-300 animate-pulse',
        },
        {
          name: 'Supabase SQL Schema',
          href: '/schema',
          icon: Database,
          badge: '21 Tables',
          badgeColor: 'bg-emerald-500/20 text-emerald-300',
        },
      ],
    },
  ];

  return (
    <aside className="w-72 bg-slate-950/90 border-r border-slate-800/80 flex flex-col h-screen sticky top-0 overflow-y-auto text-slate-300">
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-white tracking-wide text-base">PLMS</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
              Integrated
            </span>
          </div>
          <p className="text-xs text-slate-400 truncate max-w-[170px]">Lifecycle Management</p>
        </div>
      </div>

      {/* Upstream Dependencies Pill */}
      <div className="mx-3 my-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] space-y-1.5">
        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
          Integrated Dependency Feeds:
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Univ. Collaboration
          </span>
          <span className="text-emerald-400 font-mono font-medium">Active</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
            Industry Partnership
          </span>
          <span className="text-indigo-400 font-mono font-medium">Active</span>
        </div>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 px-3 py-2 space-y-4">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <div className="px-3 py-1 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {section.title}
              </span>
              {section.subtitle && (
                <span className="text-[10px] text-slate-500 font-mono">{section.subtitle}</span>
              )}
            </div>
            {section.items.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href) && !item.href.includes('?'));
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
                      }`}
                    />
                    <span>{item.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                          item.badgeColor ||
                          (isActive
                            ? 'bg-blue-700 text-blue-100'
                            : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700')
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight
                      className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ${
                        isActive ? 'opacity-100 text-white' : 'text-slate-500'
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Active Project Quick Banner */}
      {activeProject && (
        <div className="p-3 m-3 rounded-xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/90 text-xs">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 flex items-center justify-between">
            <span>Active Project</span>
            <span className="text-blue-400">{activeProject.progressPercentage}%</span>
          </div>
          <p className="font-semibold text-slate-200 truncate">{activeProject.title}</p>
          <p className="text-[11px] text-slate-400 truncate">{activeProject.university}</p>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${activeProject.progressPercentage}%` }}
            />
          </div>
        </div>
      )}
    </aside>
  );
};
