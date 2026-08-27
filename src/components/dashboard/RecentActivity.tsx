'use client';

import React from 'react';
import { Activity, Clock, User } from 'lucide-react';
import { ProjectActivity } from '@/types';
import { formatDateTime } from '@/lib/utils';

interface Props {
  activities: ProjectActivity[];
}

export const RecentActivity: React.FC<Props> = ({ activities }) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-400" />
          <span>Realtime Project Activity Stream</span>
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">Live Audit Log</span>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {activities.length === 0 ? (
          <p className="text-center text-slate-500 py-6 text-xs">No activity logged yet.</p>
        ) : (
          activities.map((act) => (
            <div
              key={act.id}
              className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1.5 transition-all hover:border-slate-700"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">{act.action}</span>
                <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDateTime(act.timestamp)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <User className="w-3 h-3 text-blue-400" />
                <span className="font-medium text-slate-300">{act.actorName}</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-500">{act.actorRole}</span>
              </div>
              {act.details && (
                <p className="text-[11px] text-slate-400 bg-slate-900/50 p-2 rounded-lg border border-slate-800/60 mt-1">
                  {act.details}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
