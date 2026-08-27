'use client';

// ==============================================================================
// Step 4: Submitter Profile, Identity Verification & Community Consent
// ==============================================================================

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { SUBMITTER_ROLES } from '@/lib/constants';
import { ChallengeSubmissionInput, SubmitterRole } from '@/lib/types';
import { 
  User, 
  Landmark, 
  Building, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  Smartphone, 
  Lock, 
  EyeOff,
  FileCheck
} from 'lucide-react';

const ROLE_ICONS: Record<string, any> = {
  User,
  Landmark,
  Building,
  Users,
  ShieldCheck
};

interface Step4Props {
  formData: ChallengeSubmissionInput;
  onChange: (fields: Partial<ChallengeSubmissionInput>) => void;
  errors: Record<string, string>;
  isPhoneVerified: boolean;
  setIsPhoneVerified: (val: boolean) => void;
}

export default function Step4Submitter({
  formData,
  onChange,
  errors,
  isPhoneVerified,
  setIsPhoneVerified
}: Step4Props) {
  const { lang } = useLanguage();
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);

  const handleSendOtp = () => {
    if (!formData.submitterPhone || formData.submitterPhone.length < 10) {
      setOtpError('Please enter a valid 10-digit mobile number first.');
      return;
    }
    setOtpError(null);
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (otpValue === '1234' || otpValue.length === 4 || otpValue.length === 6) {
      setIsPhoneVerified(true);
      setOtpError(null);
    } else {
      setOtpError('Invalid OTP. (Demo tip: enter 1234 or any 4 digits to verify).');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Submitter Role Selector */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-slate-900">
          1. {lang === 'hi' ? 'आप किस रूप में समस्या दर्ज कर रहे हैं? (Submitter Role) *' : 'Submitter Role / Capacity *'}
        </label>
        <p className="text-xs text-slate-600">
          {lang === 'hi'
            ? 'अपनी पहचान श्रेणी चुनें। पंचायती राज और सरकारी प्रतिनिधियों के प्रस्तावों को त्वरित प्राथमिकता दी जाती है।'
            : 'Select your role. PRI representatives and local bodies get institutional collaboration channels.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SUBMITTER_ROLES.map((role) => {
            const IconComp = ROLE_ICONS[role.icon] || User;
            const isSelected = formData.submitterRole === role.id;

            return (
              <button
                key={role.id}
                type="button"
                onClick={() => onChange({ submitterRole: role.id })}
                className={`p-3.5 rounded-2xl text-left border transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <IconComp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-snug">
                    {lang === 'hi' ? role.labelHi : role.labelEn}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Organization Name (conditional for NGO / PRI / Govt) */}
      {formData.submitterRole !== 'citizen' && (
        <div className="space-y-1.5 p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
          <label className="block text-xs font-bold text-amber-900">
            {lang === 'hi' ? 'पंचायत / नगर निकाय / संस्था का नाम *' : 'Name of Panchayat / ULB / NGO / Department *'}
          </label>
          <input
            type="text"
            value={formData.organizationName || ''}
            onChange={(e) => onChange({ organizationName: e.target.value })}
            placeholder={
              lang === 'hi'
                ? 'उदा: ओरमांझी ग्राम पंचायत / महिला कल्याण समिति'
                : 'e.g. Mangalhat Gram Panchayat / JSLPS SHG Federation'
            }
            className="w-full px-3.5 py-2 text-sm bg-white border border-amber-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          />
        </div>
      )}

      {/* 2. Personal Details */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <User className="w-4 h-4 text-emerald-600" />
          {lang === 'hi' ? 'संपर्क एवं सत्यापन विवरण' : 'Submitter Contact & Verification'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Submitter Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'आपका पूरा नाम *' : 'Full Name *'}
            </label>
            <input
              type="text"
              value={formData.submitterName}
              onChange={(e) => onChange({ submitterName: e.target.value })}
              placeholder={lang === 'hi' ? 'उदा: बिरसा मुंडा' : 'e.g. Rameshwar Murmu'}
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 ${
                errors.submitterName ? 'border-rose-400' : 'border-slate-300'
              }`}
            />
            {errors.submitterName && (
              <p className="text-xs text-rose-600">{errors.submitterName}</p>
            )}
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'ईमेल आईडी (वैकल्पिक)' : 'Email Address (Optional)'}
            </label>
            <input
              type="email"
              value={formData.submitterEmail || ''}
              onChange={(e) => onChange({ submitterEmail: e.target.value })}
              placeholder="name@domain.com"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Mobile Phone & OTP Verification */}
        <div className="space-y-2 pt-2 border-t border-slate-200">
          <label className="block text-xs font-bold text-slate-800">
            {lang === 'hi' ? 'मोबाइल नंबर (एसएमएस अलर्ट एवं ट्रैकिंग हेतु) *' : 'Mobile Number (For SMS Status & Verification) *'}
          </label>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative grow">
              <input
                type="tel"
                maxLength={10}
                value={formData.submitterPhone}
                onChange={(e) => onChange({ submitterPhone: e.target.value.replace(/\D/g, '') })}
                placeholder="10-digit mobile number (e.g. 9835123456)"
                disabled={isPhoneVerified}
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono disabled:bg-slate-100"
              />
              <Smartphone className="w-4 h-4 text-slate-600 absolute left-3 top-3" />
            </div>

            {!isPhoneVerified ? (
              <button
                type="button"
                onClick={handleSendOtp}
                className="px-4 py-2.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl shadow-xs transition-colors shrink-0"
              >
                {otpSent ? (lang === 'hi' ? 'ओटीपी पुनः भेजें' : 'Resend OTP') : (lang === 'hi' ? 'ओटीपी प्राप्त करें' : 'Get OTP')}
              </button>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-2 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold shrink-0 border border-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'hi' ? 'सत्यापित मोबाइल' : 'Phone Verified'}</span>
              </div>
            )}
          </div>

          {/* OTP Input box */}
          {otpSent && !isPhoneVerified && (
            <div className="p-3 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-2 mt-2">
              <p className="text-xs text-emerald-900 font-medium">
                {lang === 'hi'
                  ? 'आपके मोबाइल पर 4-अंकों का ओटीपी भेजा गया है। (डेमो: 1234 दर्ज करें)'
                  : 'Enter the OTP sent to your phone. (Demo tip: enter 1234)'}
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={otpValue}
                  onChange={(e) => setOtpValue(e.target.value)}
                  placeholder="Enter 1234"
                  className="w-36 px-3 py-1.5 text-sm font-mono bg-white border border-emerald-300 rounded-lg text-center font-bold tracking-widest"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-xs"
                >
                  {lang === 'hi' ? 'सत्यापित करें' : 'Verify'}
                </button>
              </div>
            </div>
          )}

          {otpError && <p className="text-xs text-rose-600 font-semibold">{otpError}</p>}
        </div>

        {/* Anonymous Option */}
        <div className="pt-3 border-t border-slate-200">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={formData.isAnonymous}
              onChange={(e) => onChange({ isAnonymous: e.target.checked })}
              className="mt-0.5 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
            />
            <div>
              <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors flex items-center gap-1.5">
                <EyeOff className="w-3.5 h-3.5 text-slate-600" />
                {lang === 'hi' ? 'सार्वजनिक रूप से मेरा नाम गोपनीय रखें (Anonymous Submission)' : 'Keep my name anonymous on the public portal'}
              </span>
              <p className="text-[11px] text-slate-600">
                {lang === 'hi'
                  ? 'समस्या पोर्टल पर दिखेगी परंतु आपका नाम जनता से छिपा रहेगा। विश्वविद्यालय एवं अधिकारी आपसे संपर्क कर सकेंगे।'
                  : 'Your problem will be publicly listed as "Verified Resident" while officials can still contact you for field updates.'}
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* 3. Community Sharing & Consent Declaration */}
      <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.consentCommunitySharing}
            onChange={(e) => onChange({ consentCommunitySharing: e.target.checked })}
            className="mt-1 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300"
          />
          <div className="text-xs text-slate-700 leading-relaxed">
            <span className="font-bold text-slate-900 block mb-0.5 flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-emerald-700" />
              {lang === 'hi' ? 'घोषणा एवं सामुदायिक सहयोग सहमति (Declaration)' : 'Community Collaboration Declaration'}
            </span>
            {lang === 'hi'
              ? 'मैं प्रमाणित करता हूँ कि दी गई जानकारी मेरी समझ में सही है। मैं उच्च शिक्षण संस्थानों और उद्योग विशेषज्ञों को इस समस्या के समाधान हेतु ऑन-साइट परीक्षण और अनुसंधान की सहमति देता हूँ।'
              : 'I certify that the information provided is accurate. I authorize participating Higher Education Institutions (HEIs) and industry CSR teams to evaluate, research, and pilot technological solutions for this community challenge.'}
          </div>
        </label>
      </div>
    </div>
  );
}
