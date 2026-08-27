'use client';

// ==============================================================================
// ChallengeWizard Component - 4-Step Interactive Submission Wizard
// ==============================================================================

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeSubmissionInput, ChallengeItem } from '@/lib/types';
import Step1Details from './Step1Details';
import Step2Location from './Step2Location';
import Step3Multimedia from './Step3Multimedia';
import Step4Submitter from './Step4Submitter';
import ReceiptModal from './ReceiptModal';
import { 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Send, 
  Sparkles, 
  HelpCircle, 
  Save, 
  RotateCcw,
  CheckCircle2,
  MapPin,
  Camera,
  UserCheck
} from 'lucide-react';

const INITIAL_FORM_DATA: ChallengeSubmissionInput = {
  title: '',
  description: '',
  domainId: 'water_management',
  severity: 'high',
  estimatedAffectedPopulation: 250,
  impactScope: 'village',
  district: 'Ranchi',
  block: 'Kanke',
  panchayat: '',
  villageOrWard: '',
  landmarkAddress: '',
  latitude: 23.3441,
  longitude: 85.3096,
  submitterRole: 'citizen',
  submitterName: '',
  submitterPhone: '',
  submitterEmail: '',
  organizationName: '',
  isAnonymous: false,
  consentCommunitySharing: true,
  attachments: []
};

export default function ChallengeWizard() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<ChallengeSubmissionInput>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedChallenge, setSubmittedChallenge] = useState<ChallengeItem | null>(null);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);

  // Auto-restore draft from localStorage
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem('jh_challenge_draft');
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Auto-save draft on change
  const handleFormChange = (updates: Partial<ChallengeSubmissionInput>) => {
    setFormData((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('jh_challenge_draft', JSON.stringify(next));
      } catch (e) {}
      return next;
    });

    // Clear related errors
    if (errors) {
      const updatedErrors = { ...errors };
      Object.keys(updates).forEach((k) => delete updatedErrors[k]);
      setErrors(updatedErrors);
    }
  };

  const validateStep = (step: number): boolean => {
    const errs: Record<string, string> = {};

    if (step === 1) {
      if (!formData.domainId) errs.domainId = 'Please select a thematic domain.';
      if (!formData.title || formData.title.trim().length < 8) {
        errs.title = 'Title must be at least 8 characters long.';
      }
      if (!formData.description || formData.description.trim().length < 20) {
        errs.description = 'Please provide a detailed description (minimum 20 characters).';
      }
    }

    if (step === 2) {
      if (!formData.district) errs.district = 'Please select a district in Jharkhand.';
      if (!formData.latitude || !formData.longitude) {
        errs.location = 'Please place a pin on the map.';
      }
    }

    if (step === 4) {
      if (!formData.submitterName || formData.submitterName.trim().length < 2) {
        errs.submitterName = 'Please provide your name (or select anonymous).';
      }
      if (!formData.submitterPhone || formData.submitterPhone.length < 10) {
        errs.submitterPhone = 'Please provide a valid 10-digit phone number for SMS tracking.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/challenges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const json = await res.json();
      if (json.success && json.data) {
        // Clear saved draft
        localStorage.removeItem('jh_challenge_draft');
        setSubmittedChallenge(json.data);
      } else {
        alert(json.error || 'Failed to submit challenge');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      alert('Network error while submitting. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    if (confirm('Are you sure you want to reset all form fields?')) {
      localStorage.removeItem('jh_challenge_draft');
      setFormData(INITIAL_FORM_DATA);
      setCurrentStep(1);
    }
  };

  const stepsList = [
    { num: 1, titleEn: 'Problem Details', titleHi: 'समस्या विवरण', icon: Sparkles },
    { num: 2, titleEn: 'Geo-Tag Location', titleHi: 'स्थान व जीपीएस', icon: MapPin },
    { num: 3, titleEn: 'Multimedia & Audio', titleHi: 'फोटो व आवाज', icon: Camera },
    { num: 4, titleEn: 'Submitter & Verify', titleHi: 'पहचान व सत्यापन', icon: UserCheck }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Step Progression Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stepsList.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.num;
            const isCurrent = currentStep === step.num;

            return (
              <button
                key={step.num}
                type="button"
                onClick={() => {
                  if (step.num < currentStep) setCurrentStep(step.num);
                }}
                disabled={step.num > currentStep}
                className={`flex items-center gap-3 p-3 rounded-2xl text-left transition-all ${
                  isCurrent
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20'
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-slate-50 text-slate-600 opacity-60 cursor-not-allowed'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                    isCurrent
                      ? 'bg-white text-emerald-800'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] uppercase font-bold tracking-wider block opacity-75">
                    Step {step.num}
                  </span>
                  <span className="text-xs font-extrabold truncate block">
                    {lang === 'hi' ? step.titleHi : step.titleEn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Form Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        
        {/* Step Header */}
        <div className="border-b border-slate-100 pb-5 mb-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {lang === 'hi' ? `चरण ${currentStep} / 4` : `Step ${currentStep} of 4`}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {currentStep === 1 && (lang === 'hi' ? 'समस्या का चयन व विवरण' : 'Define Challenge & Thematic Domain')}
              {currentStep === 2 && (lang === 'hi' ? 'स्थान व जीपीएस टैगिंग' : 'Administrative Location & GPS Tag')}
              {currentStep === 3 && (lang === 'hi' ? 'तस्वीरें, वीडियो व वॉइस नोट' : 'Photos, Video & Vernacular Audio Evidence')}
              {currentStep === 4 && (lang === 'hi' ? 'प्रस्तावक विवरण व सत्यापन' : 'Submitter Role & OTP Verification')}
            </h2>
          </div>

          <button
            type="button"
            onClick={resetForm}
            className="text-xs font-semibold text-slate-600 hover:text-rose-600 flex items-center gap-1 transition-colors"
            title="Reset Form"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
          </button>
        </div>

        {/* Step Body */}
        <div>
          {currentStep === 1 && (
            <Step1Details
              formData={formData}
              onChange={handleFormChange}
              errors={errors}
            />
          )}

          {currentStep === 2 && (
            <Step2Location
              formData={formData}
              onChange={handleFormChange}
              errors={errors}
            />
          )}

          {currentStep === 3 && (
            <Step3Multimedia
              formData={formData}
              onChange={handleFormChange}
            />
          )}

          {currentStep === 4 && (
            <Step4Submitter
              formData={formData}
              onChange={handleFormChange}
              errors={errors}
              isPhoneVerified={isPhoneVerified}
              setIsPhoneVerified={setIsPhoneVerified}
            />
          )}
        </div>

        {/* Navigation Buttons Footer */}
        <div className="border-t border-slate-100 pt-6 mt-8 flex items-center justify-between">
          <div>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {lang === 'hi' ? 'पिछला चरण' : 'Previous Step'}
              </button>
            )}
          </div>

          <div>
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-md shadow-emerald-700/20 transition-all"
              >
                <span>{lang === 'hi' ? 'अगला चरण' : 'Next Step'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-8 py-3 text-sm font-black text-white bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 rounded-xl shadow-lg shadow-emerald-700/30 transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? (lang === 'hi' ? 'जमा हो रहा है...' : 'Submitting to AI Engine...')
                    : (lang === 'hi' ? 'चुनौती पोर्टल पर दर्ज करें' : 'Submit Challenge Now')}
                </span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Success Receipt Modal */}
      {submittedChallenge && (
        <ReceiptModal
          challenge={submittedChallenge}
          onClose={() => {
            setSubmittedChallenge(null);
            router.push(`/challenge/${submittedChallenge.id}`);
          }}
        />
      )}

    </div>
  );
}
