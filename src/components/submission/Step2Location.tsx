'use client';

// ==============================================================================
// Step 2: Location & Geo-Tagging (Interactive Leaflet Map & Jharkhand Admin Data)
// ==============================================================================

import React, { useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { JHARKHAND_DISTRICTS } from '@/lib/constants';
import { ChallengeSubmissionInput } from '@/lib/types';
import LeafletMapPicker from '@/components/maps/LeafletMapPicker';
import { MapPin, Building, Landmark, Compass } from 'lucide-react';

interface Step2Props {
  formData: ChallengeSubmissionInput;
  onChange: (fields: Partial<ChallengeSubmissionInput>) => void;
  errors: Record<string, string>;
}

export default function Step2Location({ formData, onChange, errors }: Step2Props) {
  const { lang } = useLanguage();

  const selectedDistrictObj = useMemo(() => {
    return JHARKHAND_DISTRICTS.find(
      (d) => d.name.toLowerCase() === formData.district.toLowerCase()
    );
  }, [formData.district]);

  const handleDistrictChange = (districtName: string) => {
    const found = JHARKHAND_DISTRICTS.find((d) => d.name === districtName);
    if (found) {
      onChange({
        district: found.name,
        block: found.blocks[0] || '',
        latitude: found.lat,
        longitude: found.lng
      });
    } else {
      onChange({ district: districtName, block: '' });
    }
  };

  const handleMapLocationSelected = (
    lat: number,
    lng: number,
    detectedDistrict?: string,
    detectedAddress?: string
  ) => {
    const updates: Partial<ChallengeSubmissionInput> = {
      latitude: lat,
      longitude: lng
    };

    if (detectedDistrict && !formData.district) {
      const match = JHARKHAND_DISTRICTS.find(
        (d) => d.name.toLowerCase() === detectedDistrict.toLowerCase()
      );
      if (match) {
        updates.district = match.name;
        updates.block = match.blocks[0] || '';
      }
    }

    if (detectedAddress && !formData.landmarkAddress) {
      updates.landmarkAddress = detectedAddress;
    }

    onChange(updates);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Administrative Hierarchy */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Landmark className="w-4 h-4 text-emerald-600" />
          {lang === 'hi' ? 'प्रशासनिक विवरण (जिला, प्रखंड एवं पंचायत)' : 'Administrative Location Details'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* District Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'जिला (District) *' : 'District *'}
            </label>
            <select
              value={formData.district}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-medium ${
                errors.district ? 'border-rose-400' : 'border-slate-300'
              }`}
            >
              <option value="">
                {lang === 'hi' ? '-- जिला चुनें --' : '-- Select District --'}
              </option>
              {JHARKHAND_DISTRICTS.map((d) => (
                <option key={d.code} value={d.name}>
                  {d.name} ({d.nameHi})
                </option>
              ))}
            </select>
            {errors.district && <p className="text-xs text-rose-600">{errors.district}</p>}
          </div>

          {/* Block Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'प्रखंड (Block / Tehsil)' : 'Block / Tehsil'}
            </label>
            <select
              value={formData.block || ''}
              onChange={(e) => onChange({ block: e.target.value })}
              disabled={!selectedDistrictObj}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-medium disabled:bg-slate-100 disabled:text-slate-600"
            >
              <option value="">
                {lang === 'hi' ? '-- प्रखंड चुनें --' : '-- Select Block --'}
              </option>
              {selectedDistrictObj?.blocks.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Panchayat / Ward Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'ग्राम पंचायत / वार्ड (Panchayat / Ward)' : 'Panchayat / Ward Name'}
            </label>
            <input
              type="text"
              value={formData.panchayat || ''}
              onChange={(e) => onChange({ panchayat: e.target.value })}
              placeholder={lang === 'hi' ? 'उदा: ओरमांझी पंचायत' : 'e.g. Mangalhat Panchayat'}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Village / Hamlet & Landmark */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'गांव / टोला / मोहल्ला (Village / Tola)' : 'Village / Tola / Locality'}
            </label>
            <input
              type="text"
              value={formData.villageOrWard || ''}
              onChange={(e) => onChange({ villageOrWard: e.target.value })}
              placeholder={lang === 'hi' ? 'उदा: डाहु टोला, स्कूल के पास' : 'e.g. Dahu Tola, near Anganwadi'}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">
              {lang === 'hi' ? 'स्थल का पता / लैंडमार्क (Landmark Address)' : 'Specific Landmark Address'}
            </label>
            <input
              type="text"
              value={formData.landmarkAddress || ''}
              onChange={(e) => onChange({ landmarkAddress: e.target.value })}
              placeholder={lang === 'hi' ? 'उदा: राजकीय मध्य विद्यालय के सामने, मुख्य सड़क' : 'e.g. Opposite Govt Middle School, Main Road'}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* 2. Interactive GIS Map Pin */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-slate-900">
          {lang === 'hi' ? 'मानचित्र पर सटीक जीपीएस बिंदु (Leaflet GIS Geo-Tag)' : 'Precise GPS Geo-Tagging (OpenStreetMap GIS)'}
        </label>
        <p className="text-xs text-slate-600">
          {lang === 'hi'
            ? 'नीचे दिए गए नक्शे में समस्या वाले स्थान पर पिन लगाएं। विश्वविद्यालय और फील्ड टीमें इसी लोकेशन पर निरीक्षण करेंगी।'
            : 'Point exactly where the problem is located on the GIS map. University researchers will use these coordinates for on-site field visits.'}
        </p>

        <LeafletMapPicker
          latitude={formData.latitude}
          longitude={formData.longitude}
          selectedDistrict={formData.district}
          onLocationChange={handleMapLocationSelected}
        />
      </div>
    </div>
  );
}
