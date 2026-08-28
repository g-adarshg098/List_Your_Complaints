import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatCardRow } from '../../components/common/StatCardRow';
import { LedgerTable, Column } from '../../components/common/LedgerTable';
import { ANALYTICS_SECTORS, UNIVERSITY_PARTICIPATION_LEDGER } from '../../data/mockData';

export const AnalyticsDashboard: React.FC = () => {
  const { user } = useAuth();
  const { challenges, projects, collaborations } = useData();

  const [timeframe, setTimeframe] = useState<'12M' | '6M' | 'YTD'>('12M');
  const [notification, setNotification] = useState('');

  const stats = [
    {
      index: '01',
      label: 'Patents Filed',
      value: 42 + projects.length,
      subtext: '+12 PCT applications',
      variant: 'primary' as const,
    },
    {
      index: '02',
      label: 'Startups Created',
      value: 18 + collaborations.length,
      subtext: 'Commercialized spin-outs',
      variant: 'secondary' as const,
    },
    {
      index: '03',
      label: 'Community Impact Score',
      value: '94.2',
      subtext: 'Out of 100 benchmark',
      variant: 'tertiary' as const,
    },
    {
      index: '04',
      label: 'Capital Mobilized',
      value: '$14.8M',
      subtext: 'Grant + Corporate Match',
      variant: 'primary' as const,
    },
  ];

  const handleExportReport = () => {
    const headers = ['Institution / Center of Excellence', 'Active Projects', 'Completed', 'Patents', 'Impact Index Score'];
    const rows = UNIVERSITY_PARTICIPATION_LEDGER.map((u) => [
      `"${u.institution}"`,
      u.activeProjects,
      u.completed,
      u.patents,
      `${u.impactScore}/100`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'statutory-impact-report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotification('Statutory Impact Report CSV generated and downloaded successfully.');
    setTimeout(() => setNotification(''), 4000);
  };

  const univColumns: Column<(typeof UNIVERSITY_PARTICIPATION_LEDGER)[0]>[] = [
    {
      header: 'Institution / Center of Excellence',
      accessor: (item) => (
        <span className="font-bold text-[#1A2614] text-sm">{item.institution}</span>
      ),
      width: '45%',
    },
    {
      header: 'Active Projects',
      accessor: (item) => <span className="font-mono text-xs font-bold text-[#43aeff]">{item.activeProjects}</span>,
      width: '15%',
    },
    {
      header: 'Completed',
      accessor: (item) => <span className="font-mono text-xs text-[#10b981] font-bold">{item.completed}</span>,
      width: '15%',
    },
    {
      header: 'Patents',
      accessor: (item) => <span className="font-mono text-xs text-[#cf55fe] font-bold">{item.patents}</span>,
      width: '10%',
    },
    {
      header: 'Impact Index',
      accessor: (item) => (
        <span className="font-mono text-xs font-bold text-[#1A2614] bg-black/[0.04] px-2.5 py-1 rounded-full border border-[rgba(58,92,53,0.15)]">
          {item.impactScore}/100
        </span>
      ),
      width: '15%',
    },
  ];

  // Monthly submissions vs resolutions trend data
  const monthlyData = [
    { month: 'Sep', submissions: 64, resolutions: 38 },
    { month: 'Oct', submissions: 78, resolutions: 45 },
    { month: 'Nov', submissions: 92, resolutions: 58 },
    { month: 'Dec', submissions: 85, resolutions: 62 },
    { month: 'Jan', submissions: 110, resolutions: 74 },
    { month: 'Feb', submissions: 125, resolutions: 88 },
    { month: 'Mar', submissions: 140, resolutions: 96 },
    { month: 'Apr', submissions: 135, resolutions: 104 },
    { month: 'May', submissions: 155, resolutions: 118 },
    { month: 'Jun', submissions: 168, resolutions: 130 },
    { month: 'Jul', submissions: 182, resolutions: 144 },
    { month: 'Aug', submissions: 194, resolutions: 158 },
  ];

  const maxVal = 200;
  const directorateDisplay = user?.organizationName || 'National Statistical Bureau';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#43aeff]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                National Statistical Bureau • {directorateDisplay}
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Statistical Analytics <span className="text-[#8A5A00]">Overview</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Telemetry tracking {challenges.length + 1240} societal challenge intake records, academic resolution throughput, and institutional translation velocity.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <div className="flex rounded-full border border-[rgba(58,92,53,0.15)] bg-white/[0.02] p-1">
              {(['12M', '6M', 'YTD'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`px-3.5 py-1 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                    timeframe === t
                      ? 'bg-gradient-to-r from-[#ff8262] via-[#cf55fe] to-[#43aeff] text-white font-bold shadow-[0_0_15px_rgba(207,85,254,0.35)]'
                      : 'text-[#6B7B5E] hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              onClick={handleExportReport}
              className="finanex-button-primary text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              <span>Export Dossier (PDF)</span>
            </button>
          </div>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span>✔ {notification}</span>
          <button onClick={() => setNotification('')} className="text-[#10b981] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Metric Cards Row */}
      <StatCardRow stats={stats} columns={4} />

      {/* Visualizer Row: Submissions vs Resolutions Bar Chart */}
      <div className="rounded-2xl ss-card p-6 md:p-8 space-y-6 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 border-b border-[rgba(58,92,53,0.15)] pb-4">
          <div>
            <h3 className="font-sans text-xl text-[#1A2614] font-bold tracking-tight">
              Citizen Intakes vs. Academic Resolutions
            </h3>
            <p className="font-sans text-xs text-[#6B7B5E] mt-0.5">
              Monthly intake throughput compared against validated benchtop & pilot milestone achievements.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#cf55fe] inline-block shadow-[0_0_10px_rgba(207,85,254,0.5)]"></span>
              <span className="text-[#2C3B28]">Intakes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#10b981] inline-block shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
              <span className="text-[#2C3B28]">Resolutions</span>
            </div>
          </div>
        </div>

        {/* Flat-Stack Bar Chart Visualization */}
        <div className="grid grid-cols-12 gap-3 pt-6 items-end h-64 border-b border-[rgba(58,92,53,0.15)] pb-3">
          {monthlyData.map((d) => {
            const subHeight = (d.submissions / maxVal) * 100;
            const resHeight = (d.resolutions / maxVal) * 100;

            return (
              <div key={d.month} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                <div className="w-full flex justify-center items-end gap-1.5 h-full">
                  <div
                    style={{ height: `${subHeight}%` }}
                    className="w-1/2 bg-gradient-to-t from-[#cf55fe]/60 to-[#cf55fe] rounded-t-lg group-hover:brightness-125 transition-all relative"
                    title={`Submissions: ${d.submissions}`}
                  />
                  <div
                    style={{ height: `${resHeight}%` }}
                    className="w-1/2 bg-gradient-to-t from-[#10b981]/60 to-[#10b981] rounded-t-lg group-hover:brightness-125 transition-all relative"
                    title={`Resolutions: ${d.resolutions}`}
                  />
                </div>
                <span className="font-mono text-[10px] text-[#6B7B5E] font-bold mt-1 group-hover:text-white transition-colors">
                  {d.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sector Distribution Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl ss-card p-6 space-y-4 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
          <h3 className="font-sans text-lg text-[#1A2614] font-bold border-b border-[rgba(58,92,53,0.15)] pb-3">
            Domain Sector Allocation Matrix
          </h3>
          <div className="space-y-4 font-sans text-xs">
            {ANALYTICS_SECTORS.map((sec) => (
              <div key={sec.name} className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="font-bold text-[#1A2614]">{sec.name}</span>
                  <span className="text-[#6B7B5E]">{sec.count} Projects ({sec.percentage}%)</span>
                </div>
                <div className="w-full h-2 bg-white/[0.04] rounded-full overflow-hidden border border-[rgba(58,92,53,0.1)]">
                  <div
                    className="h-full bg-gradient-to-r from-[#ff8262] via-[#cf55fe] to-[#43aeff] rounded-full"
                    style={{ width: `${sec.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Translation Speed Gauge Card */}
        <div className="rounded-2xl ss-card p-6 space-y-4 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
          <h3 className="font-sans text-lg text-[#1A2614] font-bold border-b border-[rgba(58,92,53,0.15)] pb-3">
            Statutory Velocity Indicators
          </h3>
          <div className="space-y-3.5 text-xs font-sans">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] flex justify-between items-center">
              <div>
                <p className="font-bold text-[#1A2614] text-sm">Average AI Triage Velocity</p>
                <p className="text-[#6B7B5E] mt-0.5">Inbound filing to department allocation</p>
              </div>
              <span className="font-mono text-base text-[#10b981] font-bold">14.2 Hours</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] flex justify-between items-center">
              <div>
                <p className="font-bold text-[#1A2614] text-sm">Academic Teaming Lead Time</p>
                <p className="text-[#6B7B5E] mt-0.5">Routing to squad charter stamping</p>
              </div>
              <span className="font-mono text-base text-[#43aeff] font-bold">6.8 Days</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] flex justify-between items-center">
              <div>
                <p className="font-bold text-[#1A2614] text-sm">Industry Translation Match Rate</p>
                <p className="text-[#6B7B5E] mt-0.5">Proposals transitioned to corporate LOI</p>
              </div>
              <span className="font-mono text-base text-[#cf55fe] font-bold">78.4%</span>
            </div>
          </div>
        </div>
      </div>

      {/* University Participation Rankings Ledger */}
      <div className="space-y-5">
        <h3 className="font-sans text-xl text-[#1A2614] font-bold border-b border-[rgba(58,92,53,0.15)] pb-3">
          University Participation & Research Throughput Ledger
        </h3>
        <LedgerTable
          data={UNIVERSITY_PARTICIPATION_LEDGER}
          columns={univColumns}
          keyExtractor={(item) => item.institution}
          showIndex={true}
        />
      </div>
    </div>
  );
};
