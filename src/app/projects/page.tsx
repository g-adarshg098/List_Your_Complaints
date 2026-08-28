'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  MapPin, 
  Sparkles, 
  DollarSign, 
  GraduationCap, 
  CheckCircle, 
  ChevronRight, 
  SlidersHorizontal,
  RotateCcw,
  Building,
  Layers,
  ArrowUpDown
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrencyINR } from '@/lib/utils';
import { PartnershipType, ProjectStage } from '@/types';

export default function ProjectDiscoveryPage() {
  const { projects, activePartner } = useAppState();

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedSupportType, setSelectedSupportType] = useState<string>('All');
  const [maxFunding, setMaxFunding] = useState<number>(2000000);
  const [sortBy, setSortBy] = useState<'match' | 'fundingAsc' | 'fundingDesc'>('match');

  // Domains list
  const domains = ['All', 'Agriculture / Water Management', 'Agriculture / AI Diagnostics', 'Healthcare / Biomedical', 'Clean Energy & Environment', 'Smart Cities / Mobility', 'Materials Science / Waste Management', 'Robotics / Transportation Safety', 'Electric Mobility / EV'];

  // Stages
  const stages: ('All' | ProjectStage)[] = ['All', 'Ideation', 'Prototype', 'Testing', 'Pilot', 'Deployment'];

  // States
  const states = ['All', 'Maharashtra', 'Tamil Nadu', 'Karnataka', 'Delhi', 'Punjab', 'Telangana'];

  // Support Types
  const supportTypes: ('All' | PartnershipType)[] = ['All', 'Mentorship', 'CSR Funding', 'Equipment / Resources', 'Pilot Testing', 'Technology Transfer', 'Commercialization'];

  // Filter Logic
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      // Search
      const matchesSearch = searchQuery === '' || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.universityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.problemDomain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.technologiesUsed.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Domain
      const matchesDomain = selectedDomain === 'All' || p.problemDomain.includes(selectedDomain);

      // Stage
      const matchesStage = selectedStage === 'All' || p.stage === selectedStage;

      // State
      const matchesState = selectedState === 'All' || p.universityState === selectedState;

      // Support
      const matchesSupport = selectedSupportType === 'All' || p.requiredSupportTypes.includes(selectedSupportType as PartnershipType);

      // Funding
      const matchesFunding = p.fundingRequiredInr <= maxFunding;

      return matchesSearch && matchesDomain && matchesStage && matchesState && matchesSupport && matchesFunding;
    }).sort((a, b) => {
      if (sortBy === 'match') return (b.matchPercentage || 0) - (a.matchPercentage || 0);
      if (sortBy === 'fundingAsc') return a.fundingRequiredInr - b.fundingRequiredInr;
      if (sortBy === 'fundingDesc') return b.fundingRequiredInr - a.fundingRequiredInr;
      return 0;
    });
  }, [projects, searchQuery, selectedDomain, selectedStage, selectedState, selectedSupportType, maxFunding, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDomain('All');
    setSelectedStage('All');
    setSelectedState('All');
    setSelectedSupportType('All');
    setMaxFunding(2000000);
    setSortBy('match');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">University Project Discovery</h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse verified academic prototypes ready for industry mentorship, CSR co-funding, pilot testing, and commercialization.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500">
            Showing <strong className="text-slate-900">{filteredProjects.length}</strong> of {projects.length} Innovations
          </span>
          <Button variant="outline" size="sm" onClick={resetFilters} className="text-xs">
            <RotateCcw className="w-3.5 h-3.5 mr-1" /> Reset Filters
          </Button>
        </div>
      </div>

      {/* Main Grid with Sidebar Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Filters */}
        <div className="space-y-5 bg-white p-5 rounded-xl border border-slate-200 shadow-sm h-fit">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-blue-600" /> Filter Projects
            </h3>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Multi-Criteria</span>
          </div>

          {/* Search input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Search Keywords</label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="IoT, Solar, AI, IIT Bombay..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540]"
              />
            </div>
          </div>

          {/* Domain Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Problem Domain</label>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0A2540]"
            >
              {domains.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Project Stage */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Project Stage</label>
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0A2540]"
            >
              {stages.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Required Support Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Required Partnership Type</label>
            <select
              value={selectedSupportType}
              onChange={(e) => setSelectedSupportType(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0A2540]"
            >
              {supportTypes.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* State / Location */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">University State</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0A2540]"
            >
              {states.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Max Funding Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Max Funding Needed</span>
              <span className="text-blue-600 font-bold">{formatCurrencyINR(maxFunding)}</span>
            </div>
            <input
              type="range"
              min={200000}
              max={2000000}
              step={100000}
              value={maxFunding}
              onChange={(e) => setMaxFunding(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0A2540]"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹2 Lakh</span>
              <span>₹20 Lakh</span>
            </div>
          </div>

          {/* Sort By */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
              <ArrowUpDown className="w-3 h-3 text-slate-400" /> Sort Results
            </label>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option value="match">Match Percentage (Highest)</option>
              <option value="fundingAsc">Funding Needed (Low to High)</option>
              <option value="fundingDesc">Funding Needed (High to Low)</option>
            </select>
          </div>

        </div>

        {/* Projects Cards Marketplace */}
        <div className="lg:col-span-3 space-y-4">
          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
              <p className="text-base font-bold text-slate-800">No projects match the selected criteria.</p>
              <p className="text-xs text-slate-500">Try widening your search terms, funding limit, or resetting filters.</p>
              <Button size="sm" variant="outline" onClick={resetFilters} className="text-xs mt-2">
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="flex flex-col justify-between hover:border-blue-300 transition-all border-slate-200">
                  <div className="p-5">
                    
                    {/* Header: University & Match % */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[200px]">{project.universityName}</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 shrink-0">
                        <Sparkles className="w-3 h-3 text-emerald-600" />
                        {project.matchPercentage}% Match
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-base text-slate-900 leading-snug mb-2 hover:text-blue-600 transition-colors">
                      <Link href={`/projects/${project.id}`}>{project.title}</Link>
                    </h3>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      <Badge variant="secondary" className="text-[10px]">{project.problemDomain}</Badge>
                      <Badge variant="outline" className="text-[10px]">Stage: {project.stage}</Badge>
                      <span className="text-[10px] text-slate-500 px-1.5 py-0.5 bg-slate-100 rounded">TRL {project.trlLevel}/9</span>
                      {project.patentStatus !== 'NOT_FILED' && (
                        <span className="text-[10px] text-purple-700 font-semibold bg-purple-50 px-1.5 py-0.5 rounded border border-purple-100">
                          {project.patentStatus.replace('_', ' ')}
                        </span>
                      )}
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {project.problemStatement}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologiesUsed.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Requirements & Budget Box */}
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-2 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Support Needed:</span>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {project.requiredSupportTypes.map((req) => (
                            <span key={req} className="px-1.5 py-0.5 rounded bg-white text-slate-700 font-medium text-[10px] border border-slate-200">
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                        <span className="text-[11px] text-slate-500">Estimated Funding:</span>
                        <span className="font-extrabold text-slate-900">{formatCurrencyINR(project.fundingRequiredInr)}</span>
                      </div>
                    </div>

                  </div>

                  {/* Card Bottom CTA */}
                  <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      Faculty Lead: <strong className="text-slate-700">{project.leadFacultyName.split(' ')[0]} {project.leadFacultyName.split(' ')[1]}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <Link href={`/projects/${project.id}`}>
                        <Button size="sm" variant="outline" className="text-xs">
                          Details
                        </Button>
                      </Link>
                      <Link href={`/projects/${project.id}/partner`}>
                        <Button size="sm" variant="saffron" className="text-xs font-bold shadow-sm">
                          Partner With Project
                        </Button>
                      </Link>
                    </div>
                  </div>

                </Card>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
