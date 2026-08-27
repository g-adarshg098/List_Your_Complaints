'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  FileCheck2,
  Users,
  GraduationCap,
  Building2,
  Lock,
  Download,
  FileText,
  CheckCircle2,
  Edit3,
} from 'lucide-react';
import { Project, IPRecord, PatentStatus, TechTransferStatus } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/utils';

interface Props {
  project: Project;
}

export const IPManagementPanel: React.FC<Props> = ({ project }) => {
  const { updateIPRecord, currentRole, currentUser } = useApp();
  const ip = project.ipRecord;

  const [isEditing, setIsEditing] = useState(false);
  const [patentStatus, setPatentStatus] = useState<PatentStatus>(
    ip?.patentStatus || 'not_started'
  );
  const [techTransferStatus, setTechTransferStatus] = useState<TechTransferStatus>(
    ip?.technologyTransferStatus || 'not_started'
  );
  const [patentAppNumber, setPatentAppNumber] = useState(ip?.patentApplicationNumber || '');
  const [univOwnership, setUnivOwnership] = useState(ip?.universityOwnershipPercentage || 60);
  const [indOwnership, setIndOwnership] = useState(ip?.industryOwnershipPercentage || 40);

  if (!ip) {
    return (
      <div className="p-12 text-center text-slate-400 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-3">
        <Sparkles className="w-10 h-10 text-slate-600 mx-auto" />
        <h3 className="text-sm font-bold text-white">No IP Record Initialized</h3>
        <p className="text-xs max-w-md mx-auto">
          Establish the Project Baseline or Link an Industry Partner to initialize intellectual property terms.
        </p>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateIPRecord(project.id, {
      patentStatus,
      technologyTransferStatus: techTransferStatus,
      patentApplicationNumber: patentAppNumber,
      universityOwnershipPercentage: Number(univOwnership),
      industryOwnershipPercentage: Number(indOwnership),
    });
    setIsEditing(false);
  };

  const getPatentBadge = (status: PatentStatus) => {
    switch (status) {
      case 'not_started':
        return { label: 'Not Started', class: 'bg-slate-800 text-slate-400' };
      case 'under_review':
        return { label: 'Under Review', class: 'bg-amber-500/20 text-amber-300 border border-amber-500/30' };
      case 'filed':
        return { label: 'Patent Filed', class: 'bg-blue-500/20 text-blue-300 border border-blue-500/30' };
      case 'approved':
        return { label: 'Patent Granted', class: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' };
      case 'transferred':
        return { label: 'IP Transferred', class: 'bg-purple-500/20 text-purple-300 border border-purple-500/30' };
    }
  };

  const patentBadge = getPatentBadge(ip.patentStatus);

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">Intellectual Property & Technology Transfer</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${patentBadge.class}`}>
                {patentBadge.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              IP Classification: {ip.ipType} • Confidentiality: {ip.confidentialityStatus}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
        >
          <Edit3 className="w-4 h-4 text-purple-400" />
          <span>{isEditing ? 'Cancel' : 'Update IP Registry'}</span>
        </button>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <form
          onSubmit={handleSave}
          className="p-6 rounded-2xl bg-slate-900 border border-purple-500/40 space-y-4 shadow-2xl text-xs"
        >
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-purple-400" />
            <span>Update IP Status & Ownership Terms</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Patent Filing Status:
              </label>
              <select
                value={patentStatus}
                onChange={(e) => setPatentStatus(e.target.value as PatentStatus)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="not_started">Not Started</option>
                <option value="under_review">Under Review</option>
                <option value="filed">Filed</option>
                <option value="approved">Approved / Granted</option>
                <option value="transferred">Transferred</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Technology Transfer Status:
              </label>
              <select
                value={techTransferStatus}
                onChange={(e) => setTechTransferStatus(e.target.value as TechTransferStatus)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="not_started">Not Started</option>
                <option value="in_discussion">In Discussion</option>
                <option value="agreement_drafted">Agreement Drafted</option>
                <option value="signed">Signed</option>
                <option value="transferred">Transferred</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Patent Docket / Application Number:
              </label>
              <input
                type="text"
                value={patentAppNumber}
                onChange={(e) => setPatentAppNumber(e.target.value)}
                placeholder="e.g. IN-PAT-2026-410098"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-emerald-400 mb-1">
                University Ownership (%):
              </label>
              <input
                type="number"
                value={univOwnership}
                onChange={(e) => setUnivOwnership(Number(e.target.value))}
                min={0}
                max={100}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-indigo-400 mb-1">
                Industry Ownership (%):
              </label>
              <input
                type="number"
                value={indOwnership}
                onChange={(e) => setIndOwnership(Number(e.target.value))}
                min={0}
                max={100}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold shadow-md shadow-purple-600/30"
            >
              Save IP Terms
            </button>
          </div>
        </form>
      )}

      {/* Ownership Split Matrix Visualizer */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Joint IP Equity & Ownership Distribution Split:
          </span>
          <span className="text-xs font-mono font-bold text-slate-200">
            {ip.universityOwnershipPercentage}% Univ / {ip.industryOwnershipPercentage}% Industry
          </span>
        </div>

        {/* Visual Multi-Color Bar */}
        <div className="w-full h-4 rounded-full bg-slate-800 overflow-hidden flex">
          <div
            className="bg-emerald-500 h-full flex items-center justify-center text-[10px] font-bold text-white"
            style={{ width: `${ip.universityOwnershipPercentage}%` }}
          >
            {ip.universityOwnershipPercentage}% Univ
          </div>
          <div
            className="bg-indigo-500 h-full flex items-center justify-center text-[10px] font-bold text-white"
            style={{ width: `${ip.industryOwnershipPercentage}%` }}
          >
            {ip.industryOwnershipPercentage}% Ind
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span>{project.university}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
            <span>{project.industryPartnerName || 'Industry Partner'}</span>
          </span>
        </div>
      </div>

      {/* IP Registry Details */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl text-xs">
        <div className="space-y-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Invention Title
            </span>
            <p className="font-semibold text-slate-100 text-sm mt-0.5">{ip.title}</p>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Recognized Contributors & Co-Inventors:
            </span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {ip.contributors.map((contrib, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 flex items-center gap-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-purple-400" />
                  <span>{contrib}</span>
                </span>
              ))}
            </div>
          </div>

          {ip.licenseTerms && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Licensing & Commercialization Terms:
              </span>
              <p className="mt-1 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 leading-relaxed">
                {ip.licenseTerms}
              </p>
            </div>
          )}

          {/* Supporting Documents */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Supporting Legal & Patent Documents:
            </span>
            <div className="mt-2 space-y-2">
              {ip.supportingDocuments.map((doc, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-purple-400" />
                    <span className="font-medium text-slate-200">{doc.name}</span>
                  </div>
                  <button className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    <span>Download</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
