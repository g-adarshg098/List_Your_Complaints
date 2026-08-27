'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { LifecyclePipeline } from '@/components/dashboard/LifecyclePipeline';
import { ProjectHealthBadge } from '@/components/dashboard/ProjectHealthBadge';
import { STAGES_LIST, getStageDetails } from '@/lib/utils';

export default function LifecycleVisualizerPage() {
  const { projects, activeProject, updateProjectStage } = useApp();

  return (
    <div className="space-y-8 text-slate-100">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-400" />
              <span>11-Stage Project Lifecycle Pipeline</span>
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-mono font-bold border border-blue-500/30">
              Interactive Stepper
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Visual progression pipeline connecting Proposal Approval through Baseline, Pilot, IP Transfer, and Completion.
          </p>
        </div>
      </div>

      {/* Active Project Pipeline */}
      {activeProject && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300">
              Active Focus: <strong className="text-blue-400">{activeProject.projectNumber} — {activeProject.title}</strong>
            </span>
            <Link
              href={`/projects/${activeProject.id}`}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>View Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <LifecyclePipeline currentStage={activeProject.currentStage} projectId={activeProject.id} />
        </div>
      )}

      {/* Pipeline Stages Reference Table */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs">
        <h3 className="text-sm font-bold text-white">Full Lifecycle Specification Stages (1 through 11)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STAGES_LIST.map((stage) => (
            <div
              key={stage.id}
              className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3"
            >
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-blue-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                {stage.order}
              </div>
              <div>
                <h4 className="font-bold text-slate-200">{stage.label}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {stage.order === 1
                    ? 'Proposals approved from University Collaboration.'
                    : stage.order === 2
                    ? 'Immutable baseline confirmed & locked.'
                    : stage.order === 7
                    ? 'Spatial testbed execution at industry partner site.'
                    : stage.order === 9
                    ? 'Patent docket & commercialization agreements.'
                    : stage.order === 11
                    ? 'Project completed with 100% budget released.'
                    : 'System engineering & validation milestone review.'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
