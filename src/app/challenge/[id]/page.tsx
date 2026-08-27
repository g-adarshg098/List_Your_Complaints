'use client';

// ==============================================================================
// Challenge Detail Page - Full In-Depth View & 7-Stage Interactive Progression
// ==============================================================================

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeItem } from '@/lib/types';
import { THEMATIC_DOMAINS, LIFECYCLE_STAGES, SEVERITY_LEVELS } from '@/lib/constants';
import LifecycleTracker from '@/components/tracking/LifecycleTracker';
import DiscussionThread from '@/components/tracking/DiscussionThread';
import ResolutionFeedback from '@/components/tracking/ResolutionFeedback';
import LeafletMapPicker from '@/components/maps/LeafletMapPicker';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  ThumbsUp, 
  Share2, 
  Calendar, 
  Building2, 
  FileText, 
  Volume2, 
  Play, 
  Pause, 
  CheckCircle2, 
  ExternalLink,
  ShieldAlert,
  Printer,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export default function ChallengeDetailPage() {
  const { lang, t } = useLanguage();
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [challenge, setChallenge] = useState<ChallengeItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Endorsement State
  const [endorseCount, setEndorseCount] = useState(1);
  const [hasEndorsed, setHasEndorsed] = useState(false);
  const [isEndorsing, setIsEndorsing] = useState(false);

  // Audio Playback
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    async function loadChallenge() {
      if (!id) return;
      try {
        const res = await fetch(`/api/challenges/${id}`);
        const json = await res.json();
        if (json.success && json.data) {
          setChallenge(json.data);
          setEndorseCount(json.data.endorsementsCount || 1);
        } else {
          setError('Challenge not found with the requested ID.');
        }
      } catch (e) {
        setError('Network error while retrieving challenge.');
      } finally {
        setLoading(false);
      }
    }
    loadChallenge();
  }, [id]);

  const handleToggleEndorse = async () => {
    if (!challenge || isEndorsing) return;
    setIsEndorsing(true);

    const nextEndorsed = !hasEndorsed;
    const nextCount = nextEndorsed ? endorseCount + 1 : Math.max(1, endorseCount - 1);
    setHasEndorsed(nextEndorsed);
    setEndorseCount(nextCount);

    try {
      const res = await fetch(`/api/challenges/${challenge.id}/upvote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userIdentifier: 'browser_detail_user' })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setEndorseCount(data.data.endorsementsCount);
        setHasEndorsed(data.data.isEndorsed);
      }
    } catch (err) {
      setHasEndorsed(!nextEndorsed);
      setEndorseCount(endorseCount);
    } finally {
      setIsEndorsing(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: challenge?.title,
        text: `Community Challenge in ${challenge?.district}: ${challenge?.title}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Challenge link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-10 h-10 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-600 font-bold">Loading Challenge Details...</p>
      </div>
    );
  }

  if (error || !challenge) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Challenge Not Found</h2>
        <p className="text-xs text-slate-600">{error || 'Please check the Tracking ID and try again.'}</p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-700 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Challenges Feed</span>
        </Link>
      </div>
    );
  }

  const domain = THEMATIC_DOMAINS.find((d) => d.id === challenge.domainId);
  const stage = LIFECYCLE_STAGES[challenge.status] || LIFECYCLE_STAGES.submitted;
  const severity = SEVERITY_LEVELS.find((s) => s.id === challenge.severity);
  const voiceNote = challenge.attachments.find((a) => a.type === 'audio');
  const photos = challenge.attachments.filter((a) => a.type === 'image');
  const documents = challenge.attachments.filter((a) => a.type === 'document');

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-emerald-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'hi' ? 'सभी चुनौतियाँ' : 'Back to Feed'}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors shadow-2xs"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'साझा करें' : 'Share'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'प्रिंट' : 'Print'}</span>
          </button>
        </div>
      </div>

      {/* Main Challenge Hero Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded-xl text-xs font-black text-white shadow-xs"
              style={{ backgroundColor: domain?.colorCode || '#047857' }}
            >
              {lang === 'hi' ? domain?.nameHi : domain?.nameEn}
            </span>

            <span className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 font-mono">
              ID: {challenge.trackingId}
            </span>

            <span
              className={`px-3 py-1 rounded-xl text-xs font-bold ${stage.badgeBg} ${stage.badgeText} border border-current/20`}
            >
              Stage {stage.order}: {lang === 'hi' ? stage.labelHi : stage.labelEn}
            </span>
          </div>

          {/* Endorsement Action */}
          <button
            type="button"
            onClick={handleToggleEndorse}
            disabled={isEndorsing}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all shadow-sm ${
              hasEndorsed
                ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300'
            }`}
          >
            <ThumbsUp className={`w-4 h-4 ${hasEndorsed ? 'fill-white' : ''}`} />
            <span>{hasEndorsed ? t('endorsedAction') : t('endorseAction')}</span>
            <span className="bg-black/10 px-2 py-0.5 rounded-md font-mono">
              {endorseCount}
            </span>
          </button>
        </div>

        {/* Title & Metadata */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
            {challenge.title}
          </h1>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-600 pt-1">
            <span className="flex items-center gap-1.5 font-semibold text-slate-800">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {challenge.district}, {challenge.block ? `Block: ${challenge.block}` : ''}{' '}
                {challenge.panchayat ? `• Panchayat: ${challenge.panchayat}` : ''}
              </span>
            </span>

            <span className="flex items-center gap-1.5 text-slate-600">
              <Users className="w-4 h-4 text-slate-600 shrink-0" />
              <span>~{challenge.estimatedAffectedPopulation?.toLocaleString()} impacted</span>
            </span>

            <span className="flex items-center gap-1.5 text-slate-600">
              <Calendar className="w-4 h-4 text-slate-600 shrink-0" />
              <span>Submitted on {new Date(challenge.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </span>
          </div>
        </div>

        {/* Description Body */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-sm text-slate-800 leading-relaxed space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {lang === 'hi' ? 'समस्या का विस्तृत विवरण' : 'Detailed Challenge Description'}
          </h3>
          <p className="whitespace-pre-line">{challenge.description}</p>
          {challenge.landmarkAddress && (
            <p className="text-xs text-slate-600 pt-2 border-t border-slate-200">
              <strong>Landmark:</strong> {challenge.landmarkAddress}
            </p>
          )}
        </div>

        {/* Vernacular Voice Note Audio Player if present */}
        {voiceNote && (
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Volume2 className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-extrabold text-slate-900 block">
                  {lang === 'hi' ? 'नागरिक द्वारा रिकॉर्ड किया गया आवाज संदेश' : 'Submitter Vernacular Audio Note'}
                </span>
                <span className="text-[11px] text-slate-600">
                  {voiceNote.durationSeconds ? `${voiceNote.durationSeconds} seconds audio recording` : 'Audio evidence attached'}
                </span>
              </div>
            </div>

            <audio src={voiceNote.url} controls className="w-full sm:w-64 h-8" />
          </div>
        )}

        {/* Photos Gallery */}
        {photos.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {lang === 'hi' ? 'जमीनी फोटो साक्ष्य' : 'Field Photographic Evidence'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xs aspect-video bg-slate-100 group"
                >
                  <img
                    src={photo.url}
                    alt={photo.fileName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 left-2 text-[10px] bg-black/70 text-white px-2 py-0.5 rounded backdrop-blur-xs">
                    {photo.fileName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Grid: Left Column (7-Stage Tracker & Discussion) / Right Column (GIS Map & Submitter Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 7-Stage Progression Timeline */}
          <LifecycleTracker challenge={challenge} />

          {/* If Resolved, Show Citizen Feedback Form */}
          {challenge.status === 'resolved_and_impact_verified' && (
            <ResolutionFeedback challenge={challenge} />
          )}

          {/* Citizen-University Clarification Discussion Thread */}
          <DiscussionThread challengeId={challenge.id} />

        </div>

        {/* Right Column (1 Col Sidebar) */}
        <div className="space-y-6">
          
          {/* Assigned Higher Education Institution Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-700" />
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'आवंटित विश्वविद्यालय व उद्योग' : 'Institutional Collaboration'}
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-purple-800 block">
                  Higher Education Institution (HEI)
                </span>
                <span className="font-bold text-purple-950 block text-sm">
                  {challenge.assignedHeiName || 'Routing by AI Engine...'}
                </span>
                {challenge.assignedFacultyLead && (
                  <span className="text-purple-800 block">
                    Faculty Lead: {challenge.assignedFacultyLead}
                  </span>
                )}
                {challenge.assignedStudentTeamName && (
                  <span className="text-purple-800 block">
                    Team: {challenge.assignedStudentTeamName}
                  </span>
                )}
              </div>

              {challenge.assignedIndustryName && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-800 block">
                    Industry / CSR Partner
                  </span>
                  <span className="font-bold text-amber-950 block text-sm">
                    {challenge.assignedIndustryName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Submitter Info Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              {lang === 'hi' ? 'प्रस्तावक विवरण' : 'Submitter Profile'}
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Submitted By:</span>
                <span className="font-bold text-slate-900">
                  {challenge.isAnonymous ? 'Verified Resident (Anonymous)' : challenge.submitterName}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Capacity:</span>
                <span className="font-semibold text-slate-800 capitalize">
                  {challenge.submitterRole.replace(/_/g, ' ')}
                </span>
              </div>
              {challenge.organizationName && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-600">Panchayat / Org:</span>
                  <span className="font-bold text-slate-900">{challenge.organizationName}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Phone Verification:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified via OTP
                </span>
              </div>
            </div>
          </div>

          {/* Leaflet Geo-Coordinates Mini-Map */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>GIS Coordinates</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                {challenge.latitude.toFixed(4)}°, {challenge.longitude.toFixed(4)}°
              </span>
            </div>

            <div className="h-48 rounded-2xl overflow-hidden border border-slate-200">
              <LeafletMapPicker
                latitude={challenge.latitude}
                longitude={challenge.longitude}
                onLocationChange={() => {}}
              />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
