'use client';

// ==============================================================================
// LifecycleTracker Component - Visual 7-Stage Progression Timeline
// ==============================================================================

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeItem, ChallengeStatus } from '@/lib/types';
import { LIFECYCLE_STAGES } from '@/lib/constants';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Building2, 
  Users, 
  Sparkles, 
  DollarSign, 
  Wrench, 
  ShieldCheck,
  Cpu,
  Layers
} from 'lucide-react';

interface LifecycleTrackerProps {
  challenge: ChallengeItem;
}

export default function LifecycleTracker({ challenge }: LifecycleTrackerProps) {
  const { lang } = useLanguage();

  const allStages: ChallengeStatus[] = [
    'submitted',
    'ai_categorized_deduped',
    'routed_to_university',
    'team_assigned',
    'industry_partner_linked',
    'prototyping_in_progress',
    'resolved_and_impact_verified'
  ];

  const currentStageIndex = allStages.indexOf(challenge.status);

  const getTimelineEventForStage = (st: ChallengeStatus) => {
    return challenge.timeline?.find((tl) => tl.stage === st);
  };

  const formatDate = (isoString?: string) => {
    if (!isoString) return '';
    try {
      return new Date(isoString).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return isoString;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
      
      {/* Tracker Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
            {lang === 'hi' ? 'समस्या समाधान जीवन चक्र' : 'End-to-End Problem Solving Workflow'}
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {lang === 'hi' ? '7-चरणीय पारदर्शी प्रगति ट्रैकर' : '7-Stage Transparent Lifecycle Tracker'}
          </h3>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 text-xs font-bold text-emerald-900 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-emerald-700" />
          <span>
            {lang === 'hi' ? `वर्तमान चरण: ${currentStageIndex + 1} / 7` : `Current Stage: ${currentStageIndex + 1} of 7`}
          </span>
        </div>
      </div>

      {/* Progress Steps Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
        {allStages.map((stageKey, idx) => {
          const stageInfo = LIFECYCLE_STAGES[stageKey];
          const isPast = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const isFuture = idx > currentStageIndex;
          const auditEvent = getTimelineEventForStage(stageKey);

          return (
            <div key={stageKey} className="relative group">
              
              {/* Timeline Node Bullet */}
              <div
                className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                  isPast
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : isCurrent
                    ? 'bg-emerald-700 text-white ring-4 ring-emerald-100 shadow-md animate-pulse-ring'
                    : 'bg-slate-100 text-slate-600 border-2 border-slate-300'
                }`}
              >
                {isPast ? (
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : isCurrent ? (
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                ) : (
                  <span className="text-xs font-bold">{idx + 1}</span>
                )}
              </div>

              {/* Stage Content Card */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isCurrent
                    ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-400/50 shadow-xs'
                    : isPast
                    ? 'bg-slate-50/90 border-slate-200'
                    : 'bg-white border-slate-100 opacity-60'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                      Stage {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      {lang === 'hi' ? stageInfo.labelHi : stageInfo.labelEn}
                    </h4>
                  </div>

                  {auditEvent?.timestamp && (
                    <span className="text-[11px] font-mono text-slate-600">
                      {formatDate(auditEvent.timestamp)}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {lang === 'hi' ? stageInfo.descriptionHi : stageInfo.descriptionEn}
                </p>

                {/* Specific Audit Event Log if present */}
                {auditEvent && (
                  <div className="mt-3 pt-3 border-t border-slate-200/70 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-semibold text-slate-900">
                        {auditEvent.actorName} ({auditEvent.actorRole})
                      </span>
                      <span className="text-[11px] text-emerald-800 font-medium">
                        ✓ Logged to Timeline
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 italic">
                      "{auditEvent.description}"
                    </p>

                    {/* Rich Metadata Badges (University, CSR grant, Prototype link) */}
                    {auditEvent.metadata && (
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {auditEvent.metadata.heiName && (
                          <span className="inline-flex items-center gap-1 text-[11px] bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-md font-bold">
                            <Building2 className="w-3 h-3" />
                            {auditEvent.metadata.heiName}
                          </span>
                        )}
                        {auditEvent.metadata.studentCount && (
                          <span className="inline-flex items-center gap-1 text-[11px] bg-blue-100 text-blue-900 px-2.5 py-0.5 rounded-md font-bold">
                            <Users className="w-3 h-3" />
                            {auditEvent.metadata.studentCount} Student Innovators
                          </span>
                        )}
                        {auditEvent.metadata.csrFundingLakhs && (
                          <span className="inline-flex items-center gap-1 text-[11px] bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-md font-bold">
                            <DollarSign className="w-3 h-3" />
                            ₹{auditEvent.metadata.csrFundingLakhs} Lakhs CSR Grant
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Responsible SIH Module Tag */}
                <div className="mt-2.5 text-[10px] text-slate-600 font-mono flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-slate-600" />
                  <span>Managed by: {stageInfo.ownerModule}</span>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
