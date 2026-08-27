'use client';

// ==============================================================================
// Explore Page - Public Feed & GIS Spatial Explorer
// ==============================================================================

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { SEED_CHALLENGES } from '@/lib/constants';
import { ChallengeItem } from '@/lib/types';
import ChallengeExplorer from '@/components/feed/ChallengeExplorer';
import { Globe, PlusCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function ExploreContent() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const districtParam = searchParams.get('district') || undefined;
  const domainParam = searchParams.get('domain') || undefined;

  const [challenges, setChallenges] = useState<ChallengeItem[]>(SEED_CHALLENGES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadChallenges() {
      try {
        const res = await fetch('/api/challenges');
        if (res.ok) {
          const json = await res.json();
          if (json.data) setChallenges(json.data);
        }
      } catch (e) {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    loadChallenges();
  }, []);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-200">
              {lang === 'hi' ? 'सार्वजनिक नागरिक फीड' : 'Public Discovery Feed'}
            </span>
            <span className="text-xs text-slate-600 font-mono">
              All 24 Districts
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {lang === 'hi' ? 'झारखंड की सामुदायिक चुनौतियाँ' : 'Explore Community Challenges'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === 'hi'
              ? 'झारखंड के नागरिकों और पंचायतों द्वारा दर्ज समस्याओं की सूची व नक्शा। समर्थन (+1) दें ताकि त्वरित समाधान हो सके।'
              : 'Browse real-world societal problems submitted across Jharkhand. Endorse (+1) challenges to boost priority matching for university and industry teams.'}
          </p>
        </div>

        <Link
          href="/submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t('submitChallengeBtn')}</span>
        </Link>
      </div>

      {/* Explorer Component */}
      <ChallengeExplorer
        initialChallenges={challenges}
        initialDistrict={districtParam}
        initialDomain={domainParam}
      />

    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-600">Loading Explore Feed...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
