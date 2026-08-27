'use client';

import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  IndianRupee,
  UserCheck,
  Rocket,
  Sparkles,
  Link2,
  ExternalLink,
  ShieldCheck,
  Search,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { IndustryPartner } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { LinkIndustryModal } from './LinkIndustryModal';

export const ConfirmedPartnersList: React.FC = () => {
  const { partners, activeProject, activeProjectId } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPartnerForLink, setSelectedPartnerForLink] = useState<string | null>(null);

  const filteredPartners = partners.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.partnershipType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.technicalMentor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-400" />
              <span>Confirmed Industry Partners Catalog</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
              Industry Dependency Feeds
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Confirmed industry and CSR sponsors ready for PLMS project binding, joint milestone definition, and pilot testing.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search partners..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Grid of Partners */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPartners.map((partner) => {
          const isLinkedToActive = activeProject?.industryPartnerId === partner.id;

          return (
            <div
              key={partner.id}
              className={`p-6 rounded-2xl bg-slate-900/90 border transition-all shadow-xl space-y-4 flex flex-col justify-between ${
                isLinkedToActive
                  ? 'border-indigo-500/50 bg-indigo-950/10'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 text-indigo-400 flex items-center justify-center font-bold">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white text-sm">{partner.name}</h3>
                        {partner.isCsrPartner && (
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            CSR Partner
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{partner.partnershipType}</p>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                    {formatCurrency(partner.fundingCommitment)}
                  </span>
                </div>

                {/* Technical Mentor Card */}
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                    Assigned Technical Mentor:
                  </span>
                  <p className="font-semibold text-slate-200">
                    {partner.technicalMentor.name} • <span className="text-slate-400 font-normal">{partner.technicalMentor.designation}</span>
                  </p>
                  <p className="text-[11px] text-blue-400 font-mono">Expertise: {partner.technicalMentor.expertise}</p>
                </div>

                {/* Pilot & IP Requirements */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                      <Rocket className="w-3.5 h-3.5 text-amber-400" />
                      Pilot Requirements:
                    </span>
                    <p className="text-slate-300 text-[11px] mt-0.5 line-clamp-2">
                      {partner.pilotRequirements}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      IP & Commercial Licensing Terms:
                    </span>
                    <p className="text-slate-300 text-[11px] mt-0.5 line-clamp-2">
                      {partner.ipRequirements}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-500 font-mono">
                  Confirmed: {formatDate(partner.confirmedDate)}
                </span>

                {isLinkedToActive ? (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-bold text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Linked to Active Project</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedPartnerForLink(partner.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Link to Active Project</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Linking */}
      {selectedPartnerForLink && (
        <LinkIndustryModal
          isOpen={!!selectedPartnerForLink}
          onClose={() => setSelectedPartnerForLink(null)}
          projectId={activeProjectId}
        />
      )}
    </div>
  );
};
