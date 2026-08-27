'use client';

// ==============================================================================
// Submit Challenge Page - Citizen Submission Wizard Wrapper
// ==============================================================================

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import ChallengeWizard from '@/components/submission/ChallengeWizard';
import { Shield, Sparkles, HelpCircle, Phone, ArrowLeft } from 'lucide-react';

export default function SubmitPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header Breadcrumbs & Title */}
      <div className="space-y-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-emerald-700 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('backToHome')}</span>
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-200">
                {lang === 'hi' ? 'नागरिक सहभागिता मॉड्यूल' : 'Citizen Engagement Module'}
              </span>
              <span className="text-xs text-slate-600 font-mono">
                SIH Problem 26043
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {lang === 'hi' ? 'नई सामुदायिक समस्या दर्ज करें' : 'Submit a Community Challenge'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              {lang === 'hi'
                ? 'अपने गांव, पंचायत या नगर की समस्या फोटो, जीपीएस लोकेशन और आवाज संदेश के साथ दर्ज करें। विश्वविद्यालय और उद्योग इसका समाधान बनाएंगे।'
                : 'Upload real-world community issues with photos, GPS geo-tagging, and vernacular voice notes. HEI research labs and CSR sponsors will collaborate to solve them.'}
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-xs text-emerald-900 flex items-center gap-3 shrink-0">
            <Shield className="w-5 h-5 text-emerald-700 shrink-0" />
            <div>
              <span className="font-bold block">
                {lang === 'hi' ? 'नागरिक सहायता' : 'Citizen Civic Helpline'}
              </span>
              <span className="font-mono text-emerald-800 font-semibold">
                Toll Free: 1800-345-6543
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Wizard */}
      <ChallengeWizard />

    </div>
  );
}
