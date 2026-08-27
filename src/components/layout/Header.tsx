'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  Sparkles,
  ShieldCheck,
  UserCheck,
  Building,
  GraduationCap,
  Briefcase,
  PlusCircle,
  RotateCcw,
  CheckCircle2,
  FolderKanban,
  Radio,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';
import { CreateProjectModal } from '@/components/projects/CreateProjectModal';

export const Header: React.FC = () => {
  const {
    currentUser,
    currentRole,
    setCurrentRole,
    allUsers,
    switchUser,
    projects,
    activeProjectId,
    setActiveProjectId,
    activeProject,
    notifications,
    markNotificationAsRead,
    clearAllNotifications,
    resetToDemoData,
    simulateRealtimeEvent,
  } = useApp();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [isSimMenuOpen, setIsSimMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const roleIcons: Record<UserRole, React.ElementType> = {
    admin: ShieldCheck,
    faculty: GraduationCap,
    student: UserCheck,
    industry: Building,
    mentor: Briefcase,
  };

  const RoleIcon = roleIcons[currentRole] || ShieldCheck;

  return (
    <header className="h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Active Project Selector & Quick Context */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <FolderKanban className="w-5 h-5 text-blue-400" />
          <span className="text-xs text-slate-400 font-medium hidden sm:inline">Active Project:</span>
        </div>
        <select
          value={activeProjectId}
          onChange={(e) => setActiveProjectId(e.target.value)}
          className="bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[280px] md:max-w-md truncate"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.projectNumber} — {p.title} ({p.progressPercentage}%)
            </option>
          ))}
        </select>

        {activeProject && (
          <Link
            href={`/projects/${activeProject.id}`}
            className="hidden md:flex items-center gap-1 text-[11px] text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            <span>View Hub</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        )}
      </div>

      {/* Right: Actions, RBAC Switcher, Realtime Simulation, Notifications */}
      <div className="flex items-center gap-3">
        {/* Create from Proposal Action Button */}
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span className="hidden lg:inline">Create Project from Approved Proposal</span>
          <span className="lg:hidden">New Project</span>
        </button>

        {/* Realtime Simulator Trigger Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsSimMenuOpen(!isSimMenuOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs transition-colors cursor-pointer"
            title="Simulate Supabase Realtime Events"
          >
            <Radio className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span className="hidden sm:inline text-[11px]">Realtime Sim</span>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </button>

          {isSimMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 text-xs space-y-1">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                Trigger Supabase Realtime Event
              </div>
              <button
                onClick={() => {
                  simulateRealtimeEvent('milestone_submitted');
                  setIsSimMenuOpen(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                <span>Milestone 3 Submitted</span>
              </button>
              <button
                onClick={() => {
                  simulateRealtimeEvent('industry_feedback');
                  setIsSimMenuOpen(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <span>Industry Review Feedback</span>
              </button>
              <button
                onClick={() => {
                  simulateRealtimeEvent('funding_released');
                  setIsSimMenuOpen(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Funding ₹60,000 Released</span>
              </button>
              <button
                onClick={() => {
                  simulateRealtimeEvent('pilot_completed');
                  setIsSimMenuOpen(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>Industry Pilot Validated</span>
              </button>
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 text-white text-[9px] font-bold flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-3 z-50 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-white text-sm">Realtime Notifications</span>
                <button
                  onClick={clearAllNotifications}
                  className="text-[11px] text-slate-400 hover:text-slate-200"
                >
                  Clear All
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-2 py-2">
                {notifications.length === 0 ? (
                  <p className="text-center text-slate-500 py-4">No notifications</p>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className={`p-2.5 rounded-lg transition-colors cursor-pointer border ${
                        notif.read
                          ? 'bg-slate-950/40 border-slate-800 text-slate-400'
                          : 'bg-slate-800/80 border-blue-500/30 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-200">
                        <span>{notif.title}</span>
                        {!notif.read && <span className="w-2 h-2 rounded-full bg-blue-400"></span>}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">{notif.message}</p>
                      {notif.projectTitle && (
                        <p className="text-[10px] text-blue-400 mt-1 font-mono">{notif.projectTitle}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
              <div className="pt-2 border-t border-slate-800 text-center">
                <Link
                  href="/notifications"
                  onClick={() => setIsNotifOpen(false)}
                  className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold"
                >
                  Open Full Notification Center →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Role-Based Access Control Switcher */}
        <div className="relative">
          <button
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-slate-600 transition-all cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
              <RoleIcon className="w-3.5 h-3.5" />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-slate-100 leading-tight">{currentUser.name}</p>
              <p className="text-[10px] text-blue-400 font-medium uppercase tracking-wider">
                {currentRole}
              </p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {isRoleMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 text-xs">
              <div className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                Switch Role / View Perspective
              </div>
              <div className="py-1 space-y-1">
                {allUsers.map((user) => {
                  const Icon = roleIcons[user.role] || ShieldCheck;
                  const isSelected = currentUser.id === user.id;
                  return (
                    <button
                      key={user.id}
                      onClick={() => {
                        switchUser(user.id);
                        setIsRoleMenuOpen(false);
                      }}
                      className={`w-full text-left p-2 rounded-lg flex items-center gap-2.5 transition-colors ${
                        isSelected
                          ? 'bg-blue-600/20 border border-blue-500/40 text-white'
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="p-1.5 rounded-lg bg-slate-800 text-blue-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 truncate">
                        <p className="font-semibold text-slate-100 truncate">{user.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {user.role.toUpperCase()} • {user.organization}
                        </p>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                    </button>
                  );
                })}
              </div>
              <div className="pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    resetToDemoData();
                    setIsRoleMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-rose-500/10 text-rose-400 flex items-center gap-2 text-[11px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Demo State to Clean Baseline</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Creating Project from Approved Proposal */}
      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </header>
  );
};
