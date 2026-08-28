import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatCardRow } from '../../components/common/StatCardRow';
import { StatusStamp } from '../../components/common/StatusStamp';
import { LifecycleTracker } from '../../components/common/LifecycleTracker';
import { Modal } from '../../components/common/Modal';
import { ProblemProofAttachment } from '../../types';

export const CitizenHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { challenges, addChallengeNote } = useData();

  const [viewingProof, setViewingProof] = useState<ProblemProofAttachment | null>(null);
  const [noteChallenge, setNoteChallenge] = useState<typeof challenges[0] | null>(null);
  const [citizenNoteText, setCitizenNoteText] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [noteToast, setNoteToast] = useState('');

  const orgName = (user?.organizationName || '').toLowerCase().trim();
  const userName = (user?.name || '').toLowerCase().trim();

  const displayedFilings = challenges.filter((c) => {
    const origin = c.citizenOrigin.toLowerCase();
    const matchesOrg = orgName.length > 0 && origin.includes(orgName);
    const matchesUser = userName.length > 0 && origin.includes(userName);
    return matchesOrg || matchesUser;
  });

  const universityAssignedCount = displayedFilings.filter(
    (c) => c.lifecycleStage === 'university' || c.status === 'TEAM_FORMED' || c.status === 'IN_PROGRESS'
  ).length;

  const industryOrImpactCount = displayedFilings.filter(
    (c) => c.lifecycleStage === 'industry' || c.lifecycleStage === 'impact'
  ).length;

  const resolvedCivicCount = displayedFilings.filter(
    (c) => c.status === 'COMPLETED' || c.lifecycleStage === 'impact'
  ).length;

  const stats = [
    { index: '01', label: 'My Submitted Filings',    value: displayedFilings.length, subtext: 'In active pipeline',       variant: 'primary'   as const },
    { index: '02', label: 'University Investigations',value: universityAssignedCount, subtext: 'Research squads assigned', variant: 'secondary' as const },
    { index: '03', label: 'Field Pilot Trials',       value: industryOrImpactCount,  subtext: 'Industry co-development',  variant: 'tertiary'  as const },
    { index: '04', label: 'Resolved Civic Impacts',   value: resolvedCivicCount,     subtext: 'Deployed in community',    variant: 'amber'     as const },
  ];

  const civicBody = user?.organizationName || 'Civil Society Forum';

  return (
    <div className="space-y-8 animate-fade-in">

      {/* ── Page Header ── */}
      <div className="rounded-2xl p-6 relative overflow-hidden"
        style={{ background: '#2D4A2D', boxShadow: '0 4px 24px rgba(45,74,45,0.25)' }}
      >
        {/* Ambient blob */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(212,160,23,0.15)' }} />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            {/* Breadcrumb pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: 'rgba(74,103,65,0.6)', border: '1px solid rgba(74,103,65,0.8)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#E8F0E4' }}>
                Civil Society Portal • {civicBody}
              </span>
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: '#FAFAF8' }}>
              Citizen{' '}
              <span style={{ color: '#D4A017' }}>Dashboard</span>
            </h1>
            <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'rgba(232,240,228,0.75)' }}>
              Welcome back, <strong style={{ color: '#E8F0E4' }}>{user?.name || 'Citizen Delegate'}</strong>.
              Submit local problem statements, track statutory research progress, and inspect verified societal solutions.
            </p>
          </div>

          <button
            onClick={() => navigate('/citizen/submit-challenge')}
            className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer whitespace-nowrap self-start md:self-center"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            File New Civic Challenge
          </button>
        </div>
      </div>
          {noteToast && (
        <div className="p-4 rounded-2xl bg-[#10b981]/15 border border-[#10b981]/40 text-[#10b981] font-mono text-xs flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            {noteToast}
          </span>
          <button onClick={() => setNoteToast('')} className="text-[#1A2614] hover:opacity-75">✕</button>
        </div>
      )}

      {/* ── Stat Cards ── */}
      <StatCardRow stats={stats} columns={4} />

      {/* ── Tracked Problem Statements ── */}
      <div className="space-y-4">
        {/* Section heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4"
          style={{ borderBottom: '1px solid rgba(58,92,53,0.15)' }}
        >
          <div>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight" style={{ color: '#1A2614' }}>
              My Tracked Problem Statements
            </h2>
            <p className="text-xs mt-0.5" style={{ color: '#6B7B5E' }}>
              Live tracking through AI screening, university labs, and field testing.
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap"
            style={{ color: '#4A7C59', background: 'rgba(74,124,89,0.1)', border: '1px solid rgba(74,124,89,0.3)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#4A7C59] animate-pulse" />
            All Protocols Active
          </span>
        </div>

        {/* Challenge cards */}
        <div className="space-y-4">
          {displayedFilings.length === 0 ? (
            <div
              className="rounded-2xl p-10 text-center space-y-4"
              style={{ background: '#FAFAF8', border: '1px dashed rgba(58,92,53,0.25)' }}
            >
              <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center" style={{ background: 'rgba(74,103,65,0.1)', color: '#4A6741' }}>
                <span className="material-symbols-outlined text-2xl">post_add</span>
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h3 className="font-sans font-bold text-base text-[#1A2614]">No Problem Statements Filed Yet</h3>
                <p className="font-sans text-xs text-[#6B7B5E] leading-relaxed">
                  You haven't submitted any civic challenges yet. Submit a local problem to initiate AI domain matching and statutory university lab dispatch.
                </p>
              </div>
              <button
                onClick={() => navigate('/citizen/submit-challenge')}
                className="finanex-button-primary text-xs font-mono uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">add_circle</span>
                Submit Your First Challenge
              </button>
            </div>
          ) : (
            displayedFilings.map((c, idx) => (
              <div
                key={c.id}
                className="group rounded-2xl p-6 space-y-5 transition-all duration-300 hover:-translate-y-0.5 animate-slide-up"
                style={{
                  animationDelay: `${idx * 60}ms`,
                  background: '#FAFAF8',
                  border: '1px solid rgba(58,92,53,0.15)',
                  boxShadow: '0 2px 12px rgba(45,74,45,0.06)',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 28px rgba(45,74,45,0.12)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(74,103,65,0.35)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(45,74,45,0.06)'; (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(58,92,53,0.15)'; }}
              >
              {/* Card top row */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#43aeff]">
                      {c.trackingNumber}
                    </span>
                    <StatusStamp
                      label={c.priority}
                      variant={c.priority === 'CRITICAL' ? 'vermilion' : 'copper'}
                      size="sm"
                      dot
                    />
                    <StatusStamp label={c.category} variant="neutral" size="sm" />
                    {c.proofAttachment && (
                      <span className="font-mono text-[10px] text-[#43aeff] bg-[#43aeff]/10 px-2 py-0.5 rounded-full border border-[#43aeff]/30 flex items-center gap-1 font-bold">
                        <span className="material-symbols-outlined text-xs">
                          {c.proofAttachment.type === 'video' ? 'videocam' : 'image'}
                        </span>
                        Verified Proof Attached
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-xl font-bold tracking-tight" style={{ color: '#1A2614' }}>
                    {c.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed" style={{ color: '#2C3B28' }}>
                    {c.description}
                  </p>
                </div>

                {/* AI Screening card */}
                <div
                  className="rounded-xl p-3.5 min-w-[210px] space-y-1.5 self-start md:self-auto"
                  style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.15)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-semibold" style={{ color: '#6B7B5E' }}>
                      AI Triage Match
                    </span>
                    <span className="font-mono text-xs font-bold" style={{ color: '#4A6741' }}>
                      {c.aiMatchScore}%
                    </span>
                  </div>
                  <p className="font-mono text-[11px] font-semibold truncate" style={{ color: '#1A2614' }}>
                    {c.matchedDepartment}
                  </p>
                  <p className="font-mono text-[10px]" style={{ color: '#6B7B5E' }}>
                    Assigned: <span style={{ color: '#1A2614' }}>{c.assignedUniversity || 'Pending Routing'}</span>
                  </p>
                </div>
              </div>

              {/* Lifecycle Tracker */}
              <div className="pt-1" style={{ borderTop: '1px solid rgba(58,92,53,0.1)' }}>
                <LifecycleTracker currentStage={c.lifecycleStage} />
              </div>

              {/* Card action row */}
              <div className="flex justify-end gap-2 font-mono text-xs">
                {c.proofAttachment?.dataUrl && (
                  <button
                    onClick={() => setViewingProof(c.proofAttachment!)}
                    className="finanex-button-secondary text-xs font-mono py-1.5 px-3.5 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    View Proof Evidence
                  </button>
                )}
                <button
                  onClick={() => {
                    setNoteChallenge(c);
                    setCitizenNoteText('');
                  }}
                  className="finanex-button-secondary text-xs font-mono py-1.5 px-3.5 cursor-pointer"
                >
                  Add Evidence / Notes
                </button>
              </div>
            </div>
          ))
        )}
        </div>
      </div>

      {/* Proof Media Modal */}
      {viewingProof && (
        <Modal
          isOpen={true}
          onClose={() => setViewingProof(null)}
          title={`Proof Evidence: ${viewingProof.name}`}
          subtitle={`${viewingProof.type.toUpperCase()} Proof • Size: ${viewingProof.size || 'N/A'}`}
          footer={
            <button
              onClick={() => setViewingProof(null)}
              className="finanex-button-primary text-xs font-mono py-2 px-5 cursor-pointer"
            >
              Close Preview
            </button>
          }
        >
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden flex items-center justify-center"
              style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.15)' }}
            >
              {viewingProof.type === 'image' && viewingProof.dataUrl && (
                <img src={viewingProof.dataUrl} alt={viewingProof.name} className="w-full max-h-[450px] object-contain rounded-xl" />
              )}
              {viewingProof.type === 'video' && viewingProof.dataUrl && (
                <video src={viewingProof.dataUrl} controls autoPlay className="w-full max-h-[450px] rounded-xl" />
              )}
            </div>
            <div className="font-mono text-xs flex justify-between px-1" style={{ color: '#6B7B5E' }}>
              <span>File: {viewingProof.name}</span>
              <span>Uploaded: {viewingProof.uploadedAt}</span>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Evidence / Notes Modal */}
      {noteChallenge && (
        <Modal
          isOpen={true}
          onClose={() => setNoteChallenge(null)}
          title={`Add Evidence / Notes: ${noteChallenge.trackingNumber}`}
          subtitle={`Supplement field context for ${noteChallenge.title}`}
          footer={
            <div className="flex justify-end gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={() => setNoteChallenge(null)}
                className="finanex-button-secondary py-2 px-4 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSavingNote || !citizenNoteText.trim()}
                onClick={async () => {
                  if (!citizenNoteText.trim()) return;
                  setIsSavingNote(true);
                  await addChallengeNote(noteChallenge.id, citizenNoteText.trim());
                  setIsSavingNote(false);
                  const trackNum = noteChallenge.trackingNumber;
                  setNoteChallenge(null);
                  setCitizenNoteText('');
                  setNoteToast(`Supplemental evidence / notes recorded for ${trackNum}.`);
                  setTimeout(() => setNoteToast(''), 4000);
                }}
                className="finanex-button-primary py-2 px-5 font-bold uppercase cursor-pointer"
              >
                {isSavingNote ? 'SAVING NOTE...' : 'SAVE TO REGISTRY'}
              </button>
            </div>
          }
        >
          <div className="space-y-3">
            <label className="font-mono text-xs font-semibold text-[#4A6741] uppercase tracking-wider block">
              Supplemental Evidence / Ground Progress Update *
            </label>
            <textarea
              rows={4}
              required
              value={citizenNoteText}
              onChange={(e) => setCitizenNoteText(e.target.value)}
              placeholder="Describe ongoing observations, seasonal water conditions, or municipal site updates..."
              className="w-full bg-[#030712] border border-[#3A5C35]/15 rounded-2xl p-3.5 text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all"
            />
            <p className="font-mono text-[11px] text-[#6B7B5E]">
              Notes are cryptographically attached to your filing and visible to assigned academic PIs and reviewers.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};
