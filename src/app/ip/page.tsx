'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, FileText, CheckCircle2, Building2, GraduationCap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { IPManagementPanel } from '@/components/ip/IPManagementPanel';
import { getIPStatusBadge } from '@/lib/utils';

export default function IPPortfolioPage() {
  const { projects, activeProject, setActiveProjectId } = useApp();

  const projectsWithIP = projects.filter((p) => p.ipRecord);

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <span>Intellectual Property & Technology Transfer Hub</span>
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
              Tech Transfer Registry
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Tracking co-invention ownership splits, patent filing dockets, confidentiality agreements, and university-to-industry commercialization.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">
            {projectsWithIP.length} Active IP Dockets
          </span>
        </div>
      </div>

      {/* Active Project IP Management Focus */}
      {activeProject && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">
                Focused IP Docket
              </span>
              <h2 className="text-base font-bold text-white">
                {activeProject.projectNumber} — {activeProject.title}
              </h2>
            </div>
            <Link
              href={`/projects/${activeProject.id}?tab=ip`}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>Open in Project Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <IPManagementPanel project={activeProject} />
        </div>
      )}

      {/* IP Portfolio Table across all projects */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs">
        <h3 className="text-sm font-bold text-white">Portfolio Technology Transfer Roster</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-2">Docket / Project</th>
                <th className="pb-3">IP Title</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Univ. Ownership</th>
                <th className="pb-3">Patent Status</th>
                <th className="pb-3">Transfer Status</th>
                <th className="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {projectsWithIP.map((proj) => {
                const ip = proj.ipRecord!;
                const pBadge = getIPStatusBadge(ip.patentStatus);
                const tBadge = getIPStatusBadge(ip.technologyTransferStatus);

                return (
                  <tr key={ip.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 pl-2">
                      <span className="font-mono font-bold text-blue-400">
                        {ip.patentApplicationNumber || ip.id}
                      </span>
                      <div className="text-slate-400 truncate max-w-[180px]">{proj.projectNumber}</div>
                    </td>
                    <td className="py-3 font-semibold text-slate-200 truncate max-w-[220px]">
                      {ip.title}
                    </td>
                    <td className="py-3 text-slate-400 uppercase font-mono text-[11px]">
                      {ip.ipType.replace(/_/g, ' ')}
                    </td>
                    <td className="py-3 font-mono font-bold text-emerald-400">
                      {ip.universityOwnershipPercentage}% Univ / {ip.industryOwnershipPercentage}% Ind
                    </td>
                    <td className="py-3">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${pBadge.className}`}>
                        {pBadge.label}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${tBadge.className}`}>
                        {tBadge.label}
                      </span>
                    </td>
                    <td className="py-3 text-right pr-2">
                      <button
                        onClick={() => setActiveProjectId(proj.id)}
                        className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 font-bold text-[11px]"
                      >
                        Select
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
