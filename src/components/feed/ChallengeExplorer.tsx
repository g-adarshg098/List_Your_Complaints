'use client';

// ==============================================================================
// ChallengeExplorer Component - Public Challenges Feed & Spatial Explorer
// ==============================================================================

import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ChallengeItem, FilterOptions } from '@/lib/types';
import { JHARKHAND_DISTRICTS, THEMATIC_DOMAINS, LIFECYCLE_STAGES, SEVERITY_LEVELS } from '@/lib/constants';
import ChallengeCard from './ChallengeCard';
import JharkhandOverviewMap from '@/components/maps/JharkhandOverviewMap';
import { 
  Search, 
  Filter, 
  Map as MapIcon, 
  LayoutGrid, 
  RotateCcw, 
  SlidersHorizontal,
  Compass,
  AlertCircle
} from 'lucide-react';

interface ChallengeExplorerProps {
  initialChallenges: ChallengeItem[];
  initialDistrict?: string;
  initialDomain?: string;
}

export default function ChallengeExplorer({
  initialChallenges,
  initialDistrict,
  initialDomain
}: ChallengeExplorerProps) {
  const { lang, t } = useLanguage();

  const [challenges, setChallenges] = useState<ChallengeItem[]>(initialChallenges);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState(initialDistrict || 'all');
  const [selectedDomain, setSelectedDomain] = useState(initialDomain || 'all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'most_endorsed' | 'severity' | 'affected_population'>('newest');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Client-side instant filter
  const filteredChallenges = useMemo(() => {
    let result = [...challenges];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.trackingId.toLowerCase().includes(q) ||
          c.district.toLowerCase().includes(q) ||
          (c.block && c.block.toLowerCase().includes(q))
      );
    }

    if (selectedDistrict !== 'all') {
      result = result.filter(
        (c) => c.district.toLowerCase() === selectedDistrict.toLowerCase()
      );
    }

    if (selectedDomain !== 'all') {
      result = result.filter((c) => c.domainId === selectedDomain);
    }

    if (selectedStatus !== 'all') {
      result = result.filter((c) => c.status === selectedStatus);
    }

    if (selectedSeverity !== 'all') {
      result = result.filter((c) => c.severity === selectedSeverity);
    }

    // Sort
    if (sortBy === 'most_endorsed') {
      result.sort((a, b) => (b.endorsementsCount || 1) - (a.endorsementsCount || 1));
    } else if (sortBy === 'affected_population') {
      result.sort((a, b) => (b.estimatedAffectedPopulation || 0) - (a.estimatedAffectedPopulation || 0));
    } else if (sortBy === 'severity') {
      const weight = { critical: 4, high: 3, medium: 2, low: 1 };
      result.sort((a, b) => weight[b.severity] - weight[a.severity]);
    } else {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [challenges, searchQuery, selectedDistrict, selectedDomain, selectedStatus, selectedSeverity, sortBy]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedDistrict('all');
    setSelectedDomain('all');
    setSelectedStatus('all');
    setSelectedSeverity('all');
    setSortBy('newest');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedDistrict !== 'all' ||
    selectedDomain !== 'all' ||
    selectedStatus !== 'all' ||
    selectedSeverity !== 'all';

  return (
    <div className="space-y-6">
      
      {/* Search & Top Controls */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          
          {/* Main Search Input */}
          <div className="relative w-full grow">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'समस्या का शीर्षक, गांव, जिला या ट्रैकिंग आईडी खोजें...' : 'Search challenges by keyword, village, district or tracking ID...'}
              className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-800"
            />
            <Search className="w-5 h-5 text-slate-600 absolute left-3.5 top-3.5" />
          </div>

          {/* Controls: Grid/Map Toggle & Mobile Filter Toggle */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
            
            {/* View Mode Toggle */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'ग्रिड सूची' : 'Grid'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'map'
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'मानचित्र GIS' : 'Map'}</span>
              </button>
            </div>

            {/* Mobile filter toggle button */}
            <button
              type="button"
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="md:hidden flex items-center gap-1.5 px-3 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold border border-slate-300"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'फ़िल्टर' : 'Filters'}</span>
            </button>
          </div>

        </div>

        {/* Filter Dropdowns */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1 ${showFiltersMobile ? 'block' : 'hidden md:grid'}`}>
          
          {/* District Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              {lang === 'hi' ? 'जिला (District)' : 'District'}
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800"
            >
              <option value="all">{lang === 'hi' ? 'सभी 24 जिले' : 'All 24 Districts'}</option>
              {JHARKHAND_DISTRICTS.map((d) => (
                <option key={d.code} value={d.name}>
                  {d.name} ({d.nameHi})
                </option>
              ))}
            </select>
          </div>

          {/* Thematic Sector Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              {lang === 'hi' ? 'विषय क्षेत्र (Sector)' : 'Thematic Sector'}
            </label>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800"
            >
              <option value="all">{lang === 'hi' ? 'सभी विषय क्षेत्र' : 'All Sectors'}</option>
              {THEMATIC_DOMAINS.map((dom) => (
                <option key={dom.id} value={dom.id}>
                  {lang === 'hi' ? dom.nameHi : dom.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Lifecycle Status Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              {lang === 'hi' ? 'प्रगति चरण (Stage)' : 'Lifecycle Stage'}
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800"
            >
              <option value="all">{lang === 'hi' ? 'सभी 7 चरण' : 'All 7 Stages'}</option>
              {Object.entries(LIFECYCLE_STAGES).map(([key, info]) => (
                <option key={key} value={key}>
                  Stage {info.order}: {lang === 'hi' ? info.labelHi : info.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              {lang === 'hi' ? 'गंभीरता (Severity)' : 'Severity'}
            </label>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800"
            >
              <option value="all">{lang === 'hi' ? 'सभी स्तर' : 'All Severities'}</option>
              {SEVERITY_LEVELS.map((s) => (
                <option key={s.id} value={s.id}>
                  {lang === 'hi' ? s.labelHi : s.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              {lang === 'hi' ? 'क्रमबद्ध करें (Sort By)' : 'Sort By'}
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800"
            >
              <option value="newest">{lang === 'hi' ? 'नवीनतम पहले' : 'Newest First'}</option>
              <option value="most_endorsed">{lang === 'hi' ? 'सर्वाधिक समर्थन (+1)' : 'Most Endorsed'}</option>
              <option value="severity">{lang === 'hi' ? 'गंभीरता स्तर' : 'Highest Severity'}</option>
              <option value="affected_population">{lang === 'hi' ? 'अधिकतम प्रभावित आबादी' : 'Largest Impact'}</option>
            </select>
          </div>

        </div>

        {/* Filter Results Summary & Reset */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600">
          <div>
            <span>
              {lang === 'hi' ? 'कुल परिणाम:' : 'Showing:'}{' '}
              <strong className="text-slate-900 font-bold">{filteredChallenges.length}</strong>{' '}
              {lang === 'hi' ? 'चुनौतियाँ' : 'challenges'}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'फ़िल्टर हटाएं' : 'Reset Filters'}</span>
            </button>
          )}
        </div>

      </div>

      {/* Main View Display (Grid or GIS Map) */}
      {viewMode === 'map' ? (
        <div className="space-y-4">
          <JharkhandOverviewMap
            challenges={filteredChallenges}
            selectedDistrict={selectedDistrict !== 'all' ? selectedDistrict : undefined}
          />
        </div>
      ) : (
        <div>
          {filteredChallenges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChallenges.map((item) => (
                <ChallengeCard key={item.id} challenge={item} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {lang === 'hi' ? 'कोई समस्या नहीं मिली' : 'No challenges matched your search'}
              </h3>
              <p className="text-xs text-slate-600">
                {lang === 'hi'
                  ? 'कृपया फ़िल्टर बदलें या अपनी ग्राम पंचायत की नई समस्या दर्ज करें।'
                  : 'Try adjusting your search criteria or submit a new community problem.'}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-xl transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'सभी फ़िल्टर रीसेट करें' : 'Reset All Filters'}</span>
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
