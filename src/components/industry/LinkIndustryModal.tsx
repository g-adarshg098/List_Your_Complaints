'use client';

import React, { useState } from 'react';
import { X, Building2, ShieldCheck, IndianRupee, ArrowRight, UserCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
}

export const LinkIndustryModal: React.FC<Props> = ({ isOpen, onClose, projectId }) => {
  const { partners, linkIndustryPartner, activeProject } = useApp();
  const confirmedPartners = partners.filter((p) => p.status === 'confirmed');
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>(
    confirmedPartners[0]?.id || ''
  );

  if (!isOpen) return null;

  const selectedPartner = partners.find((p) => p.id === selectedPartnerId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartnerId) return;

    linkIndustryPartner(projectId, selectedPartnerId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Link Confirmed Industry Partner</h3>
              <p className="text-[11px] text-slate-400">Only confirmed partners from Industry Module are eligible</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Select Confirmed Industry Partner:
            </label>
            <select
              value={selectedPartnerId}
              onChange={(e) => setSelectedPartnerId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white"
              required
            >
              {confirmedPartners.map((partner) => (
                <option key={partner.id} value={partner.id}>
                  {partner.name} ({partner.partnershipType}) — Commitment: {formatCurrency(partner.fundingCommitment)}
                </option>
              ))}
            </select>
          </div>

          {selectedPartner && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-white text-xs">{selectedPartner.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold">
                  {selectedPartner.partnershipType}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                <div>
                  <span>Technical Mentor:</span>
                  <p className="text-slate-200 font-semibold">{selectedPartner.technicalMentor.name}</p>
                </div>
                <div>
                  <span>Funding Commitment:</span>
                  <p className="text-emerald-400 font-bold font-mono">
                    {formatCurrency(selectedPartner.fundingCommitment)}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">Pilot Requirements:</span>
                <p className="text-slate-300 text-[11px] mt-0.5">{selectedPartner.pilotRequirements}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">IP Terms:</span>
                <p className="text-slate-300 text-[11px] mt-0.5">{selectedPartner.ipRequirements}</p>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 flex items-center gap-1.5 shadow-md shadow-indigo-600/30 cursor-pointer"
            >
              <span>Link Partner to Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
