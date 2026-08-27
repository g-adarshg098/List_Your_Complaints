'use client';

import React from 'react';
import Link from 'next/link';
import { Rocket, MapPin, Building2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { PilotSpatialMap } from '@/components/pilot/PilotSpatialMap';
import { IndustryPilotPanel } from '@/components/pilot/IndustryPilotPanel';
import { getPilotStatusBadge } from '@/lib/utils';

export default function IndustryPilotPage() {
  const { projects, activeProject, setActiveProjectId } = useApp();

  // Aggregate all pilots across projects that have pilots
  const allPilotsWithProject = projects
    .filter((p) => p.pilot)
    .map((p) => ({
      pilot: p.pilot!,
      projectTitle: p.title,
      projectNumber: p.projectNumber,
      health: p.health,
    }));

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Rocket className="w-6 h-6 text-indigo-400" />
              <span>Industry Pilot & Geo-Spatial Testbed Hub</span>
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
              Leaflet Spatial Engine
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-world trial locations, testbed validation parameters, and industry-faculty co-validation telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">
            {allPilotsWithProject.length} Active Field Testbeds
          </span>
        </div>
      </div>

      {/* Global Geo-Spatial Map of All Active Pilots */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-400" />
            <span>Interactive Spatial Testbed Map (All Deployed Industry Pilots)</span>
          </h2>
          <span className="text-[11px] text-slate-400">Click pins for telemetry benchmarks</span>
        </div>
        <PilotSpatialMap pilots={allPilotsWithProject} />
      </div>

      {/* Active Project Pilot Focus */}
      {activeProject && (
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">
                Detailed Testbed Workspace
              </span>
              <h2 className="text-base font-bold text-white">
                {activeProject.projectNumber} — {activeProject.title}
              </h2>
            </div>
            <Link
              href={`/projects/${activeProject.id}?tab=pilot`}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>Open in Project Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <IndustryPilotPanel project={activeProject} />
        </div>
      )}

      {/* Pilot Portfolio Matrix */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs">
        <h3 className="text-sm font-bold text-white">All Field Pilots Roster</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((proj) => {
            const pilot = proj.pilot;
            if (!pilot) return null;
            const badge = getPilotStatusBadge(pilot.validationStatus);

            return (
              <div
                key={pilot.id}
                onClick={() => setActiveProjectId(proj.id)}
                className={`p-4 rounded-xl bg-slate-950/80 border transition-all cursor-pointer space-y-3 ${
                  proj.id === activeProject?.id
                    ? 'border-blue-500/60 ring-1 ring-blue-500/40'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-blue-400 font-bold text-[11px]">
                    {pilot.pilotNumber}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-slate-100 line-clamp-1">{proj.title}</h4>
                  <p className="text-slate-400 text-[11px] flex items-center gap-1 mt-1">
                    <Building2 className="w-3 h-3 text-indigo-400" />
                    <span>{pilot.industryPartnerName}</span>
                  </p>
                </div>

                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80 text-[11px] space-y-1">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Site:</span>
                    <span className="text-slate-200 font-medium truncate max-w-[140px]">{pilot.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Mentor:</span>
                    <span className="text-indigo-300 font-medium">{pilot.industryMentorName}</span>
                  </div>
                </div>

                <p className="text-slate-300 text-[11px] line-clamp-2 italic">
                  "{pilot.pilotObjective}"
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
