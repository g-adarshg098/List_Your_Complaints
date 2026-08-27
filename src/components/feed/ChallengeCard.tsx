'use client';

// ==============================================================================
// ChallengeCard Component - Visual Card for Public Feed & Dashboards
// ==============================================================================

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeItem } from '@/lib/types';
import { THEMATIC_DOMAINS, LIFECYCLE_STAGES, SEVERITY_LEVELS } from '@/lib/constants';
import { 
  MapPin, 
  Users, 
  ThumbsUp, 
  MessageSquare, 
  Volume2, 
  Camera, 
  ArrowRight, 
  Building2, 
  AlertTriangle,
  Clock,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface ChallengeCardProps {
  challenge: ChallengeItem;
  onEndorsementUpdated?: (challengeId: string, newCount: number) => void;
}

export default function ChallengeCard({ challenge, onEndorsementUpdated }: ChallengeCardProps) {
  const { lang, t } = useLanguage();
  const [endorseCount, setEndorseCount] = useState(challenge.endorsementsCount || 1);
  const [hasEndorsed, setHasEndorsed] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const domain = THEMATIC_DOMAINS.find((d) => d.id === challenge.domainId);
  const stage = LIFECYCLE_STAGES[challenge.status] || LIFECYCLE_STAGES.submitted;
  const severityInfo = SEVERITY_LEVELS.find((s) => s.id === challenge.severity);

  const hasAudio = challenge.attachments.some((a) => a.type === 'audio');
  const primaryImage = challenge.attachments.find((a) => a.type === 'image' && a.isPrimary) ||
    challenge.attachments.find((a) => a.type === 'image');

  const handleToggleEndorse = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isUpdating) return;
    setIsUpdating(true);

    // Optimistic UI update
    const nextEndorsed = !hasEndorsed;
    const nextCount = nextEndorsed ? endorseCount + 1 : Math.max(1, endorseCount - 1);
    setHasEndorsed(nextEndorsed);
    setEndorseCount(nextCount);

    try {
      const res = await fetch(`/api/challenges/${challenge.id}/upvote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userIdentifier: 'browser_user' })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setEndorseCount(data.data.endorsementsCount);
        setHasEndorsed(data.data.isEndorsed);
        if (onEndorsementUpdated) {
          onEndorsementUpdated(challenge.id, data.data.endorsementsCount);
        }
      }
    } catch (err) {
      // Revert optimistic on error
      setHasEndorsed(!nextEndorsed);
      setEndorseCount(endorseCount);
    } finally {
      setIsUpdating(false);
    }
  };

  const timeAgo = (dateStr: string) => {
    try {
      const diffDays = Math.floor(
        (Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diffDays === 0) return lang === 'hi' ? 'आज' : 'Today';
      if (diffDays === 1) return lang === 'hi' ? '1 दिन पहले' : '1 day ago';
      return lang === 'hi' ? `${diffDays} दिन पहले` : `${diffDays} days ago`;
    } catch (e) {
      return '';
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 hover:border-emerald-500/50 transition-all duration-200 shadow-xs hover:shadow-lg hover:shadow-emerald-900/5 flex flex-col justify-between overflow-hidden group">
      
      {/* Top Banner & Tags */}
      <div>
        {/* Media Preview if image exists */}
        {primaryImage && (
          <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
            <img
              src={primaryImage.url}
              alt={challenge.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Badges on image */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span
                className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white shadow-xs"
                style={{ backgroundColor: domain?.colorCode || '#047857' }}
              >
                {lang === 'hi' ? domain?.nameHi : domain?.nameEn}
              </span>
            </div>

            {hasAudio && (
              <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                <Volume2 className="w-3 h-3 text-emerald-400" />
                <span>Voice Note</span>
              </span>
            )}

            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-medium">
              <span className="flex items-center gap-1 text-emerald-200">
                <MapPin className="w-3.5 h-3.5" />
                {challenge.district} {challenge.block ? `• ${challenge.block}` : ''}
              </span>
              <span className="font-mono opacity-90">{challenge.trackingId}</span>
            </div>
          </div>
        )}

        <div className="p-5 space-y-3">
          
          {/* Header if no image */}
          {!primaryImage && (
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                style={{ backgroundColor: domain?.colorCode || '#047857' }}
              >
                {lang === 'hi' ? domain?.nameHi : domain?.nameEn}
              </span>

              <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                {challenge.trackingId}
              </span>
            </div>
          )}

          {/* Title */}
          <Link href={`/challenge/${challenge.id}`} className="block group-hover:text-emerald-700 transition-colors">
            <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2">
              {challenge.title}
            </h3>
          </Link>

          {/* Description Snippet */}
          <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
            {challenge.description}
          </p>

          {/* Location & Impact Meta */}
          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs text-slate-600 pt-1">
            {!primaryImage && (
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                {challenge.district} {challenge.block ? `(${challenge.block})` : ''}
              </span>
            )}

            <span className="flex items-center gap-1 text-slate-600">
              <Users className="w-3.5 h-3.5 text-slate-600" />
              <span>~{challenge.estimatedAffectedPopulation?.toLocaleString()} {lang === 'hi' ? 'नागरिक प्रभावित' : 'impacted'}</span>
            </span>

            <span className="flex items-center gap-1 text-slate-600">
              <Clock className="w-3.5 h-3.5 text-slate-600" />
              <span>{timeAgo(challenge.createdAt)}</span>
            </span>
          </div>

          {/* University / Industry Assignment Tag if active */}
          {challenge.assignedHeiName && (
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-2 text-xs flex items-center gap-2 text-purple-950">
              <Building2 className="w-4 h-4 text-purple-700 shrink-0" />
              <span className="truncate font-bold">
                HEI: {challenge.assignedHeiName}
              </span>
            </div>
          )}

          {/* Resolution Badge if Resolved */}
          {challenge.status === 'resolved_and_impact_verified' && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-2 text-xs flex items-center gap-2 text-green-900 font-bold">
              <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
              <span>{lang === 'hi' ? 'समाधान सत्यापित एवं लागू' : 'Solution Deployed & Verified'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer & Action Bar */}
      <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        
        {/* "+1 I am also facing this issue" Endorsement Button */}
        <button
          type="button"
          onClick={handleToggleEndorse}
          disabled={isUpdating}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            hasEndorsed
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
          }`}
          title={lang === 'hi' ? 'मैं भी इस समस्या से पीड़ित हूँ' : 'I am also facing this issue (+1)'}
        >
          <ThumbsUp className={`w-3.5 h-3.5 ${hasEndorsed ? 'fill-white' : ''}`} />
          <span>+1 {hasEndorsed ? (lang === 'hi' ? 'समर्थन दिया' : 'Endorsed') : (lang === 'hi' ? 'समर्थन' : 'Endorse')}</span>
          <span className="bg-black/10 px-1.5 py-0.2 rounded-md text-[11px] font-mono ml-0.5">
            {endorseCount}
          </span>
        </button>

        {/* View Details Link */}
        <Link
          href={`/challenge/${challenge.id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-emerald-700 group-hover:translate-x-0.5 transition-all"
        >
          <span>{lang === 'hi' ? 'विवरण देखें' : 'View Details'}</span>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
        </Link>

      </div>

    </div>
  );
}
