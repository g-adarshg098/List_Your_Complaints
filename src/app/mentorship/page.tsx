'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  GraduationCap, 
  Sparkles, 
  Search, 
  Filter, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Building2, 
  User, 
  Plus, 
  ChevronRight 
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';

export default function MentorshipPage() {
  const { mentorships, projects, activePartner, offerMentorship } = useAppState();

  const [selectedExpertise, setSelectedExpertise] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj-smart-irrigation');
  const [mentorName, setMentorName] = useState('Dr. Rajesh Deshmukh');
  const [designation, setDesignation] = useState('VP - Technology & IoT Innovations');
  const [expertiseArea, setExpertiseArea] = useState('IoT & Smart Sensors');
  const [hours, setHours] = useState(8);

  const expertiseTags = [
    'All',
    'IoT',
    'Artificial Intelligence',
    'Embedded Systems',
    'Manufacturing',
    'Product Design',
    'Business Strategy',
    'Marketing',
    'Supply Chain',
    'Regulatory Compliance'
  ];

  const filteredMentorships = mentorships.filter(m => {
    if (selectedExpertise === 'All') return true;
    return m.requiredExpertise.some(e => e.toLowerCase().includes(selectedExpertise.toLowerCase()));
  });

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    offerMentorship({
      projectId: selectedProjectId,
      mentorName,
      designation,
      expertiseArea,
      hoursPerMonth: hours
    });
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A2540] via-indigo-900 to-[#173860] rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <Badge variant="saffron" className="text-xs uppercase font-extrabold">Industry Mentorship Network</Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">University Mentorship Matching</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Connect corporate domain experts, technical leads, and product architects directly with university student innovators to accelerate prototype engineering.
          </p>
        </div>

        <Button 
          variant="saffron" 
          onClick={() => setIsModalOpen(true)}
          className="font-bold text-xs shrink-0 shadow-md"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Offer Mentorship
        </Button>
      </div>

      {/* Expertise Filter Bar */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Filter by Industry Expertise Domain:</label>
        <div className="flex flex-wrap gap-2">
          {expertiseTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedExpertise(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedExpertise === tag
                  ? 'bg-[#0A2540] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Mentorship Opportunities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentorships.map((opp) => (
          <Card key={opp.id} className="flex flex-col justify-between hover:border-purple-300 transition-all border-slate-200">
            <div className="p-5 space-y-3">
              
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" /> {opp.universityName}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-600" />
                  {opp.matchScore}% Match
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 leading-snug">
                {opp.projectTitle}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {opp.description}
              </p>

              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Required Skills:</span>
                <div className="flex flex-wrap gap-1">
                  {opp.requiredExpertise.map((exp) => (
                    <span key={exp} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-medium border border-slate-200">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> ~{opp.estimatedHoursMonth} hrs/month
              </span>
              
              <Button
                size="sm"
                variant="saffron"
                onClick={() => {
                  setSelectedProjectId(opp.projectId);
                  setIsModalOpen(true);
                }}
                className="text-xs font-bold"
              >
                Offer Mentorship &rarr;
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Offer Mentorship Modal */}
      <Dialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Assign Corporate Industry Mentor"
        description="Share technical expertise & guide university research teams"
      >
        <form onSubmit={handleOfferSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Select University Project</label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full p-2.5 text-xs border border-slate-300 rounded-lg bg-white font-medium"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.universityName})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Mentor Full Name</label>
            <input
              type="text"
              value={mentorName}
              onChange={(e) => setMentorName(e.target.value)}
              required
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Designation / Role</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                required
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Monthly Hours Available</label>
              <input
                type="number"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                min={2}
                max={40}
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Primary Advisory Expertise</label>
            <input
              type="text"
              value={expertiseArea}
              onChange={(e) => setExpertiseArea(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="saffron" className="font-bold">Confirm Mentorship Assignment</Button>
          </div>
        </form>
      </Dialog>

    </div>
  );
}
