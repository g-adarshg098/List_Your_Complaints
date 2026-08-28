import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatCardRow } from '../../components/common/StatCardRow';
import { StatusStamp } from '../../components/common/StatusStamp';

export const IndustryHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { opportunities, collaborations } = useData();

  const companyDisplay = user?.organizationName || 'Corporate Innovation Consortia';
  const divisionDisplay = user?.department || 'R&D Translation Office';

  const stats = [
    {
      index: '01',
      label: 'Open Opportunities',
      value: opportunities.length,
      subtext: `Targeting ${user?.sectorFocus || 'Industrial Co-Development'}`,
      variant: 'primary' as const,
    },
    {
      index: '02',
      label: 'Active Collaborations',
      value: collaborations.length,
      subtext: `${collaborations.filter((c) => c.status === 'ACTIVE').length} pilot trials underway`,
      variant: 'secondary' as const,
    },
    {
      index: '03',
      label: 'Commercialized Solutions',
      value: 8,
      subtext: '$4.2M societal ROI mobilized',
      variant: 'tertiary' as const,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Corporate Innovation & Translation • {companyDisplay} ({divisionDisplay})
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Industry Representative <span className="finanex-gradient-text">Overview</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Welcome back, <strong className="text-[#1A2614]">{user?.name || 'Industry Partner'}</strong> ({user?.designation || 'Corporate Liaison'}). Discover accredited academic research initiatives ready for private-sector co-development, technology transfer, and commercial deployment.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => navigate('/industry/opportunities')}
              className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              Browse Opportunities ({opportunities.length})
            </button>
            <button
              onClick={() => navigate('/industry/collaborations')}
              className="finanex-button-secondary text-xs font-mono uppercase tracking-wider cursor-pointer"
            >
              My Collaborations ({collaborations.length})
            </button>
          </div>
        </div>
      </div>

      {/* 3-Column Stat Card Row */}
      <StatCardRow stats={stats} columns={3} />

      {/* Featured High-Alignment Opportunities */}
      <div className="space-y-5">
        <div className="flex justify-between items-end border-b border-[rgba(58,92,53,0.15)] pb-3">
          <div>
            <h3 className="font-sans text-xl sm:text-2xl text-[#1A2614] font-bold tracking-tight">
              Featured Research Seeking Industry Partners
            </h3>
            <p className="font-sans text-xs text-[#6B7B5E] mt-0.5">
              Academic initiatives vetted by National Screening and seeking corporate co-development, pilot sites, or licensing.
            </p>
          </div>
          <button
            onClick={() => navigate('/industry/opportunities')}
            className="font-mono text-xs text-[#cf55fe] hover:text-[#ff8262] transition-colors"
          >
            View Full Catalog ({opportunities.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {opportunities.slice(0, 2).map((opp) => (
            <div key={opp.id} className="group rounded-2xl ss-card p-6 space-y-4 hover:border-[#4A6741]/40 transition-all duration-300 shadow-[0_2px_12px_rgba(45,74,45,0.08)] flex flex-col justify-between hover:-translate-y-0.5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#43aeff]">{opp.code}</span>
                  <div className="flex items-center gap-2">
                    <StatusStamp label={opp.category} variant="neutral" size="sm" />
                    <span className="font-mono text-xs text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded-full border border-[#10b981]/30 font-bold">
                      {opp.matchScore}% Match
                    </span>
                  </div>
                </div>

                <h4 className="font-sans text-lg text-[#1A2614] font-bold tracking-tight">
                  {opp.title}
                </h4>
                <p className="font-sans text-xs text-[#2C3B28] leading-relaxed">
                  {opp.abstract}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {opp.engagementTypes.map((type) => (
                    <span key={type} className="px-2.5 py-0.5 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 font-mono text-[10px] text-[#f59e0b] font-bold">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(58,92,53,0.1)] flex justify-between items-center text-xs font-mono">
                <span className="text-[#6B7B5E]">{opp.institution} • {opp.leadPI}</span>
                <button
                  onClick={() => navigate('/industry/opportunities')}
                  className="finanex-button-primary text-[11px] font-mono py-1.5 px-3.5 cursor-pointer"
                >
                  Express Interest
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Joint Venture Alliances Snapshot */}
      <div className="space-y-5">
        <div className="flex justify-between items-end border-b border-[rgba(58,92,53,0.15)] pb-3">
          <div>
            <h3 className="font-sans text-xl sm:text-2xl text-[#1A2614] font-bold tracking-tight">
              Active Joint Alliances Ledger
            </h3>
            <p className="font-sans text-xs text-[#6B7B5E] mt-0.5">
              Commercial translation programs currently funded or mentored by {companyDisplay}.
            </p>
          </div>
          <button
            onClick={() => navigate('/industry/collaborations')}
            className="font-mono text-xs text-[#cf55fe] hover:text-[#ff8262] transition-colors"
          >
            Manage All Collaborations →
          </button>
        </div>

        <div className="rounded-2xl ss-card overflow-hidden divide-y divide-[#EDE9E3] shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
          {collaborations.map((collab) => (
            <div key={collab.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs font-bold text-[#43aeff]">{collab.code}</span>
                  <StatusStamp label={collab.stageBadge} variant="copper" size="sm" dot />
                </div>
                <h4 className="font-bold text-sm text-[#1A2614]">{collab.title}</h4>
                <p className="text-xs text-[#6B7B5E] mt-1">
                  Partner: <strong className="text-[#1A2614]">{collab.universityPartner}</strong> • PI: {collab.leadAcademicPI} • Liaison: <strong className="text-[#1A2614]">{collab.corporateLiaison || user?.name}</strong>
                </p>
              </div>

              <div className="flex items-center gap-4 text-right">
                <div>
                  <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block">Committed Grant</span>
                  <span className="font-sans text-base text-[#10b981] font-bold">{collab.budgetCommitted}</span>
                </div>
                <button
                  onClick={() => navigate('/industry/collaborations')}
                  className="finanex-button-secondary text-xs font-mono py-1.5 px-3.5 cursor-pointer"
                >
                  Inspect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
