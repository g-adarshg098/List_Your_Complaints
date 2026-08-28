'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { 
  Handshake,
  Building2, 
  MapPin, 
  GraduationCap, 
  Sparkles, 
  DollarSign, 
  FlaskConical, 
  Share2, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  User, 
  Mail, 
  Award, 
  ChevronRight, 
  Calendar,
  Layers
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { formatCurrencyINR, formatDate } from '@/lib/utils';
import { calculateProjectMatch } from '@/lib/matching';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;
  const { projects, activePartner, commitCSRFunding, offerMentorship } = useAppState();

  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);
  const [fundingAmount, setFundingAmount] = useState<number>(500000);
  const [fundingPurpose, setFundingPurpose] = useState('Prototype Optimization and Field Pilot Deployment');

  const [isMentorModalOpen, setIsMentorModalOpen] = useState(false);
  const [mentorName, setMentorName] = useState('Dr. Rajesh Deshmukh');
  const [mentorDesignation, setMentorDesignation] = useState('Chief Technology Advisor');
  const [mentorExpertise, setMentorExpertise] = useState('IoT & Embedded Systems');
  const [mentorHours, setMentorHours] = useState(8);

  const project = projects.find(p => p.id === projectId) || projects[0];
  const match = calculateProjectMatch(activePartner, project);

  const stages = ['Ideation', 'Prototype', 'Testing', 'Pilot', 'Deployment'];
  const currentStageIndex = stages.indexOf(project.stage);

  const handleCommitFunding = (e: React.FormEvent) => {
    e.preventDefault();
    commitCSRFunding({
      projectId: project.id,
      amountInr: fundingAmount,
      purpose: fundingPurpose,
      fundingStage: 'Tranche 1 Allocation'
    });
    setIsFundingModalOpen(false);
  };

  const handleOfferMentorship = (e: React.FormEvent) => {
    e.preventDefault();
    offerMentorship({
      projectId: project.id,
      mentorName,
      designation: mentorDesignation,
      expertiseArea: mentorExpertise,
      hoursPerMonth: mentorHours
    });
    setIsMentorModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Dashboard</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/projects" className="hover:text-slate-900">Project Discovery</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-semibold truncate max-w-sm">{project.title}</span>
      </div>

      {/* Main Project Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-xs font-semibold">{project.problemDomain}</Badge>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                {match.totalScore}% Company Fit
              </span>
              <span className="text-xs text-slate-500 px-2 py-0.5 bg-slate-100 rounded">TRL {project.trlLevel}/9</span>
              {project.patentStatus !== 'NOT_FILED' && (
                <Badge variant="purple" className="text-xs">{project.patentStatus.replace('_', ' ')}</Badge>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-600">
              <span className="flex items-center gap-1.5 font-medium">
                <Building2 className="w-4 h-4 text-blue-600" /> {project.universityName}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" /> {project.location}
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-slate-400" /> {project.department}
              </span>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <Link href={`/projects/${project.id}/partner`} className="w-full">
              <Button variant="saffron" className="w-full font-bold shadow-md text-sm py-2.5">
                <Handshake className="w-4 h-4 mr-1.5" /> Partner With This Project
              </Button>
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsMentorModalOpen(true)} className="text-xs">
                <GraduationCap className="w-3.5 h-3.5 mr-1" /> Offer Mentorship
              </Button>
              <Button variant="outline" size="sm" onClick={() => setIsFundingModalOpen(true)} className="text-xs">
                <DollarSign className="w-3.5 h-3.5 mr-1" /> Commit CSR
              </Button>
            </div>
          </div>
        </div>

        {/* 5-Stage Project Lifecycle Progress Bar */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>Project Lifecycle Progression</span>
            <span className="text-blue-600 font-bold">Current Stage: {project.stage}</span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {stages.map((st, idx) => {
              const isPast = idx < currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              return (
                <div key={st} className="space-y-1.5">
                  <div 
                    className={`h-2.5 rounded-full transition-all ${
                      isPast
                        ? 'bg-emerald-500'
                        : isCurrent
                        ? 'bg-[#0A2540] ring-2 ring-blue-300 animate-pulse'
                        : 'bg-slate-200'
                    }`}
                  />
                  <div className="text-center">
                    <p className={`text-[11px] font-bold ${isCurrent ? 'text-slate-900' : 'text-slate-500'}`}>
                      {st}
                    </p>
                    <span className="text-[9px] text-slate-400">
                      {isPast ? 'Completed' : isCurrent ? 'Active Now' : 'Upcoming'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Grid: Overview, Requirements, Team */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Problem & Proposed Solution */}
        <div className="lg:col-span-2 space-y-6">
          
          <Card>
            <CardHeader>
              <CardTitle>Problem Statement & Societal Challenge</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>{project.problemStatement}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Proposed Technical Solution & Architecture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>{project.proposedSolution}</p>
              
              <div>
                <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">Technologies & Protocols Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologiesUsed.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg border border-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Academic Team & Faculty Mentor */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>University Innovators & Academic Team</CardTitle>
                <Badge variant="outline" className="text-[10px]">{project.teamMembers.length} Members</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.teamMembers.map((member, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-slate-900">{member.name}</h4>
                          <p className="text-[11px] text-slate-500">{member.role}</p>
                        </div>
                      </div>
                      <Badge variant={member.type === 'Faculty' ? 'purple' : 'default'} className="text-[9px]">
                        {member.type}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {member.skills.map((sk) => (
                        <span key={sk} className="text-[9px] font-medium bg-white text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Column: Industry Requirements & Support Match */}
        <div className="space-y-6">
          
          <Card className="border-t-4 border-t-orange-500">
            <CardHeader>
              <CardTitle className="text-base">What This Project Needs from Industry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              
              <div className="p-3 bg-orange-50/50 rounded-lg border border-orange-100 space-y-1">
                <span className="text-[10px] font-bold text-orange-800 uppercase">Estimated Funding Required</span>
                <p className="text-xl font-extrabold text-slate-900">{formatCurrencyINR(project.fundingRequiredInr)}</p>
                <p className="text-[10px] text-slate-500">Eligible for CSR Section 135 & 80G tax exemption grant</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Required Partnership Modes:</h4>
                <div className="space-y-1.5">
                  {project.requiredSupportTypes.map((type) => (
                    <div key={type} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200/60 font-semibold text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Key Mentorship Areas Sought:</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Low-power hardware sleep modes, PCB design for industrial temperature ranges, and LoRaWAN gateway range extension in rural terrains.
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Pilot Testing Facility Needs:</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Access to a 20-50 acre agricultural field or commercial greenhouse with solar exposure for continuous 60-day telemetry logging.
                </p>
              </div>

              <Link href={`/projects/${project.id}/partner`} className="block w-full pt-2">
                <Button variant="saffron" className="w-full font-bold shadow-md">
                  Submit Collaboration Proposal &rarr;
                </Button>
              </Link>

            </CardContent>
          </Card>

          {/* Upstream & Downstream Integration Status */}
          <div className="p-4 bg-slate-900 text-white rounded-xl space-y-3 text-xs">
            <div className="flex items-center gap-2 font-bold text-orange-400">
              <Layers className="w-4 h-4" /> Upstream Integration Verified
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              This project proposal was sourced directly from the <strong>University Collaboration Module</strong> and vetted through institutional ethics & technical review.
            </p>
            <div className="text-[10px] text-slate-400 border-t border-slate-800 pt-2 flex justify-between">
              <span>Proposal ID: {project.id}</span>
              <span>Submitted: {formatDate(project.createdAt)}</span>
            </div>
          </div>

        </div>

      </div>

      {/* Commit CSR Funding Quick Modal */}
      <Dialog
        isOpen={isFundingModalOpen}
        onClose={() => setIsFundingModalOpen(false)}
        title={`Commit Prototype CSR Funding: ${project.title}`}
        description="Allocate corporate CSR grant funds under Section 135 Schedule VII"
      >
        <form onSubmit={handleCommitFunding} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Committed Amount (INR)</label>
            <input
              type="number"
              value={fundingAmount}
              onChange={(e) => setFundingAmount(Number(e.target.value))}
              min={50000}
              step={25000}
              className="w-full p-2.5 text-sm border border-slate-300 rounded-lg font-bold"
            />
            <p className="text-[11px] text-slate-500">Unallocated CSR Budget: {formatCurrencyINR(activePartner.annualCsrBudgetInr - activePartner.allocatedCsrBudgetInr)}</p>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Funding Purpose & Stage</label>
            <textarea
              rows={2}
              value={fundingPurpose}
              onChange={(e) => setFundingPurpose(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg text-[11px]">
            ✓ Prototype funding commitment recorded for SIH Hackathon evaluation.
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button type="button" variant="outline" onClick={() => setIsFundingModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="green" className="font-bold">Confirm CSR Commitment</Button>
          </div>
        </form>
      </Dialog>

      {/* Offer Mentorship Quick Modal */}
      <Dialog
        isOpen={isMentorModalOpen}
        onClose={() => setIsMentorModalOpen(false)}
        title={`Assign Industry Mentor: ${project.title}`}
        description="Provide direct corporate technical & commercialization guidance"
      >
        <form onSubmit={handleOfferMentorship} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Industry Mentor Full Name</label>
            <input
              type="text"
              value={mentorName}
              onChange={(e) => setMentorName(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Designation</label>
              <input
                type="text"
                value={mentorDesignation}
                onChange={(e) => setMentorDesignation(e.target.value)}
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Hours per Month</label>
              <input
                type="number"
                value={mentorHours}
                onChange={(e) => setMentorHours(Number(e.target.value))}
                min={2}
                max={40}
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Technical Expertise Domain</label>
            <input
              type="text"
              value={mentorExpertise}
              onChange={(e) => setMentorExpertise(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button type="button" variant="outline" onClick={() => setIsMentorModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="default" className="font-bold">Assign Mentor</Button>
          </div>
        </form>
      </Dialog>

    </div>
  );
}
