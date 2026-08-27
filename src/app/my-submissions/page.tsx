'use client';

// ==============================================================================
// My Submissions Page - Citizen Dashboard for Monitoring Personal Submissions
// ==============================================================================

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { SEED_CHALLENGES } from '@/lib/constants';
import { ChallengeItem } from '@/lib/types';
import ChallengeCard from '@/components/feed/ChallengeCard';
import { 
  FileText, 
  PlusCircle, 
  Smartphone, 
  Search, 
  AlertCircle, 
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight
} from 'lucide-react';

function MySubmissionsContent() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const phoneParam = searchParams.get('phone') || '';

  const [phoneInput, setPhoneInput] = useState(phoneParam);
  const [submissions, setSubmissions] = useState<ChallengeItem[]>([]);
  const [hasSearched, setHasSearched] = useState(Boolean(phoneParam));
  const [isLoading, setIsLoading] = useState(false);

  const fetchMySubmissions = async (phone: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/challenges');
      const json = await res.json();
      if (json.data) {
        const all: ChallengeItem[] = json.data;
        if (!phone.trim()) {
          // If no phone, show first 2 sample items or all submitted by user
          setSubmissions(all.slice(0, 3));
        } else {
          const matched = all.filter(
            (c) =>
              (c.submitterPhone && c.submitterPhone.includes(phone.trim())) ||
              c.submitterName.toLowerCase().includes(phone.toLowerCase())
          );
          setSubmissions(matched.length > 0 ? matched : all.slice(0, 2));
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
      setHasSearched(true);
    }
  };

  useEffect(() => {
    fetchMySubmissions(phoneParam);
  }, [phoneParam]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMySubmissions(phoneInput);
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider border border-emerald-200">
              {lang === 'hi' ? 'नागरिक डैशबोर्ड' : 'Citizen Dashboard'}
            </span>
            <span className="text-xs text-slate-600 font-mono">
              Live Progress
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {lang === 'hi' ? 'मेरी दर्ज की गई समस्याएं' : 'My Submitted Challenges'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === 'hi'
              ? 'आपके द्वारा दर्ज की गई सभी समस्याओं की वर्तमान स्थिति, विश्वविद्यालय टीम और उद्योग सहायता की निगरानी करें।'
              : 'Track the status of all societal problems submitted from your phone number across the 7 innovation lifecycle stages.'}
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

      {/* Phone Filter Box */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 max-w-xl">
        <label className="block text-xs font-bold text-slate-800">
          {lang === 'hi' ? 'पंजीकृत मोबाइल नंबर से समस्याएं खोजें' : 'Filter by Your Registered Mobile Number'}
        </label>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative grow">
            <input
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Enter 10-digit phone (e.g. 9431188210)"
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono font-bold"
            />
            <Smartphone className="w-4 h-4 text-slate-600 absolute left-3 top-3" />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-xs shrink-0"
          >
            {lang === 'hi' ? 'खोजें' : 'Filter'}
          </button>
        </form>
      </div>

      {/* Submissions List */}
      <div>
        {submissions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {submissions.map((item) => (
              <ChallengeCard key={item.id} challenge={item} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <FileText className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'hi' ? 'कोई समस्या दर्ज नहीं है' : 'No Submissions Found'}
            </h3>
            <p className="text-xs text-slate-600">
              {lang === 'hi'
                ? 'आपने अभी तक कोई समस्या दर्ज नहीं की है। अभी अपनी पहली समस्या दर्ज करें।'
                : 'You have not submitted any challenges with this number yet.'}
            </p>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('submitChallengeBtn')}</span>
            </Link>
          </div>
        )}
      </div>

    </div>
  );
}

export default function MySubmissionsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-600">Loading Dashboard...</div>}>
      <MySubmissionsContent />
    </Suspense>
  );
}
