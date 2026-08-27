'use client';

// ==============================================================================
// ReceiptModal Component - Submission Success & Official Tracking Receipt
// ==============================================================================

import React, { useEffect } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeItem } from '@/lib/types';
import { 
  CheckCircle2, 
  Printer, 
  Share2, 
  ArrowRight, 
  Shield, 
  MapPin, 
  Calendar, 
  Layers, 
  Copy, 
  ExternalLink 
} from 'lucide-react';

interface ReceiptModalProps {
  challenge: ChallengeItem;
  onClose: () => void;
}

export default function ReceiptModal({ challenge, onClose }: ReceiptModalProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }
  }, []);

  const handleCopyId = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(challenge.trackingId);
      alert(`Tracking ID ${challenge.trackingId} copied to clipboard!`);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-emerald-900/20 overflow-hidden my-8 animate-scaleUp">
        
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 text-white p-6 text-center relative">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <CheckCircle2 className="w-8 h-8 text-emerald-300" />
          </div>
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-200 block mb-1">
            {lang === 'hi' ? 'झारखंड सामाजिक नवाचार पोर्टल' : 'Govt. of Jharkhand • DHTE'}
          </span>
          <h2 className="text-xl font-extrabold tracking-tight">
            {lang === 'hi' ? 'समस्या सफलतापूर्वक दर्ज हुई!' : 'Challenge Successfully Registered!'}
          </h2>
          <p className="text-xs text-emerald-100 mt-1 max-w-xs mx-auto">
            {lang === 'hi'
              ? 'आपकी समस्या AI द्वारा वर्गीकृत होकर विश्वविद्यालय पोर्टल पर भेज दी गई है।'
              : 'Dispatched to AI problem management and matching queue.'}
          </p>
        </div>

        {/* Receipt Card Body */}
        <div className="p-6 space-y-6">
          
          {/* Tracking ID Badge */}
          <div className="bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-2xl p-4 text-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block">
              {lang === 'hi' ? 'आपकी आधिकारिक ट्रैकिंग आईडी (Official Tracking ID)' : 'Official Challenge Tracking ID'}
            </span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl font-black font-mono text-emerald-950 tracking-wider">
                {challenge.trackingId}
              </span>
              <button
                onClick={handleCopyId}
                className="p-1.5 hover:bg-emerald-200/60 rounded-lg text-emerald-800 transition-colors"
                title="Copy Tracking ID"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-emerald-700">
              {lang === 'hi'
                ? 'इस नंबर को सुरक्षित रखें। एसएमएस द्वारा भी यह आईडी भेजी गई है।'
                : 'Save this ID to monitor live progress through all 7 lifecycle stages.'}
            </p>
          </div>

          {/* Key Summary Details */}
          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-600">{lang === 'hi' ? 'समस्या शीर्षक:' : 'Problem Title:'}</span>
              <span className="font-bold text-slate-900 text-right max-w-[65%] truncate">
                {challenge.title}
              </span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-600">{lang === 'hi' ? 'स्थान / जिला:' : 'District & Location:'}</span>
              <span className="font-bold text-slate-900 text-right">
                {challenge.district} {challenge.block ? `(${challenge.block})` : ''}
              </span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-600">{lang === 'hi' ? 'दर्ज करने वाले:' : 'Submitted By:'}</span>
              <span className="font-bold text-slate-900">
                {challenge.isAnonymous ? 'Verified Citizen (Anonymous)' : challenge.submitterName}
              </span>
            </div>

            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-600">{lang === 'hi' ? 'वर्तमान स्थिति:' : 'Initial Stage:'}</span>
              <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Stage 1: Citizen Submission Verified
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2.5 pt-2">
            <Link
              href={`/challenge/${challenge.id}`}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md transition-colors"
            >
              <span>{lang === 'hi' ? 'समस्या की लाइव प्रगति देखें' : 'View Challenge Live Status Tracker'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'रसीद प्रिंट करें' : 'Print Receipt'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'आईडी साझा करें' : 'Share ID'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            {lang === 'hi' ? 'खिड़की बंद करें' : 'Close and Return to Feed'}
          </button>
        </div>

      </div>
    </div>
  );
}
