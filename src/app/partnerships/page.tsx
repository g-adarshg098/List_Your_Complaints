'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Handshake, 
  Search, 
  Filter, 
  Building2, 
  MapPin, 
  Calendar, 
  DollarSign, 
  GraduationCap, 
  FlaskConical, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileText,
  Sparkles
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { formatCurrencyINR, formatDate } from '@/lib/utils';
import { PartnershipStatus } from '@/types';

export default function PartnershipsPage() {
  const { partnerships, requests, simulateUniversityAcceptance } = useAppState();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Counts
  const activeCount = partnerships.filter(p => p.status === 'Active').length;
  const pendingCount = requests.filter(r => r.status === 'Pending' || r.status === 'Under Review').length;
  const acceptedCount = requests.filter(r => r.status === 'Accepted').length;

  const tabs = [
    { id: 'all', label: 'All Collaborations', count: partnerships.length + requests.length },
    { id: 'active', label: 'Active Partnerships', count: activeCount },
    { id: 'pending', label: 'Pending / Under Review', count: pendingCount },
    { id: 'accepted', label: 'Accepted Requests', count: acceptedCount },
    { id: 'completed', label: 'Completed' },
  ];

  // Combined list for display
  const combinedList = [
    ...partnerships.map(p => ({
      type: 'partnership' as const,
      id: p.id,
      partnershipId: p.id,
      projectId: p.projectId,
      title: p.project.title,
      universityName: p.project.universityName,
      status: p.status,
      partnershipTypes: p.partnershipTypes,
      fundingCommitted: p.totalFundingCommittedInr,
      fundingUtilized: p.totalFundingUtilizedInr,
      mentorName: p.leadMentorName,
      currentMilestone: p.currentMilestone,
      pilotStatus: p.pilotStatus,
      startDate: p.startDate,
      industryContact: p.leadMentorName
    })),
    ...requests.filter(r => !partnerships.some(p => p.requestId === r.id)).map(r => ({
      type: 'request' as const,
      id: r.id,
      partnershipId: null,
      projectId: r.projectId,
      title: r.projectId === 'proj-smart-irrigation' ? 'Smart Irrigation and Water Monitoring' : 'University Collaborative Innovation',
      universityName: r.projectId === 'proj-smart-irrigation' ? 'ABC University / IIT Bombay' : 'University Partner',
      status: r.status as PartnershipStatus,
      partnershipTypes: r.partnershipTypes,
      fundingCommitted: r.fundingCommittedInr,
      fundingUtilized: 0,
      mentorName: 'Under Review',
      currentMilestone: 'MoU Agreement Preparation',
      pilotStatus: 'Planning' as const,
      startDate: r.submittedAt.split('T')[0],
      industryContact: 'CSR Committee'
    }))
  ];

  const filteredItems = combinedList.filter(item => {
    // Search
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.universityName.toLowerCase().includes(searchQuery.toLowerCase());

    // Tab
    if (activeTab === 'active') return matchesSearch && item.status === 'Active';
    if (activeTab === 'pending') return matchesSearch && (item.status === 'Pending' || item.status === 'Under Review');
    if (activeTab === 'accepted') return matchesSearch && item.status === 'Accepted';
    if (activeTab === 'completed') return matchesSearch && item.status === 'Completed';
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Industry-Academia Partnerships</h1>
          <p className="text-xs text-slate-500 mt-1">
            Track active bilateral collaboration agreements, CSR funding milestones, assigned mentors, and field pilot trials.
          </p>
        </div>

        <Link href="/projects">
          <Button variant="saffron" size="sm" className="font-bold text-xs">
            + Explore More Projects
          </Button>
        </Link>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        
        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search partnerships..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2540] bg-white"
          />
        </div>
      </div>

      {/* Partnerships Grid / List */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
            <Handshake className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-base font-bold text-slate-800">No partnerships found in this category.</p>
            <p className="text-xs text-slate-500">Submit collaboration proposals from the Project Discovery catalog.</p>
            <Link href="/projects">
              <Button size="sm" variant="outline" className="text-xs mt-2">
                Browse Projects Catalog
              </Button>
            </Link>
          </div>
        ) : (
          filteredItems.map((item) => {
            const statusVariants: Record<string, 'success' | 'warning' | 'purple' | 'default' | 'danger'> = {
              'Active': 'success',
              'Pending': 'warning',
              'Under Review': 'purple',
              'Accepted': 'success',
              'Completed': 'default',
              'Rejected': 'danger'
            };

            return (
              <Card key={item.id} className="p-5 hover:border-blue-300 transition-all border-slate-200">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  
                  {/* Left: Info */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={statusVariants[item.status] || 'default'} className="text-xs font-semibold">
                        {item.status}
                      </Badge>
                      <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" /> {item.universityName}
                      </span>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Start: {formatDate(item.startDate)}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-slate-900 leading-snug">
                      {item.title}
                    </h3>

                    {/* Partnership Modes */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.partnershipTypes.map((type) => (
                        <span key={type} className="text-[10px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Middle: Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs shrink-0">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">CSR Committed</span>
                      <span className="font-extrabold text-slate-900">{formatCurrencyINR(item.fundingCommitted)}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Utilized</span>
                      <span className="font-extrabold text-emerald-700">{formatCurrencyINR(item.fundingUtilized)}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Lead Mentor</span>
                      <span className="font-semibold text-slate-800 truncate block max-w-[110px]">{item.mentorName}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Pilot Status</span>
                      <span className="font-semibold text-blue-700">{item.pilotStatus}</span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex sm:flex-col items-center justify-end gap-2 shrink-0">
                    {item.type === 'partnership' ? (
                      <Link href={`/partnerships/${item.partnershipId}`}>
                        <Button variant="default" size="sm" className="text-xs font-bold w-full">
                          View Partnership &rarr;
                        </Button>
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2">
                        {item.status === 'Pending' && (
                          <Button
                            variant="saffron"
                            size="sm"
                            onClick={() => simulateUniversityAcceptance(item.id)}
                            className="text-xs font-bold"
                            title="Simulate University Acceptance"
                          >
                            <Sparkles className="w-3 h-3 mr-1" /> Simulate Acceptance
                          </Button>
                        )}
                        <Link href={`/projects/${item.projectId}`}>
                          <Button variant="outline" size="sm" className="text-xs">
                            View Proposal
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>

                </div>

                {/* Bottom milestone bar if active */}
                {item.type === 'partnership' && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Current Milestone: <strong className="text-slate-700">{item.currentMilestone}</strong>
                    </span>
                    <Link href={`/partnerships/${item.partnershipId}`} className="text-blue-600 hover:underline font-semibold text-[11px]">
                      Open PLM Milestones & Document Vault
                    </Link>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

    </div>
  );
}
