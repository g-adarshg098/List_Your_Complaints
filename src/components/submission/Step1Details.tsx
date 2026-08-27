'use client';

// ==============================================================================
// Step 1: Problem Definition & Thematic Sector
// ==============================================================================

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { THEMATIC_DOMAINS, SEVERITY_LEVELS } from '@/lib/constants';
import { ChallengeSubmissionInput } from '@/lib/types';
import { 
  Droplets, 
  Sprout, 
  HeartPulse, 
  GraduationCap, 
  Construction, 
  SunMedium, 
  Trees, 
  Trash2, 
  Palette, 
  Building2, 
  HelpCircle,
  AlertTriangle,
  Users
} from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  Droplets,
  Sprout,
  HeartPulse,
  GraduationCap,
  Construction,
  SunMedium,
  Trees,
  Trash2,
  Palette,
  Building2
};

interface Step1Props {
  formData: ChallengeSubmissionInput;
  onChange: (fields: Partial<ChallengeSubmissionInput>) => void;
  errors: Record<string, string>;
}

export default function Step1Details({ formData, onChange, errors }: Step1Props) {
  const { lang } = useLanguage();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Thematic Domain Selector */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-slate-900">
          1. {lang === 'hi' ? 'समस्या का विषय क्षेत्र चुनें (Thematic Domain) *' : 'Select Thematic Domain *'}
        </label>
        <p className="text-xs text-slate-600">
          {lang === 'hi'
            ? 'आपकी समस्या किस श्रेणी से संबंधित है? AI इसका विश्लेषण कर सही विश्वविद्यालय को भेजेगा।'
            : 'Which sector does this community challenge belong to? AI will route it accordingly.'}
        </p>

        {errors.domainId && (
          <p className="text-xs font-semibold text-rose-600">{errors.domainId}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
          {THEMATIC_DOMAINS.map((domain) => {
            const IconComponent = ICON_MAP[domain.iconName] || HelpCircle;
            const isSelected = formData.domainId === domain.id;

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => onChange({ domainId: domain.id })}
                className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between h-32 relative ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50'
                }`}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
                  style={{ backgroundColor: domain.colorCode }}
                >
                  <IconComponent className="w-4 h-4" />
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                    {lang === 'hi' ? domain.nameHi : domain.nameEn}
                  </h4>
                </div>

                {isSelected && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-600"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Challenge Title */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-900">
          2. {lang === 'hi' ? 'समस्या का शीर्षक (Problem Title) *' : 'Problem Title *'}
        </label>
        <p className="text-xs text-slate-600">
          {lang === 'hi'
            ? 'समस्या का एक संक्षिप्त और स्पष्ट शीर्षक दें (जैसे: बरही प्रखंड में फ्लोराइड पानी की समस्या)'
            : 'Provide a concise, specific summary of the challenge.'}
        </p>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder={lang === 'hi' ? 'उदा: कुएं और बोरवेल में फ्लोराइड के कारण बच्चों के दांत और हड्डियों में बीमारी...' : 'e.g. Broken wooden bridge across river cutting off 3 tribal hamlets during monsoon'}
          className={`w-full px-4 py-3 text-sm bg-white border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all ${
            errors.title ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
          }`}
        />
        {errors.title && <p className="text-xs text-rose-600">{errors.title}</p>}
      </div>

      {/* 3. Detailed Description */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-900">
          3. {lang === 'hi' ? 'विस्तृत विवरण (Detailed Problem Context) *' : 'Detailed Problem Context *'}
        </label>
        <p className="text-xs text-slate-600">
          {lang === 'hi'
            ? 'समस्या क्या है, कब से है, इससे लोगों को क्या परेशानी हो रही है, और किस तरह के समाधान की आवश्यकता है?'
            : 'Describe the background, how long it has existed, impact on local lives, and technical constraints.'}
        </p>
        <textarea
          rows={5}
          value={formData.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder={
            lang === 'hi'
              ? 'यहां विस्तार से लिखें... (यदि लिखना कठिन हो तो अगले चरण में आप अपनी आवाज में वॉइस नोट भी रिकॉर्ड कर सकते हैं)'
              : 'Provide complete details. Mention any past failed attempts or specific engineering requirements...'
          }
          className={`w-full px-4 py-3 text-sm bg-white border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all ${
            errors.description ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
          }`}
        />
        {errors.description && <p className="text-xs text-rose-600">{errors.description}</p>}
      </div>

      {/* 4. Severity & Impact Scale */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Severity */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-900">
            4. {lang === 'hi' ? 'गंभीरता स्तर (Severity Level)' : 'Severity Level'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {SEVERITY_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onChange({ severity: lvl.id })}
                className={`p-3 rounded-xl text-left border transition-all text-xs font-semibold ${
                  formData.severity === lvl.id
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span className="capitalize">{lvl.id}</span>
                </div>
                <span className="text-[11px] font-normal text-slate-600 block leading-tight">
                  {lang === 'hi' ? lvl.labelHi : lvl.labelEn}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Affected Population */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-900">
            5. {lang === 'hi' ? 'प्रभावित नागरिकों की अनुमानित संख्या' : 'Estimated Impacted Population'}
          </label>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <input
              type="number"
              min={1}
              value={formData.estimatedAffectedPopulation || ''}
              onChange={(e) =>
                onChange({ estimatedAffectedPopulation: parseInt(e.target.value) || 0 })
              }
              placeholder="e.g. 500"
              className="w-full px-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <p className="text-[11px] text-slate-600">
            {lang === 'hi'
              ? 'इस समस्या से कितने लोग या परिवार प्रभावित हो रहे हैं?'
              : 'Approximate count of residents suffering from this issue.'}
          </p>
        </div>
      </div>
    </div>
  );
}
