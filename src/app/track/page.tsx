'use client';

// ==============================================================================
// Track Page - Real-time Status Tracker by Tracking ID or Phone Number
// ==============================================================================

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { 
  Search, 
  Activity, 
  Smartphone, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle,
  Clock,
  Layers
} from 'lucide-react';

export default function TrackPage() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  const [searchId, setSearchId] = useState('');
  const [phoneSearch, setPhoneSearch] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTrackById = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) {
      setErrorMsg('Please enter a tracking ID (e.g. JH-2026-WTR-8821)');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`/api/challenges/${encodeURIComponent(searchId.trim())}`);
      const json = await res.json();

      if (json.success && json.data) {
        router.push(`/challenge/${json.data.id}`);
      } else {
        setErrorMsg(`No challenge found with Tracking ID "${searchId.trim()}". Please verify the code.`);
      }
    } catch (err) {
      setErrorMsg('Failed to look up tracking ID. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrackByPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneSearch || phoneSearch.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    router.push(`/my-submissions?phone=${encodeURIComponent(phoneSearch.trim())}`);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-xs">
          <Activity className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {lang === 'hi' ? 'समस्या की स्थिति ट्रैक करें' : 'Track Challenge Status'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {lang === 'hi'
            ? 'अपनी ट्रैकिंग आईडी (उदा. JH-2026-WTR-8821) या पंजीकृत मोबाइल नंबर दर्ज करें और 7-चरणीय लाइव समाधान प्रगति देखें।'
            : 'Enter your tracking receipt code or registered phone number to view live lifecycle milestones from university labs to field deployment.'}
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 max-w-lg mx-auto">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Track Box Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Method 1: Tracking ID */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                1
              </span>
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'ट्रैकिंग आईडी से खोजें' : 'Search by Tracking ID'}
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              {lang === 'hi'
                ? 'समस्या दर्ज करने पर मिली आधिकारिक आईडी'
                : 'Found on your submission receipt and SMS confirmation.'}
            </p>

            <form onSubmit={handleTrackById} className="space-y-3 pt-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="e.g. JH-2026-WTR-8821"
                  className="w-full pl-9 pr-3 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono uppercase font-bold"
                />
                <Search className="w-4 h-4 text-slate-600 absolute left-3 top-3.5" />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md transition-colors disabled:opacity-50"
              >
                <span>{isLoading ? 'Searching...' : (lang === 'hi' ? 'स्थिति देखें' : 'Track Progress')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="text-[11px] text-slate-600 pt-3 border-t border-slate-100 flex flex-wrap gap-1 items-center">
            <span>Demo sample IDs:</span>
            <button
              type="button"
              onClick={() => setSearchId('JH-2026-WTR-8821')}
              className="text-emerald-700 font-mono font-bold hover:underline"
            >
              JH-2026-WTR-8821
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setSearchId('JH-2026-AGR-4912')}
              className="text-emerald-700 font-mono font-bold hover:underline"
            >
              JH-2026-AGR-4912
            </button>
          </div>
        </div>

        {/* Method 2: Mobile Number */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                2
              </span>
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'मोबाइल नंबर से खोजें' : 'Look Up by Mobile Number'}
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              {lang === 'hi'
                ? 'अपने पंजीकृत मोबाइल नंबर से सभी दर्ज समस्याओं की सूची देखें।'
                : 'Retrieve all challenges submitted by you or your Gram Panchayat.'}
            </p>

            <form onSubmit={handleTrackByPhone} className="space-y-3 pt-2">
              <div className="relative">
                <input
                  type="tel"
                  maxLength={10}
                  value={phoneSearch}
                  onChange={(e) => setPhoneSearch(e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit mobile number"
                  className="w-full pl-9 pr-3 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 font-mono font-bold"
                />
                <Smartphone className="w-4 h-4 text-slate-600 absolute left-3 top-3.5" />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold text-white bg-purple-700 hover:bg-purple-800 rounded-xl shadow-md transition-colors"
              >
                <span>{lang === 'hi' ? 'मेरी सभी समस्याएं देखें' : 'View My Submissions'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="text-[11px] text-slate-600 pt-3 border-t border-slate-100 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>OTP verified submissions only</span>
          </div>
        </div>

      </div>

      {/* 7-Stage Quick Overview Legend */}
      <div className="bg-slate-100 rounded-3xl p-6 border border-slate-200 space-y-4">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          {lang === 'hi' ? 'समाधान जीवन चक्र के 7 चरण (Stages)' : 'The 7 Stages Monitored in Status Tracking'}
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs">
          {[
            { num: 1, name: 'Submitted' },
            { num: 2, name: 'AI Deduped' },
            { num: 3, name: 'HEI Routed' },
            { num: 4, name: 'Team Active' },
            { num: 5, name: 'CSR Linked' },
            { num: 6, name: 'Pilot Testing' },
            { num: 7, name: 'Verified' }
          ].map((st) => (
            <div key={st.num} className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] inline-flex items-center justify-center mb-1">
                {st.num}
              </span>
              <span className="block text-[11px] font-bold text-slate-800 truncate">
                {st.name}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
