'use client';

// ==============================================================================
// Navbar Component - Govt of Jharkhand Branding & Navigation
// ==============================================================================

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { 
  PlusCircle, 
  Search, 
  Globe, 
  FileText, 
  Layers, 
  Menu, 
  X, 
  CheckCircle2,
  Shield,
  Activity
} from 'lucide-react';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trackSearchId, setTrackSearchId] = useState('');
  const [quickTrackOpen, setQuickTrackOpen] = useState(false);
  const router = useRouter();

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackSearchId.trim()) return;
    router.push(`/challenge/${encodeURIComponent(trackSearchId.trim())}`);
    setQuickTrackOpen(false);
    setTrackSearchId('');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-emerald-900/10 shadow-xs">
      {/* Top Govt Bar */}
      <div className="bg-emerald-900 text-white text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {lang === 'hi' ? 'झारखंड सरकार • उच्च एवं तकनीकी शिक्षा विभाग' : 'Government of Jharkhand • Dept. of Higher & Technical Education'}
            </span>
            <span className="hidden md:inline text-emerald-300">|</span>
            <span className="hidden md:inline text-emerald-200">
              {lang === 'hi' ? 'राष्ट्रीय शिक्षा नीति (NEP) 2020 सामाजिक नवाचार पहल' : 'NEP 2020 Experiential & Social Innovation Platform'}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Language Toggle */}
            <div className="flex items-center bg-emerald-950/80 rounded-md p-0.5 border border-emerald-700/50">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 text-xs font-semibold rounded transition-colors ${
                  lang === 'en' ? 'bg-emerald-600 text-white shadow-xs' : 'text-emerald-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2 py-0.5 text-xs font-semibold rounded transition-colors ${
                  lang === 'hi' ? 'bg-emerald-600 text-white shadow-xs' : 'text-emerald-300 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Portal Title */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-900/20 group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg sm:text-xl text-slate-900 tracking-tight">
                  JHARKHAND <span className="text-emerald-700">INNOVATE</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Citizen Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-700 font-medium">
                {lang === 'hi' ? 'सामुदायिक समस्या समाधान मंच (Problem 26043)' : 'Societal Innovation & Problem Crowdsourcing'}
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link 
              href="/" 
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
            >
              {lang === 'hi' ? 'होम' : 'Home'}
            </Link>
            <Link 
              href="/explore" 
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Globe className="w-4 h-4 text-emerald-600" />
              {lang === 'hi' ? 'चुनौतियाँ खोजें' : 'Explore Feed'}
            </Link>
            <Link 
              href="/track" 
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Activity className="w-4 h-4 text-emerald-600" />
              {lang === 'hi' ? 'स्थिति ट्रैक करें' : 'Track Status'}
            </Link>
            <Link 
              href="/my-submissions" 
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-emerald-600" />
              {lang === 'hi' ? 'मेरी समस्याएँ' : 'My Submissions'}
            </Link>
            <Link 
              href="/integrations" 
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-purple-600" />
              {lang === 'hi' ? 'API एकीकरण' : 'Integration Specs'}
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Quick Track Input */}
            <form onSubmit={handleQuickTrack} className="relative">
              <input
                type="text"
                value={trackSearchId}
                onChange={(e) => setTrackSearchId(e.target.value)}
                placeholder="JH-2026-..."
                className="w-36 focus:w-48 transition-all pl-7 pr-2 py-1.5 text-xs bg-slate-100 border border-slate-300 rounded-lg text-slate-800 placeholder-slate-600 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
              <Search className="w-3.5 h-3.5 text-slate-600 absolute left-2 top-2.5 pointer-events-none" />
            </form>

            {/* Submit Button CTA */}
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 rounded-xl shadow-md shadow-emerald-700/20 hover:shadow-lg transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              {lang === 'hi' ? 'समस्या दर्ज करें' : 'Submit Challenge'}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <form onSubmit={handleQuickTrack} className="relative my-2">
            <input
              type="text"
              value={trackSearchId}
              onChange={(e) => setTrackSearchId(e.target.value)}
              placeholder="Track by ID (e.g. JH-2026-WTR-8821)"
              className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
            />
            <Search className="w-4 h-4 text-slate-600 absolute left-2.5 top-3" />
          </form>

          <Link
            href="/submit"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-emerald-700 rounded-xl shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            {lang === 'hi' ? 'समस्या दर्ज करें' : 'Submit Challenge'}
          </Link>

          <div className="space-y-1 pt-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              {lang === 'hi' ? 'होम' : 'Home'}
            </Link>
            <Link
              href="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              {lang === 'hi' ? 'चुनौतियाँ खोजें' : 'Explore Feed'}
            </Link>
            <Link
              href="/track"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              {lang === 'hi' ? 'स्थिति ट्रैक करें' : 'Track Status'}
            </Link>
            <Link
              href="/my-submissions"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              {lang === 'hi' ? 'मेरी समस्याएँ' : 'My Submissions'}
            </Link>
            <Link
              href="/integrations"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              {lang === 'hi' ? 'मॉड्यूल एकीकरण विनिर्देश' : 'Integration Specs'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
