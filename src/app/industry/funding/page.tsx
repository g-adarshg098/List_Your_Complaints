'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { FundingDashboard } from '@/components/industry/FundingDashboard';

export default function GlobalFundingPage() {
  const { activeProject } = useApp();

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-white">Project Funding & Escrow Disbursements</h1>
          <p className="text-xs text-slate-400 mt-1">
            Displaying financial tranches and release conditions for <strong>{activeProject?.projectNumber}: {activeProject?.title}</strong>
          </p>
        </div>
      </div>

      {activeProject && <FundingDashboard project={activeProject} />}
    </div>
  );
}
