'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  RotateCcw, 
  HelpCircle,
  PlayCircle
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function ScenarioRunnerBar() {
  const router = useRouter();
  const { 
    demoStep, 
    setDemoStep, 
    requests, 
    simulateUniversityAcceptance,
    partnerships,
    resetDemoData
  } = useAppState();

  const demoSteps = [
    {
      step: 1,
      title: "1. Login & Dashboard",
      description: "Viewing as Tata Sustainability Labs with recommended projects.",
      actionLabel: "Find Smart Irrigation (94% Match)",
      onAction: () => {
        setDemoStep(2);
        router.push('/projects/proj-smart-irrigation');
      }
    },
    {
      step: 2,
      title: "2. Review Project Details",
      description: "Review ABC University's IoT & Water Monitoring proposal and academic team.",
      actionLabel: "Partner With This Project",
      onAction: () => {
        setDemoStep(3);
        router.push('/projects/proj-smart-irrigation/partner');
      }
    },
    {
      step: 3,
      title: "3. Submit Multi-Type Proposal",
      description: "Offering Mentorship + ₹5 Lakh CSR Funding + Pilot Testing.",
      actionLabel: "Submit Partnership Request",
      onAction: () => {
        setDemoStep(4);
        router.push('/projects/proj-smart-irrigation/partner');
      }
    },
    {
      step: 4,
      title: "4. University Review & Acceptance",
      description: "Request is Pending University Review. Simulate University Acceptance!",
      actionLabel: "Simulate University Acceptance 🎉",
      onAction: () => {
        // Find latest pending request for smart irrigation
        const smartReq = requests.find(r => r.projectId === 'proj-smart-irrigation') || requests[0];
        if (smartReq) {
          simulateUniversityAcceptance(smartReq.id);
        }
        setDemoStep(5);
        router.push('/partnerships');
      }
    },
    {
      step: 5,
      title: "5. Active Partnership Collaboration Hub",
      description: "University accepted! Inspect milestones, funding tranches, mentor sessions, and document vault.",
      actionLabel: "Open Collaboration Workspace",
      onAction: () => {
        const smartPart = partnerships.find(p => p.projectId === 'proj-smart-irrigation') || partnerships[0];
        setDemoStep(6);
        router.push(`/partnerships/${smartPart.id}`);
      }
    },
    {
      step: 6,
      title: "6. Technology Transfer & Commercialization",
      description: "Demonstrate high-TRL commercial licensing (AI Crop Disease Detection & Bio-plastics).",
      actionLabel: "Explore Tech Transfer",
      onAction: () => {
        setDemoStep(1);
        router.push('/tech-transfer');
      }
    }
  ];

  const currentStepData = demoSteps.find(s => s.step === demoStep) || demoSteps[0];

  return (
    <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-[#0A2540] text-white border-b border-indigo-800/40 px-4 py-2.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Step Info */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-1.5 bg-orange-500/20 text-orange-300 border border-orange-500/40 px-2.5 py-1 rounded-full text-xs font-bold shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SIH 14-Step Guided Demo Flow</span>
          </div>
          <div className="text-xs">
            <span className="font-extrabold text-orange-400 mr-2">{currentStepData.title}:</span>
            <span className="text-slate-300 hidden sm:inline">{currentStepData.description}</span>
          </div>
        </div>

        {/* Step Actions & Quick Step Selector */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <div className="flex items-center gap-1 mr-2">
            {[1, 2, 3, 4, 5, 6].map((st) => (
              <button
                key={st}
                onClick={() => {
                  setDemoStep(st);
                  if (st === 1) router.push('/');
                  if (st === 2) router.push('/projects/proj-smart-irrigation');
                  if (st === 3) router.push('/projects/proj-smart-irrigation/partner');
                  if (st === 4) router.push('/partnerships');
                  if (st === 5) router.push('/partnerships/part-001');
                  if (st === 6) router.push('/tech-transfer');
                }}
                className={`w-6 h-6 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                  demoStep === st
                    ? 'bg-orange-500 text-white ring-2 ring-orange-300 scale-110'
                    : demoStep > st
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
                title={`Jump to Step ${st}`}
              >
                {demoStep > st ? '✓' : st}
              </button>
            ))}
          </div>

          <Button
            size="sm"
            variant="saffron"
            onClick={currentStepData.onAction}
            className="text-xs font-bold shadow-md animate-pulse hover:animate-none"
          >
            <span>{currentStepData.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

      </div>
    </div>
  );
}
