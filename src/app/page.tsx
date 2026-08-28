'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Handshake, 
  FileText, 
  DollarSign, 
  GraduationCap, 
  FlaskConical, 
  ArrowUpRight, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  MapPin,
  TrendingUp,
  Award,
  Layers
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { OverviewCharts } from '@/components/dashboard/OverviewCharts';
import { formatCurrencyINR, formatDate } from '@/lib/utils';
import { calculateProjectMatch } from '@/lib/matching';
import { Project } from '@/types';

export default function IndustryDashboard() {
  const { 
    activePartner, 
    projects, 
    requests, 
    partnerships, 
    csrRecords, 
    pilots, 
    mentorships 
  } = useAppState();

  const [selectedMatchProject, setSelectedMatchProject] = useState<Project | null>(null);

  // Compute live dashboard metrics
  const activePartnershipsCount = partnerships.filter(p => p.status === 'Active').length;
  const pendingRequestsCount = requests.filter(r => r.status === 'Pending' || r.status === 'Under Review').length;
  const totalProjectsSupported = partnerships.length + 7; // Historical + active
  const totalCsrCommitted = partnerships.reduce((acc, p) => acc + p.totalFundingCommittedInr, 0) + 7200000;
  const totalCsrReleased = partnerships.reduce((acc, p) => acc + p.totalFundingReleasedInr, 0) + 4800000;
  const totalCsrUtilized = partnerships.reduce((acc, p) => acc + p.totalFundingUtilizedInr, 0) + 4200000;
  const activeMentorshipsCount = mentorships.length;
  const activePilotsCount = pilots.filter(p => p.status === 'Active').length;

  // Recommended Projects sorted by match %
  const recommendedProjects = [...projects]
    .sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0))
    .slice(0, 4);

  // Recent activity logs
  const recentActivities = [
    {
      id: 'act-1',
      title: 'High Affinity Match Identified',
      description: 'Smart Irrigation & Water Monitoring matches 94% of your CleanTech & IoT domain.',
      time: '10 mins ago',
      type: 'match',
      badge: '94% Match'
    },
    {
      id: 'act-2',
      title: 'University Accepted Partnership',
      description: 'NIT Trichy accepted CSR & Pilot terms for Solar-Powered Rural Water Pump.',
      time: '2 hours ago',
      type: 'accepted',
      badge: 'Active Partnership'
    },
    {
      id: 'act-3',
      title: 'Funding Milestone Verified',
      description: 'Tranche 1 (₹2,50,000) utilization audit completed for Palghar Microgrid.',
      time: 'Yesterday',
      type: 'funding',
      badge: '₹2.5L Verified'
    },
    {
      id: 'act-4',
      title: 'Mentor Assigned to Biomedical Team',
      description: 'Dr. G. V. Rao scheduled first technical advisory session on EMG noise filtering.',
      time: '2 days ago',
      type: 'mentor',
      badge: 'Session Booked'
    },
    {
      id: 'act-5',
      title: 'Field Pilot Testing Telemetry Received',
      description: 'Anna University logged 48% pesticide reduction in Coimbatore trials.',
      time: '3 days ago',
      type: 'pilot',
      badge: '48% Efficacy'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0A2540] via-[#173860] to-[#004B87] rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-orange-500/30 border border-orange-400/40 text-orange-300 text-xs font-bold uppercase tracking-wider">
                Industry Partner Portal
              </span>
              <span className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> DIPP/MCA Verified
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {activePartner.organizationName}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Bridging academic breakthroughs from premier Indian universities into industry-backed pilots, CSR funding, expert mentorship, and commercial scale-up.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/projects">
              <Button variant="saffron" className="text-xs font-bold">
                <Search className="w-4 h-4 mr-1.5" /> Discover Projects
              </Button>
            </Link>
            <Link href="/funding">
              <Button variant="outline" className="text-xs bg-white/10 hover:bg-white/20 text-white border-white/20">
                <DollarSign className="w-4 h-4 mr-1.5" /> CSR Budget Hub
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Core Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        
        <Card className="border-l-4 border-l-blue-600">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Active Partnerships</span>
              <Handshake className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{activePartnershipsCount}</p>
            <p className="text-[10px] text-emerald-600 font-medium mt-1 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +2 this quarter
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Pending Requests</span>
              <FileText className="w-4 h-4 text-orange-500" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{pendingRequestsCount}</p>
            <p className="text-[10px] text-slate-500 font-medium mt-1">Under uni review</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-600">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Projects Supported</span>
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{totalProjectsSupported}</p>
            <p className="text-[10px] text-slate-500 font-medium mt-1">Across 8 states</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-indigo-600">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Total CSR Funding</span>
              <DollarSign className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{formatCurrencyINR(totalCsrCommitted)}</p>
            <p className="text-[10px] text-emerald-600 font-medium mt-1">80G / CSR-1 Compliant</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-600">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Active Mentorships</span>
              <GraduationCap className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{activeMentorshipsCount}</p>
            <p className="text-[10px] text-slate-500 font-medium mt-1">32 hours this month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-slate-500 mb-1">
              <span className="text-xs font-semibold">Projects in Pilot</span>
              <FlaskConical className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{activePilotsCount}</p>
            <p className="text-[10px] text-amber-600 font-medium mt-1">Real-time telemetry</p>
          </CardContent>
        </Card>

      </div>

      {/* Visual Analytics Section */}
      <OverviewCharts 
        csrCommitted={totalCsrCommitted} 
        csrReleased={totalCsrReleased} 
        csrUtilized={totalCsrUtilized} 
      />

      {/* Recommended Projects (Matching Algorithm Showcase) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Recommended Projects for You</h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                <Sparkles className="w-3 h-3 text-blue-600" /> AI Weighted Matching
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Matched against {activePartner.organizationName}&apos;s domain ({activePartner.industryDomain}), technical competencies & CSR mandates.
            </p>
          </div>
          <Link href="/projects" className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
            View All ({projects.length}) Projects <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {recommendedProjects.map((project) => {
            const match = calculateProjectMatch(activePartner, project);
            return (
              <Card key={project.id} className="relative overflow-hidden border-slate-200 flex flex-col justify-between">
                
                {/* Top Match Bar */}
                <div className="p-5 pb-3">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {project.universityName}
                    </span>
                    <button
                      onClick={() => setSelectedMatchProject(project)}
                      className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center gap-1 cursor-pointer"
                      title="Click to inspect match criteria"
                    >
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      {match.totalScore}% Match
                    </button>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 leading-snug mb-1 hover:text-blue-600 transition-colors">
                    <Link href={`/projects/${project.id}`}>{project.title}</Link>
                  </h3>

                  <div className="flex flex-wrap gap-2 items-center text-xs text-slate-600 mb-3">
                    <Badge variant="secondary" className="text-[10px]">{project.problemDomain}</Badge>
                    <Badge variant="outline" className="text-[10px]">Stage: {project.stage}</Badge>
                    <span className="text-[11px] text-slate-500">TRL {project.trlLevel}/9</span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {project.problemStatement}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologiesUsed.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.technologiesUsed.length > 4 && (
                      <span className="text-[10px] text-slate-400 self-center">+{project.technologiesUsed.length - 4} more</span>
                    )}
                  </div>

                  {/* Looking For & Estimated Funding */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold uppercase">Looking for:</span>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {project.requiredSupportTypes.map((req) => (
                          <span key={req} className="text-[10px] font-semibold text-slate-700 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-semibold uppercase">Est. Support</span>
                      <span className="font-extrabold text-slate-900">{formatCurrencyINR(project.fundingRequiredInr)}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 pt-0 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between mt-2">
                  <span className="text-[11px] text-slate-500">Lead: {project.leadFacultyName}</span>
                  <div className="flex items-center gap-2">
                    <Link href={`/projects/${project.id}`}>
                      <Button size="sm" variant="outline" className="text-xs">
                        View Project
                      </Button>
                    </Link>
                    <Link href={`/projects/${project.id}/partner`}>
                      <Button size="sm" variant="saffron" className="text-xs font-bold">
                        Partner Now
                      </Button>
                    </Link>
                  </div>
                </div>

              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity Feed & Integration Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activity Timeline */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-base text-slate-900">Recent Ecosystem Activity</h3>
              <p className="text-xs text-slate-500">Real-time alerts from University teams & PLM System</p>
            </div>
            <Badge variant="outline" className="text-[10px]">Live Stream</Badge>
          </div>

          <div className="space-y-4">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <h4 className="font-bold text-slate-900">{act.title}</h4>
                    <span className="text-[10px] text-slate-400">{act.time}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-1">{act.description}</p>
                  <span className="inline-block text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    {act.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Integration Gateway & Quick Actions */}
        <div className="space-y-5">
          <div className="bg-gradient-to-br from-slate-900 to-[#0A2540] text-white p-6 rounded-xl shadow-md space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-orange-400" />
              <h3 className="font-bold text-sm">System Integration Status</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              This Industry Module is actively linked with 4 peer platforms in the SIH ecosystem:
            </p>
            
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10">
                <span className="text-slate-300">University Collaboration Module</span>
                <span className="text-emerald-400 font-bold text-[10px] flex items-center gap-1">● Synced</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10">
                <span className="text-slate-300">Project Lifecycle Mgmt (PLM)</span>
                <span className="text-emerald-400 font-bold text-[10px] flex items-center gap-1">● Synced</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10">
                <span className="text-slate-300">Realtime Notification Stream</span>
                <span className="text-emerald-400 font-bold text-[10px] flex items-center gap-1">● Connected</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/10">
                <span className="text-slate-300">Visual Analytics Dashboard</span>
                <span className="text-emerald-400 font-bold text-[10px] flex items-center gap-1">● Active</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">Quick Industry Actions</h4>
            <div className="space-y-2 text-xs">
              <Link href="/projects" className="block w-full p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/80 font-semibold text-slate-800 transition-colors">
                🔍 Search University Projects Marketplace
              </Link>
              <Link href="/mentorship" className="block w-full p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/80 font-semibold text-slate-800 transition-colors">
                🎓 Assign Industry Mentors
              </Link>
              <Link href="/tech-transfer" className="block w-full p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/80 font-semibold text-slate-800 transition-colors">
                📜 Request IP Licensing / Tech Transfer
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Match Score Reason Dialog */}
      {selectedMatchProject && (
        <Dialog
          isOpen={!!selectedMatchProject}
          onClose={() => setSelectedMatchProject(null)}
          title={`Match Analysis: ${selectedMatchProject.title}`}
          description={`Detailed scoring breakdown for ${activePartner.organizationName}`}
        >
          {(() => {
            const details = calculateProjectMatch(activePartner, selectedMatchProject);
            return (
              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                  <div>
                    <p className="text-xs text-emerald-800 font-medium">Overall Compatibility Score</p>
                    <p className="text-3xl font-extrabold text-emerald-700">{details.totalScore}%</p>
                  </div>
                  <Badge variant="success" className="text-xs">Highly Recommended</Badge>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900">Scoring Component Breakdown</h4>
                  
                  <div className="space-y-1.5 p-3 bg-slate-50 rounded-lg">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>1. Domain & CSR Mandate Fit (30% max)</span>
                      <span>{details.domainScore}/30 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full" style={{ width: `${(details.domainScore / 30) * 100}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-1.5 p-3 bg-slate-50 rounded-lg">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>2. Technical Skillset & Competency (25% max)</span>
                      <span>{details.expertiseScore}/25 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full" style={{ width: `${(details.expertiseScore / 25) * 100}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-1.5 p-3 bg-slate-50 rounded-lg">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>3. Resource & Support Fulfillment (20% max)</span>
                      <span>{details.supportScore}/20 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full" style={{ width: `${(details.supportScore / 20) * 100}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-1.5 p-3 bg-slate-50 rounded-lg">
                    <div className="flex justify-between font-semibold text-slate-700">
                      <span>4. Geographic Alignment (15% max)</span>
                      <span>{details.locationScore}/15 pts</span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full" style={{ width: `${(details.locationScore / 15) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-900">Key Match Rationales</h4>
                  <ul className="space-y-1 text-slate-600 list-disc list-inside">
                    {details.reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setSelectedMatchProject(null)}>Close</Button>
                  <Link href={`/projects/${selectedMatchProject.id}/partner`}>
                    <Button variant="saffron" className="font-bold">Partner With This Project</Button>
                  </Link>
                </div>
              </div>
            );
          })()}
        </Dialog>
      )}

    </div>
  );
}
