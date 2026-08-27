'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCircle2,
  Trash2,
  Radio,
  Sparkles,
  ArrowRight,
  Filter,
  Check,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';

export default function NotificationsPage() {
  const {
    notifications,
    markNotificationAsRead,
    clearAllNotifications,
    simulateRealtimeEvent,
  } = useApp();

  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filteredNotifs = notifications.filter((n) => {
    if (selectedFilter === 'unread') return !n.read;
    if (selectedFilter === 'read') return n.read;
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 text-slate-100 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Bell className="w-6 h-6 text-indigo-400" />
              <span>Realtime Notification Center</span>
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
              Supabase Realtime Broadcast
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Realtime events delivered across project state shifts, milestone reviews, industry feedback, and funding releases.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Simulator Trigger Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/50 border border-blue-500/30 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
            <span>Interactive Supabase Realtime Simulation Engine</span>
          </h2>
          <span className="text-[10px] text-blue-300 font-mono">Instant Websocket Push</span>
        </div>
        <p className="text-xs text-slate-300">
          Click any simulation trigger to fire a live broadcast event through the notification pipeline:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <button
            onClick={() => simulateRealtimeEvent('milestone_submitted')}
            className="p-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-purple-500/50 text-left transition-all cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-purple-400 inline-block mr-1.5"></span>
            <span className="font-semibold text-slate-200 group-hover:text-purple-300">Milestone Submitted</span>
            <p className="text-[10px] text-slate-500 mt-1">Simulates student deliverable handoff</p>
          </button>

          <button
            onClick={() => simulateRealtimeEvent('industry_feedback')}
            className="p-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-left transition-all cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block mr-1.5"></span>
            <span className="font-semibold text-slate-200 group-hover:text-amber-300">Industry Review</span>
            <p className="text-[10px] text-slate-500 mt-1">Simulates sponsor technical audit</p>
          </button>

          <button
            onClick={() => simulateRealtimeEvent('funding_released')}
            className="p-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-left transition-all cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1.5"></span>
            <span className="font-semibold text-slate-200 group-hover:text-emerald-300">Funding Released</span>
            <p className="text-[10px] text-slate-500 mt-1">Simulates milestone tranche transfer</p>
          </button>

          <button
            onClick={() => simulateRealtimeEvent('pilot_completed')}
            className="p-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-left transition-all cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block mr-1.5"></span>
            <span className="font-semibold text-slate-200 group-hover:text-cyan-300">Pilot Validated</span>
            <p className="text-[10px] text-slate-500 mt-1">Simulates field deployment sign-off</p>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setSelectedFilter('unread')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === 'unread' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setSelectedFilter('read')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === 'read' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Read ({notifications.length - unreadCount})
          </button>
        </div>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="p-12 text-center text-slate-500 bg-slate-900/40 rounded-2xl border border-slate-800">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-semibold">No notifications in this filter</p>
          </div>
        ) : (
          filteredNotifs.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                notif.read
                  ? 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                  : 'bg-slate-900/90 border-blue-500/40 text-slate-100 shadow-lg shadow-blue-500/5'
              }`}
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className={`text-sm font-bold ${notif.read ? 'text-slate-300' : 'text-white'}`}>
                    {notif.title}
                  </h3>
                  {!notif.read && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500 text-white font-bold">
                      NEW
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{notif.message}</p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500 font-mono">
                  {notif.projectTitle && (
                    <span className="text-blue-400">{notif.projectTitle}</span>
                  )}
                  <span>•</span>
                  <span>{formatDate(notif.timestamp)}</span>
                  <span>•</span>
                  <span className="uppercase text-[10px]">{notif.type.replace(/_/g, ' ')}</span>
                </div>
              </div>

              {!notif.read && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    markNotificationAsRead(notif.id);
                  }}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
                  title="Mark as read"
                >
                  <Check className="w-4 h-4" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
