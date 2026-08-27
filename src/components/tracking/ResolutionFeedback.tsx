'use client';

// ==============================================================================
// ResolutionFeedback Component - Citizen Satisfaction & Impact Verification
// ==============================================================================

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeItem } from '@/lib/types';
import { Star, CheckCircle2, ShieldCheck, Send } from 'lucide-react';

interface ResolutionFeedbackProps {
  challenge: ChallengeItem;
  onFeedbackSaved?: (updated: ChallengeItem) => void;
}

export default function ResolutionFeedback({
  challenge,
  onFeedbackSaved
}: ResolutionFeedbackProps) {
  const { lang } = useLanguage();
  const [rating, setRating] = useState<number>(challenge.citizenSatisfactionRating || 5);
  const [feedbackText, setFeedbackText] = useState<string>(challenge.citizenFeedbackText || '');
  const [isSaved, setIsSaved] = useState(Boolean(challenge.citizenSatisfactionRating));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/challenges/${challenge.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit_feedback',
          rating,
          feedbackText
        })
      });
      const data = await res.json();
      if (data.success && data.data) {
        setIsSaved(true);
        if (onFeedbackSaved) onFeedbackSaved(data.data);
      }
    } catch (err) {
      console.error('Failed to submit feedback', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-2xl bg-green-600 text-white flex items-center justify-center shadow-xs">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-green-800">
            {lang === 'hi' ? 'समाधान सत्यापन एवं नागरिक समीक्षा' : 'Impact Scorecard & Citizen Verification'}
          </span>
          <h3 className="text-base sm:text-lg font-black text-green-950">
            {lang === 'hi' ? 'जमीनी समाधान पर अपनी संतुष्टि दर्ज करें' : 'Rate the Deployed Technological Solution'}
          </h3>
        </div>
      </div>

      {challenge.resolutionSummary && (
        <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-green-200 text-xs text-slate-700 leading-relaxed">
          <strong className="text-slate-900 block mb-1">
            {lang === 'hi' ? 'विश्वविद्यालय समाधान रिपोर्ट:' : 'University Deployment Summary:'}
          </strong>
          {challenge.resolutionSummary}
        </div>
      )}

      {!isSaved ? (
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              {lang === 'hi' ? 'समाधान प्रभाव रेटिंग (1 से 5 सितारे):' : 'Overall Solution Effectiveness (1 to 5 Stars):'}
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 text-amber-400 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-slate-700 ml-2">
                {rating} / 5 {lang === 'hi' ? 'सितारे' : 'Stars'}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              {lang === 'hi' ? 'नागरिक / पंचायत समीक्षा (Feedback Comments):' : 'Community Feedback & Testimonial:'}
            </label>
            <textarea
              rows={3}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'क्या समस्या का स्थायी समाधान हुआ? ग्रामवासियों को कितना लाभ मिला?'
                  : 'Has the technology successfully resolved the problem on the ground? Share your remarks.'
              }
              className="w-full px-3.5 py-2 text-xs bg-white border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-green-700 hover:bg-green-800 rounded-xl shadow-xs transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {isSubmitting
                ? (lang === 'hi' ? 'सहेजा जा रहा है...' : 'Saving...')
                : (lang === 'hi' ? 'प्रतिक्रिया जमा करें' : 'Submit Citizen Verification')}
            </span>
          </button>
        </form>
      ) : (
        <div className="bg-white/90 p-4 rounded-2xl border border-green-300 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-xs font-bold text-green-900">
                {lang === 'hi' ? 'नागरिक सत्यापन दर्ज है' : 'Citizen Verification Recorded'}
              </span>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
          {feedbackText && (
            <p className="text-xs text-slate-700 italic">
              "{feedbackText}"
            </p>
          )}
        </div>
      )}
    </div>
  );
}
