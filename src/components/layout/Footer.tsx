'use client';

// ==============================================================================
// Footer Component - Government of Jharkhand Branding & Information
// ==============================================================================

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Shield, Phone, Mail, MapPin, ExternalLink, Heart } from 'lucide-react';
import { JHARKHAND_DISTRICTS } from '@/lib/constants';

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Col 1: Govt Entity Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Shield className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <span className="font-bold text-white text-base block leading-tight">
                  JHARKHAND INNOVATE
                </span>
                <span className="text-xs text-emerald-400 font-medium">
                  {lang === 'hi' ? 'उच्च एवं तकनीकी शिक्षा विभाग' : 'Dept. of Higher & Technical Education'}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === 'hi'
                ? 'राष्ट्रीय शिक्षा नीति (NEP 2020) के अनुरूप झारखंड के नागरिकों, उच्च शिक्षण संस्थानों (HEIs) और उद्योगों को जोड़ने वाला डिजिटल प्लेटफॉर्म।'
                : 'A technology-enabled portal bridging societal challenges across Jharkhand with university research labs, student innovation teams, and industry CSR partnerships.'}
            </p>
            <div className="pt-2 text-xs text-slate-400 flex flex-col gap-1">
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Yojana Bhawan, Doranda, Ranchi, Jharkhand - 834002
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Citizen Civic Helpline: 1800-345-6543
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                dhte.innovation@jharkhand.gov.in
              </span>
            </div>
          </div>

          {/* Col 2: Citizen Modules & Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              {lang === 'hi' ? 'नागरिक सेवाएं' : 'Citizen Services'}
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/submit" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  → {lang === 'hi' ? 'नई समस्या दर्ज करें' : 'Submit a Community Challenge'}
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  → {lang === 'hi' ? 'समस्याओं की सूची व मानचित्र' : 'Public Challenges Explorer'}
                </Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  → {lang === 'hi' ? 'ट्रैकिंग आईडी से स्थिति जांचें' : 'Track Status with Tracking ID'}
                </Link>
              </li>
              <li>
                <Link href="/my-submissions" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  → {lang === 'hi' ? 'मेरी दर्ज समस्याएं' : 'My Submissions Dashboard'}
                </Link>
              </li>
              <li>
                <Link href="/integrations" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  → {lang === 'hi' ? 'API व डेटाबेस विनिर्देश (7 Modules)' : 'Inter-Module Integration APIs'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Participating HEIs & Industry Ecosystem */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              {lang === 'hi' ? 'भागीदार शिक्षण संस्थान' : 'Partner HEIs & Industries'}
            </h3>
            <p className="text-xs text-slate-400 mb-3">
              {lang === 'hi' 
                ? 'समस्याओं का समाधान तैयार करने वाले प्रमुख संस्थान:' 
                : 'Key institutions solving citizen challenges:'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                'BIT Mesra',
                'IIT (ISM) Dhanbad',
                'NIT Jamshedpur',
                'Birsa Agri University (BAU)',
                'BIT Sindri',
                'Ranchi University',
                'RIMS Ranchi',
                'Tata Steel CSR',
                'Coal India (CCL)',
                'JSLPS'
              ].map((name) => (
                <span
                  key={name}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 font-medium"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Col 4: Coverage Across 24 Districts */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              {lang === 'hi' ? 'झारखंड के सभी 24 जिले' : 'All 24 Jharkhand Districts'}
            </h3>
            <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-400 max-h-44 overflow-y-auto pr-1">
              {JHARKHAND_DISTRICTS.map((d) => (
                <Link
                  key={d.code}
                  href={`/explore?district=${encodeURIComponent(d.name)}`}
                  className="hover:text-emerald-400 transition-colors truncate"
                >
                  • {lang === 'hi' ? d.nameHi : d.name}
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Attribution */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} Government of Jharkhand • Department of Higher & Technical Education. Problem Statement ID: 26043.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Designed for grassroots citizens with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>in Jharkhand</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
