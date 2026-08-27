'use client';

// ==============================================================================
// Homepage - Jharkhand Societal Innovation Collaboration Portal
// Citizen Engagement Module (SIH Problem Statement 26043)
// ==============================================================================

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { SEED_CHALLENGES, THEMATIC_DOMAINS, JHARKHAND_DISTRICTS } from '@/lib/constants';
import { ChallengeItem } from '@/lib/types';
import ChallengeCard from '@/components/feed/ChallengeCard';
import JharkhandOverviewMap from '@/components/maps/JharkhandOverviewMap';
import { 
  PlusCircle, 
  Search, 
  MapPin, 
  Users, 
  ShieldCheck, 
  Building2, 
  GraduationCap, 
  Briefcase, 
  ArrowRight, 
  Sparkles, 
  Volume2, 
  Activity,
  Layers,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [challenges, setChallenges] = useState<ChallengeItem[]>(SEED_CHALLENGES);
  const [stats, setStats] = useState({
    totalChallenges: 6,
    activeInHei: 4,
    resolvedChallenges: 1,
    districtsCovered: 6,
    totalEndorsements: 2016
  });

  useEffect(() => {
    async function loadData() {
      try {
        const [chRes, stRes] = await Promise.all([
          fetch('/api/challenges'),
          fetch('/api/stats')
        ]);
        if (chRes.ok) {
          const json = await chRes.json();
          if (json.data) setChallenges(json.data);
        }
        if (stRes.ok) {
          const json = await stRes.json();
          if (json.data) setStats(json.data);
        }
      } catch (e) {
        // Fallback to seed
      }
    }
    loadData();
  }, []);

  const featuredChallenges = challenges.slice(0, 3);

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-slate-900 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        
        {/* Background decorative rings */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl space-y-6">
            
            {/* Top Govt Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-700/60 border border-emerald-500/40 text-emerald-200 text-xs font-bold backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              <span>{lang === 'hi' ? 'झारखंड सरकार • उच्च एवं तकनीकी शिक्षा विभाग' : 'Govt. of Jharkhand • Higher & Technical Education'}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight sm:leading-none text-white">
              {lang === 'hi' ? (
                <>
                  गांव और शहर की समस्या, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                    विश्वविद्यालय से समाधान।
                  </span>
                </>
              ) : (
                <>
                  From Grassroots Problems <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                    To University Innovations.
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-medium max-w-2xl">
              {t('heroTagline')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-emerald-950 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 rounded-2xl shadow-lg shadow-amber-900/30 transition-all hover:scale-105 active:scale-95"
              >
                <PlusCircle className="w-5 h-5 text-emerald-950" />
                <span>{t('submitChallengeBtn')}</span>
              </Link>

              <Link
                href="/explore"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl backdrop-blur-md transition-colors"
              >
                <Search className="w-5 h-5" />
                <span>{t('exploreFeedBtn')}</span>
              </Link>

              <Link
                href="/track"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold text-emerald-200 hover:text-white transition-colors"
              >
                <Activity className="w-4 h-4" />
                <span>{t('trackStatusBtn')}</span>
              </Link>
            </div>

            {/* Vernacular Voice Note Feature Callout */}
            <div className="pt-2 flex items-center gap-3 text-xs text-emerald-200/90 bg-emerald-950/40 p-3 rounded-2xl border border-emerald-700/40 max-w-lg">
              <div className="w-8 h-8 rounded-xl bg-emerald-600/80 flex items-center justify-center text-amber-300 shrink-0">
                <Volume2 className="w-4 h-4 animate-bounce" />
              </div>
              <span>
                {lang === 'hi'
                  ? 'लिखने में परेशानी? आप अपनी मातृभाषा (हिन्दी / संथाली / हो) में बोलकर वॉइस नोट रिकॉर्ड कर सकते हैं।'
                  : 'Grassroots citizens can submit issues directly via in-browser vernacular voice notes.'}
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Live Impact Stats Banner */}
      <section className="-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-900/5 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          
          <div className="space-y-1">
            <span className="text-2xl sm:text-4xl font-black text-slate-900">
              {stats.totalChallenges}
            </span>
            <span className="text-xs text-slate-600 font-bold block uppercase tracking-wider">
              {t('statTotalSubmitted')}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-4xl font-black text-purple-700">
              {stats.activeInHei}
            </span>
            <span className="text-xs text-slate-600 font-bold block uppercase tracking-wider">
              {t('statActiveProjects')}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-4xl font-black text-emerald-700">
              {stats.resolvedChallenges}
            </span>
            <span className="text-xs text-slate-600 font-bold block uppercase tracking-wider">
              {t('statResolvedImpact')}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-4xl font-black text-blue-700">
              {stats.districtsCovered} / 24
            </span>
            <span className="text-xs text-slate-600 font-bold block uppercase tracking-wider">
              {t('statDistrictsCovered')}
            </span>
          </div>

          <div className="col-span-2 md:col-span-1 space-y-1">
            <span className="text-2xl sm:text-4xl font-black text-amber-600">
              {stats.totalEndorsements.toLocaleString()}+
            </span>
            <span className="text-xs text-slate-600 font-bold block uppercase tracking-wider">
              {t('statCommunityUpvotes')}
            </span>
          </div>

        </div>
      </section>

      {/* 3. Thematic Domains Carousel / Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
              {lang === 'hi' ? '11 प्रमुख सामाजिक क्षेत्र' : 'Thematic Priority Sectors'}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {lang === 'hi' ? 'किन विषयों पर समाधान तैयार किए जा रहे हैं?' : 'Priority Sectors for Community Challenges'}
            </h2>
          </div>

          <Link
            href="/explore"
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
          >
            <span>{lang === 'hi' ? 'सभी देखें' : 'View All Sectors'}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {THEMATIC_DOMAINS.map((domain) => (
            <Link
              key={domain.id}
              href={`/explore?domain=${domain.id}`}
              className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-500 hover:shadow-md transition-all group flex flex-col justify-between h-36"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-xs group-hover:scale-110 transition-transform"
                style={{ backgroundColor: domain.colorCode }}
              >
                <Sparkles className="w-5 h-5" />
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2">
                  {lang === 'hi' ? domain.nameHi : domain.nameEn}
                </h4>
                <span className="text-[10px] text-slate-600 mt-0.5 block">
                  {lang === 'hi' ? 'चुनौतियाँ देखें →' : 'Explore Issues →'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Interactive GIS Map Overview of Jharkhand */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-gradient-to-br from-slate-900 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                {lang === 'hi' ? 'स्थानिक जीआईएस विश्लेषण' : 'Spatial GIS Problem Map'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {lang === 'hi' ? 'झारखंड के जिलों में दर्ज समस्याओं का मानचित्र' : 'Live Spatial Heatmap of Citizen Submissions'}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {lang === 'hi'
                  ? 'सभी 24 जिलों के गांवों और पंचायतों से जियो-टैग्ड चुनौतियां।'
                  : 'Interactive map displaying all geo-tagged problems across Jharkhand.'}
              </p>
            </div>

            <Link
              href="/explore"
              className="px-4 py-2 text-xs font-bold text-emerald-950 bg-emerald-300 hover:bg-emerald-200 rounded-xl transition-colors shrink-0"
            >
              {lang === 'hi' ? 'पूर्ण स्क्रीन मानचित्र' : 'Open Full GIS Explorer'}
            </Link>
          </div>

          <JharkhandOverviewMap challenges={challenges} />
        </div>
      </section>

      {/* 5. Featured Community Challenges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
              {lang === 'hi' ? 'सक्रिय जमीनी समस्याएं' : 'Active Community Submissions'}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {lang === 'hi' ? 'विश्वविद्यालयों में समाधान प्रक्रियाधीन चुनौतियाँ' : 'Featured Challenges Under HEI Collaboration'}
            </h2>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800"
          >
            <span>{lang === 'hi' ? 'सभी चुनौतियाँ देखें' : 'View All Challenges'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredChallenges.map((ch) => (
            <ChallengeCard key={ch.id} challenge={ch} />
          ))}
        </div>
      </section>

      {/* 6. How the 7-Stage Innovation Ecosystem Works */}
      <section className="bg-slate-100/80 border-y border-slate-200/80 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
              {lang === 'hi' ? 'कार्यप्रणाली (Workflow)' : 'How The Platform Works'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {lang === 'hi' ? 'पंचायत समस्या से विश्वविद्यालय नवाचार तक' : 'From Panchayat Problem to University Solution'}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'राष्ट्रीय शिक्षा नीति 2020 के तहत छात्र एवं संकाय वास्तविक समस्याओं पर व्यावहारिक समाधान तैयार करते हैं।'
                : 'A seamless multi-stakeholder model connecting citizens, universities, and industry CSR for measurable social impact.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3 relative">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 font-black text-sm flex items-center justify-center">
                1
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'नागरिक द्वारा समस्या दर्ज' : '1. Citizen Submits Problem'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'नागरिक, मुखिया या वार्ड पार्षद फोटो, जीपीएस लोकेशन और वॉइस नोट के साथ समस्या दर्ज करते हैं।'
                  : 'Citizens, PRIs, or ULBs upload challenges with photo evidence, GPS location, and vernacular voice notes.'}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3 relative">
              <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-800 font-black text-sm flex items-center justify-center">
                2
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'एआई वर्गीकरण एवं आवंटन' : '2. AI Routing to University'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'एआई इंजन समस्या को विषयवार वर्गीकृत कर निकटतम तकनीकी विश्वविद्यालय (BIT, IIT, NIT) को आवंटित करता है।'
                  : 'AI NLP categorizes, checks duplicates, and matches the issue with the relevant university research lab.'}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3 relative">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 font-black text-sm flex items-center justify-center">
                3
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'छात्र-संकाय टीम व सीएसआर' : '3. Prototyping & CSR Support'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'विश्वविद्यालय की छात्र टीम प्रोटोटाइप तैयार करती है और उद्योग साझीदार (जैसे टाटा स्टील) फंड देते हैं।'
                  : 'Faculty and student innovator teams build engineering prototypes with industry CSR grant funding.'}
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3 relative">
              <div className="w-10 h-10 rounded-2xl bg-green-100 text-green-800 font-black text-sm flex items-center justify-center">
                4
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'जमीनी समाधान व सत्यापन' : '4. Field Deployment & Rating'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'hi'
                  ? 'समाधान गांव में स्थापित किया जाता है और नागरिक प्रभाव स्कोरकार्ड देकर समाधान सत्यापित करते हैं।'
                  : 'The solution is deployed on-site, verified by local residents and Gram Panchayats with satisfaction scores.'}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7. Bottom Quick Submit Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 to-teal-800 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-black">
              {lang === 'hi' ? 'क्या आपकी पंचायत में कोई समस्या है?' : 'Have a societal challenge in your locality?'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
              {lang === 'hi'
                ? 'अभी फोटो और जीपीएस के साथ दर्ज करें। झारखंड के शीर्ष विश्वविद्यालयों के वैज्ञानिक समाधान तैयार करेंगे।'
                : 'Submit it in 2 minutes with photos and location. Our university network and CSR partners are ready to collaborate.'}
            </p>
          </div>

          <Link
            href="/submit"
            className="px-8 py-4 text-sm font-black text-emerald-950 bg-amber-300 hover:bg-amber-200 rounded-2xl shadow-lg transition-transform hover:scale-105 shrink-0"
          >
            {lang === 'hi' ? 'समस्या दर्ज करें (Submit)' : 'Submit Challenge Now'}
          </Link>
        </div>
      </section>

    </div>
  );
}
