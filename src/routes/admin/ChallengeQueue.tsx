import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { LedgerTable, Column } from '../../components/common/LedgerTable';
import { StatusStamp } from '../../components/common/StatusStamp';
import { Modal } from '../../components/common/Modal';
import { Challenge, ProblemProofAttachment } from '../../types';

export const ChallengeQueue: React.FC = () => {
  const { user } = useAuth();
  const { challenges, routeChallenge } = useData();

  const [selectedUniversity, setSelectedUniversity] = useState<Record<string, string>>({});
  const [notification, setNotification] = useState('');
  const [viewingProof, setViewingProof] = useState<ProblemProofAttachment | null>(null);

  const universities = [
    'IIT Delhi Civic Innovation Center',
    'MIT Civic Tech & Energy Lab',
    'Stanford Bio-Design & Energy Institute',
    'Purdue Water Science Lab',
    'UC Berkeley Transportation Lab',
    'Georgia Tech Smart Infrastructure Lab',
    'Univ of Florida Bio-Resource Institute',
  ];

  const pendingChallenges = challenges.filter((c) => c.status === 'AWAITING_TEAM');

  const handleUniversityChange = (challengeId: string, univ: string) => {
    setSelectedUniversity((prev) => ({ ...prev, [challengeId]: univ }));
  };

  const handleRouteChallenge = (challenge: Challenge) => {
    const targetUniv = selectedUniversity[challenge.id] || universities[0];
    routeChallenge(challenge.id, targetUniv);
    setNotification(`Dispatched ${challenge.trackingNumber} to "${targetUniv}". Challenge assigned to university.`);
    setTimeout(() => setNotification(''), 5000);
  };

  const columns: Column<Challenge>[] = [
    {
      header: 'Protocol / Citizen Submission',
      accessor: (item) => (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#43aeff]">{item.trackingNumber}</span>
            <span className="font-mono text-[10px] text-[#6B7B5E]">• {item.routingDate}</span>
          </div>
          <p className="font-bold text-[#1A2614] text-sm">{item.title}</p>
          <p className="text-xs text-[#2C3B28] leading-relaxed line-clamp-2">{item.description}</p>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <p className="text-[11px] font-mono text-[#6B7B5E]">Origin: <strong className="text-[#1A2614]">{item.citizenOrigin}</strong></p>
            {item.proofAttachment && (
              <button
                onClick={() => setViewingProof(item.proofAttachment!)}
                className="font-mono text-[10px] text-[#cf55fe] bg-[#cf55fe]/10 hover:bg-[#cf55fe]/20 px-2 py-0.5 rounded-full border border-[#cf55fe]/30 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xs">
                  {item.proofAttachment.type === 'video' ? 'videocam' : 'image'}
                </span>
                <span>{item.proofAttachment.type.toUpperCase()} Proof ({item.proofAttachment.size || 'Attached'})</span>
              </button>
            )}
          </div>
        </div>
      ),
      width: '38%',
    },
    {
      header: 'AI Classification & Priority',
      accessor: (item) => (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusStamp label={item.category} variant="neutral" size="sm" />
            <StatusStamp
              label={item.priority}
              variant={item.priority === 'CRITICAL' ? 'vermilion' : item.priority === 'HIGH' ? 'copper' : 'neutral'}
              size="sm"
              dot
            />
          </div>
          <p className="font-mono text-xs text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded-full border border-[#10b981]/30 font-bold inline-block">
            {item.aiMatchScore}% Domain Alignment
          </p>
        </div>
      ),
      width: '18%',
    },
    {
      header: 'Duplicate Screening',
      accessor: (item) => {
        const isDuplicate = (item.duplicateMatchPercentage || 0) > 80;
        return (
          <div className="space-y-1.5">
            <StatusStamp
              label={isDuplicate ? `${item.duplicateMatchPercentage}% DUPLICATE` : `UNIQUE (${item.duplicateMatchPercentage || 12}%)`}
              variant={isDuplicate ? 'vermilion' : 'green'}
              size="sm"
            />
            {item.duplicateChallengeId && (
              <p className="font-mono text-[10px] text-[#6B7B5E]">
                Matches: <strong className="text-[#ff8262]">{item.duplicateChallengeId}</strong>
              </p>
            )}
          </div>
        );
      },
      width: '18%',
    },
    {
      header: 'University Dispatch Allocation',
      accessor: (item) => {
        const currentSelected = selectedUniversity[item.id] || item.assignedUniversity || universities[0];
        return (
          <div className="space-y-2.5">
            <select
              value={currentSelected}
              onChange={(e) => handleUniversityChange(item.id, e.target.value)}
              className="w-full bg-[#030712] border border-white/15 rounded-2xl px-3 py-2 font-mono text-xs text-white focus:outline-none focus:border-[#cf55fe] transition-all cursor-pointer"
            >
              {universities.map((univ) => (
                <option key={univ} value={univ}>{univ}</option>
              ))}
            </select>
            <button
              onClick={() => handleRouteChallenge(item)}
              className="finanex-button-primary text-[11px] font-mono uppercase tracking-wider font-bold py-1.5 px-3 w-full cursor-pointer"
            >
              Route to Lab →
            </button>
          </div>
        );
      },
      width: '26%',
    },
  ];

  const directorateDisplay = user?.organizationName || 'National Science & Innovation Directorate';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="border-b border-[rgba(58,92,53,0.15)] pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[rgba(58,92,53,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
              <span className="font-mono text-xs text-[#2C3B28] uppercase tracking-wider font-semibold">
                Statutory Moderation & Triage • {directorateDisplay}
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl text-[#1A2614] font-extrabold tracking-tight">
              Challenge Moderation <span className="finanex-gradient-text">Queue</span>
            </h2>
            <p className="font-sans text-[#2C3B28] text-sm max-w-2xl leading-relaxed">
              Evaluate inbound citizen filings, review AI semantic duplicate detections, and dispatch verified problem statements to accredited university centers.
            </p>
          </div>
          <div className="font-mono text-xs text-[#ff8262] bg-[#ff8262]/10 px-4 py-2 rounded-2xl border border-[#ff8262]/30 font-bold shadow-sm">
            {pendingChallenges.length} PENDING ALLOCATION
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

      {/* Triage Ledger Table */}
      <LedgerTable
        data={pendingChallenges}
        columns={columns}
        keyExtractor={(item) => item.id}
        showIndex={true}
        emptyMessage="All inbound citizen challenges have been evaluated and routed to university labs."
      />

      {/* Proof Media Preview Modal */}
      {viewingProof && (
        <Modal
          isOpen={true}
          onClose={() => setViewingProof(null)}
          title={`Problem Proof Evidence: ${viewingProof.name}`}
          subtitle={`${viewingProof.type.toUpperCase()} Proof Attachment • Size: ${viewingProof.size || 'N/A'}`}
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
            <div className="rounded-2xl overflow-hidden border border-[rgba(58,92,53,0.15)] bg-black/60 flex items-center justify-center p-2">
              {viewingProof.type === 'image' && viewingProof.dataUrl && (
                <img
                  src={viewingProof.dataUrl}
                  alt={viewingProof.name}
                  className="w-full max-h-[450px] object-contain rounded-xl"
                />
              )}
              {viewingProof.type === 'video' && viewingProof.dataUrl && (
                <video
                  src={viewingProof.dataUrl}
                  controls
                  autoPlay
                  className="w-full max-h-[450px] rounded-xl"
                >
                  Your browser does not support the video element.
                </video>
              )}
            </div>
            <div className="font-mono text-xs text-[#6B7B5E] flex justify-between px-1">
              <span>File: {viewingProof.name}</span>
              <span>Uploaded At: {viewingProof.uploadedAt}</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
