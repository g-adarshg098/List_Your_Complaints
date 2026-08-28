import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatusStamp } from '../../components/common/StatusStamp';
import { LifecycleTracker } from '../../components/common/LifecycleTracker';
import { Modal } from '../../components/common/Modal';
import { IndustryOpportunity } from '../../types';

type EngagementType = 'Mentoring' | 'Co-development' | 'Funding' | 'Prototyping' | 'Pilot' | 'Tech Transfer';

export const BrowseOpportunities: React.FC = () => {
  const { user } = useAuth();
  const { opportunities, submitLOI } = useData();

  const [search, setSearch] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<EngagementType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedOpp, setSelectedOpp] = useState<IndustryOpportunity | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [interestType, setInterestType] = useState<EngagementType>('Co-development');
  const [pledgeNotes, setPledgeNotes] = useState('We can provide full-scale test facilities, industrial tooling, and $75,000 pilot match funding.');
  const [budgetCommitted, setBudgetCommitted] = useState('$75,000 Direct Match');
  const [notification, setNotification] = useState('');

  const allEngagementTypes: EngagementType[] = ['Mentoring', 'Co-development', 'Funding', 'Prototyping', 'Pilot', 'Tech Transfer'];
  const categories = ['ALL', 'Water & Agriculture', 'Healthcare Tech', 'Urban Ecology', 'Civic Infrastructure', 'Clean Energy'];

  const toggleEngagementFilter = (type: EngagementType) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const filteredOpportunities = opportunities.filter((opp) => {
    const matchesSearch =
      opp.title.toLowerCase().includes(search.toLowerCase()) ||
      opp.code.toLowerCase().includes(search.toLowerCase()) ||
      opp.institution.toLowerCase().includes(search.toLowerCase()) ||
      opp.seeking.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || opp.category.includes(selectedCategory);

    const matchesTypes =
      selectedTypes.length === 0 ||
      selectedTypes.some((t) => opp.engagementTypes.includes(t));

    return matchesSearch && matchesCategory && matchesTypes;
  });

  const handleOpenExpressInterest = (opp: IndustryOpportunity) => {
    setSelectedOpp(opp);
    setIsModalOpen(true);
  };

  const handleConfirmInterest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOpp) return;

    submitLOI(
      selectedOpp.id,
      user?.name || 'Corporate Liaison',
      user?.organizationName || 'Industrial Consortia Partner',
      budgetCommitted,
      pledgeNotes
    );

    setIsModalOpen(false);
    setNotification(`Formal Letter of Intent dispatched to ${selectedOpp.institution} for "${selectedOpp.title}". Added to Active Collaborations.`);
    setTimeout(() => setNotification(''), 5000);
  };

  const companyDisplay = user?.organizationName || 'Corporate Innovation Consortia';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Corporate Co-Development Portal • {companyDisplay}
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Browse Research <span className="finanex-gradient-text">Opportunities</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Explore accredited societal innovations seeking industry translation, prototyping tooling, pilot deployment sites, or licensing.
            </p>
          </div>
          <div className="font-mono text-xs text-[#2C3B28] bg-white/[0.03] px-4 py-2 rounded-2xl border border-[rgba(58,92,53,0.15)] shadow-sm">
            Showing <strong className="text-[#1A2614]">{filteredOpportunities.length}</strong> of {opportunities.length} Opportunities
          </div>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            {notification}
          </span>
          <button onClick={() => setNotification('')} className="text-[#10b981] hover:opacity-75">✕</button>
        </div>
      )}

      {/* Filter Matrix */}
      <div className="rounded-2xl ss-card p-5 space-y-4 shadow-[0_2px_12px_rgba(45,74,45,0.08)]">
        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search opportunity code, technology keywords, or university..."
              className="w-full bg-[#030712] border border-white/15 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#cf55fe] focus:shadow-[0_0_15px_rgba(207,85,254,0.2)] transition-all"
            />
            <span className="material-symbols-outlined absolute left-3 top-3 text-[#6B7B5E] text-base">
              search
            </span>
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>Sector: {cat}</option>
            ))}
          </select>
        </div>

        {/* Engagement Type Pill Selectors */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[rgba(58,92,53,0.1)]">
          <span className="font-mono text-[11px] text-[#6B7B5E] uppercase mr-2 font-bold">
            Engagement Modes:
          </span>
          {allEngagementTypes.map((type) => {
            const isSelected = selectedTypes.includes(type);
            return (
              <button
                key={type}
                onClick={() => toggleEngagementFilter(type)}
                className={`px-3.5 py-1 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#ff8262] via-[#cf55fe] to-[#43aeff] text-white font-bold shadow-[0_0_15px_rgba(207,85,254,0.35)]'
                    : 'bg-white/[0.04] text-[#2C3B28] border border-[rgba(58,92,53,0.15)] hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {type}
              </button>
            );
          })}
          {selectedTypes.length > 0 && (
            <button
              onClick={() => setSelectedTypes([])}
              className="font-mono text-xs text-[#cf55fe] hover:text-[#ff8262] transition-colors ml-2 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Opportunities List */}
      <div className="space-y-4">
        {filteredOpportunities.length === 0 ? (
          <div className="p-12 text-center text-[#6B7B5E] rounded-2xl ss-card font-sans">
            No research opportunities matching the specified filter criteria.
          </div>
        ) : (
          filteredOpportunities.map((opp) => (
            <div
              key={opp.id}
              className="group rounded-2xl ss-card p-6 hover:border-[#4A6741]/40 transition-all duration-300 shadow-[0_2px_12px_rgba(45,74,45,0.08)] flex flex-col md:flex-row justify-between gap-6 hover:-translate-y-0.5"
            >
              <div className="space-y-3.5 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#43aeff]">
                    {opp.code}
                  </span>
                  <StatusStamp label={opp.category} variant="neutral" size="sm" />
                  <span className="font-mono text-xs text-[#10b981] bg-[#10b981]/10 px-2.5 py-0.5 rounded-full border border-[#10b981]/30 font-bold">
                    {opp.matchScore}% Match
                  </span>
                  <span className="font-mono text-[11px] text-[#6B7B5E]">
                    Filed: {opp.filingDate}
                  </span>
                </div>

                <div>
                  <h3 className="font-sans text-xl text-[#1A2614] font-bold tracking-tight">
                    {opp.title}
                  </h3>
                  <p className="font-sans text-sm text-[#2C3B28] mt-1 leading-relaxed">
                    {opp.abstract}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-[rgba(58,92,53,0.15)] text-xs space-y-1">
                  <p className="font-bold text-[#cf55fe] font-mono uppercase tracking-wider text-[11px]">Seeking Industry Collaboration:</p>
                  <p className="text-[#2C3B28]">{opp.seeking}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {opp.engagementTypes.map((type) => (
                    <span
                      key={type}
                      className="px-2.5 py-0.5 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 font-mono text-[10px] text-[#f59e0b] font-bold"
                    >
                      {type}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <LifecycleTracker currentStage={opp.lifecycleStage} compact />
                </div>
              </div>

              {/* Action Column */}
              <div className="flex md:flex-col justify-between md:justify-center items-end md:items-end gap-4 md:border-l md:border-[rgba(58,92,53,0.15)] md:pl-6 min-w-[210px]">
                <div className="text-right">
                  <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block font-semibold">
                    Originating Lab
                  </span>
                  <p className="font-bold text-xs text-[#1A2614] mt-0.5">{opp.institution}</p>
                  <p className="text-[11px] text-[#6B7B5E]">PI: {opp.leadPI}</p>
                </div>

                <button
                  onClick={() => handleOpenExpressInterest(opp)}
                  className="finanex-button-primary text-xs font-mono uppercase tracking-wider w-full text-center cursor-pointer"
                >
                  Express Interest →
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Express Interest Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Submit Expression of Corporate Interest"
        subtitle={`Research Initiative: ${selectedOpp?.code} • ${selectedOpp?.title}`}
        footer={
          <>
            <button
              onClick={() => setIsModalOpen(false)}
              className="finanex-button-secondary text-xs font-mono py-2 px-4 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmInterest}
              className="finanex-button-primary text-xs font-mono py-2 px-5 font-bold uppercase tracking-wider cursor-pointer"
            >
              Dispatch Statutory Letter of Intent
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-[rgba(58,92,53,0.15)] text-xs">
            <p className="font-bold text-[#1A2614] text-sm">{selectedOpp?.title}</p>
            <p className="text-[#6B7B5E] mt-1">{selectedOpp?.institution} • Lead: {selectedOpp?.leadPI}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block font-semibold">Corporate Entity</span>
              <p className="font-bold text-[#1A2614] mt-0.5">{companyDisplay}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] text-[#6B7B5E] uppercase block font-semibold">Liaison Officer</span>
              <p className="font-bold text-[#1A2614] mt-0.5">{user?.name || 'Corporate Representative'}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Primary Engagement Mode
            </label>
            <select
              value={interestType}
              onChange={(e) => setInterestType(e.target.value as EngagementType)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
            >
              {allEngagementTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Committed Grant / In-Kind Match
            </label>
            <input
              type="text"
              value={budgetCommitted}
              onChange={(e) => setBudgetCommitted(e.target.value)}
              placeholder="e.g. $100,000 Match + Prototyping Lab Access"
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-xs font-semibold text-[#2C3B28] uppercase tracking-wider block">
              Corporate Capabilities & Resource Commitment
            </label>
            <textarea
              rows={3}
              value={pledgeNotes}
              onChange={(e) => setPledgeNotes(e.target.value)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
