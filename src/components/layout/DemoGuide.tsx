'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Check,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const DemoGuide: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const {
    activeProject,
    setCurrentRole,
    updateBaselineStatus,
    simulateRealtimeEvent,
    updateFundingStage,
    updateProjectStage,
  } = useApp();

  const [completedSteps, setCompletedSteps] = useState<number[]>([1, 2, 4, 6]);

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  const steps = [
    {
      num: 1,
      title: 'View approved university proposal',
      action: () => router.push('/university/proposals'),
      roleHint: 'Admin / Faculty',
    },
    {
      num: 2,
      title: 'Select proposal to inspect',
      action: () => router.push('/university/proposals'),
      roleHint: 'Admin',
    },
    {
      num: 3,
      title: 'Create project from approved proposal',
      action: () => router.push('/university/proposals'),
      roleHint: 'Admin (Click "Create Project Baseline")',
    },
    {
      num: 4,
      title: 'Inspect auto-populated metadata',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=baseline`),
      roleHint: 'All Roles',
    },
    {
      num: 5,
      title: 'Create & confirm project baseline',
      action: () => {
        if (activeProject) updateBaselineStatus(activeProject.id, 'locked');
        router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=baseline`);
      },
      roleHint: 'Faculty / Admin (Locks Baseline)',
    },
    {
      num: 6,
      title: 'View assigned student team & roster',
      action: () => router.push('/university/teams'),
      roleHint: 'University View',
    },
    {
      num: 7,
      title: 'Add & manage deliverables',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=deliverables`),
      roleHint: 'Student / Faculty',
    },
    {
      num: 8,
      title: 'Create & view milestones',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=milestones`),
      roleHint: 'All Roles',
    },
    {
      num: 9,
      title: 'Link a confirmed industry partner',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=industry`),
      roleHint: 'Admin / Faculty',
    },
    {
      num: 10,
      title: 'Create joint milestones',
      action: () => router.push('/industry/joint-milestones'),
      roleHint: 'Industry / Faculty',
    },
    {
      num: 11,
      title: 'Track funding & release stages',
      action: () => router.push('/industry/funding'),
      roleHint: 'Industry / Admin',
    },
    {
      num: 12,
      title: 'Submit milestone for review',
      action: () => {
        setCurrentRole('student');
        router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=milestones`);
      },
      roleHint: 'Switches to Student Lead',
    },
    {
      num: 13,
      title: 'Faculty reviews milestone',
      action: () => {
        setCurrentRole('faculty');
        router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=milestones`);
      },
      roleHint: 'Switches to Faculty Mentor',
    },
    {
      num: 14,
      title: 'Industry reviews joint milestone',
      action: () => {
        setCurrentRole('industry');
        router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=milestones`);
      },
      roleHint: 'Switches to Industry Partner',
    },
    {
      num: 15,
      title: 'Start industry pilot & view on map',
      action: () => router.push('/pilot'),
      roleHint: 'Leaflet Spatial Map',
    },
    {
      num: 16,
      title: 'Record pilot results & validation',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=pilot`),
      roleHint: 'Industry Mentor',
    },
    {
      num: 17,
      title: 'Manage IP & technology transfer',
      action: () => router.push('/ip'),
      roleHint: 'Patent & Transfer Registry',
    },
    {
      num: 18,
      title: 'Upload project documents (Supabase Storage)',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=documents`),
      roleHint: 'Storage Browser',
    },
    {
      num: 19,
      title: 'Track risks & auto-calculated health',
      action: () => router.push(`/projects/${activeProject?.id || 'proj-2026-001'}?tab=risks`),
      roleHint: 'Risk Matrix Panel',
    },
    {
      num: 20,
      title: 'Complete final project & transfer',
      action: () => {
        if (activeProject) updateProjectStage(activeProject.id, 'completed');
        router.push(`/projects/${activeProject?.id || 'proj-2026-001'}`);
      },
      roleHint: 'Admin Sign-off (Confetti)',
    },
  ];

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm w-full">
      <div className="bg-slate-900/95 backdrop-blur-md border border-blue-500/40 rounded-2xl shadow-2xl overflow-hidden transition-all text-xs">
        {/* Toggle Bar */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 bg-gradient-to-r from-blue-900/60 via-indigo-900/50 to-slate-900 flex items-center justify-between hover:bg-slate-800/80 transition-colors cursor-pointer text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <Zap className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <p className="font-bold text-white text-xs">20-Step Live Acceptance Tour</p>
              <p className="text-[10px] text-blue-300">
                {completedSteps.length} of 20 criteria demonstrated
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold">
              {Math.round((completedSteps.length / 20) * 100)}%
            </span>
            {isOpen ? (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </button>

        {/* Expandable Step List */}
        {isOpen && (
          <div className="p-3 max-h-96 overflow-y-auto space-y-1.5 border-t border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold px-1 pb-1">
              Click any step to navigate & execute:
            </div>
            {steps.map((step) => {
              const isDone = completedSteps.includes(step.num);
              return (
                <div
                  key={step.num}
                  className={`p-2 rounded-xl flex items-center justify-between gap-2 transition-all ${
                    isDone
                      ? 'bg-slate-950/60 border border-emerald-500/20 text-slate-300'
                      : 'bg-slate-800/70 border border-slate-700/60 text-slate-100 hover:border-blue-500/50'
                  }`}
                >
                  <button
                    onClick={() => toggleStep(step.num)}
                    className="p-1 rounded text-slate-500 hover:text-emerald-400 cursor-pointer"
                    title="Toggle completed state"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-500 flex items-center justify-center text-[9px] font-mono text-slate-400">
                        {step.num}
                      </div>
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold truncate text-[11px] ${isDone ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                      {step.num}. {step.title}
                    </p>
                    <p className="text-[10px] text-blue-400 font-mono">{step.roleHint}</p>
                  </div>

                  <button
                    onClick={() => {
                      step.action();
                      if (!completedSteps.includes(step.num)) {
                        setCompletedSteps((prev) => [...prev, step.num]);
                      }
                    }}
                    className="px-2 py-1 rounded-lg bg-blue-600/30 hover:bg-blue-600 text-blue-200 hover:text-white text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Run</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
