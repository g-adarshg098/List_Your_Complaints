'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { 
  Building2, 
  Handshake, 
  CheckSquare, 
  Square, 
  DollarSign, 
  GraduationCap, 
  FlaskConical, 
  Share2, 
  CheckCircle2, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  Send
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrencyINR } from '@/lib/utils';
import { PartnershipType } from '@/types';

export default function PartnershipRequestPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;
  const { 
    projects, 
    activePartner, 
    activeUser, 
    submitPartnershipRequest, 
    simulateUniversityAcceptance,
    setDemoStep
  } = useAppState();

  const project = projects.find(p => p.id === projectId) || projects[0];

  // Multi-type selection states (Default matching Section 22: Mentorship + CSR Funding + Pilot Testing)
  const [selectedTypes, setSelectedTypes] = useState<PartnershipType[]>([
    'Mentorship',
    'CSR Funding',
    'Pilot Testing'
  ]);

  // Form inputs
  const [fundingAmount, setFundingAmount] = useState<number>(500000);
  const [mentorName, setMentorName] = useState('Er. Arvind Kulkarni');
  const [mentorDesignation, setMentorDesignation] = useState('Principal IoT Systems Architect');
  const [mentorHours, setMentorHours] = useState(12);
  const [equipmentOffered, setEquipmentOffered] = useState('50-acre agri-tech testbed access, solar calibration rig, LoRaWAN base station');
  const [pilotFacility, setPilotFacility] = useState('Tata Agri Research Centre, Nashik Facility (Block C)');
  const [involvementScope, setInvolvementScope] = useState('Bi-weekly technical sprint reviews, joint sensor calibration trials, field telemetry logging');
  const [coverMessage, setCoverMessage] = useState('We are impressed by the team’s pragmatic approach to low-cost soil moisture telemetry. Our CSR team is keen to co-sponsor the pilot and mentor the students through commercial scaleup.');

  const [submittedRequestId, setSubmittedRequestId] = useState<string | null>(null);

  const toggleType = (type: PartnershipType) => {
    if (selectedTypes.includes(type)) {
      setSelectedTypes(selectedTypes.filter(t => t !== type));
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTypes.length === 0) {
      alert('Please select at least one partnership type.');
      return;
    }

    const newReqId = submitPartnershipRequest({
      projectId: project.id,
      partnerId: activePartner.id,
      partnershipTypes: selectedTypes,
      supportSummary: `Partnership proposal for ${project.title} spanning ${selectedTypes.join(', ')}.`,
      fundingCommittedInr: selectedTypes.includes('CSR Funding') ? fundingAmount : 0,
      technicalExpertiseOffered: [activePartner.industryDomain, 'IoT & Smart Sensors', 'Field Deployment'],
      mentorshipAvailabilityHoursMonth: selectedTypes.includes('Mentorship') ? mentorHours : 0,
      equipmentResourcesOffered: equipmentOffered,
      pilotFacilityDetails: pilotFacility,
      expectedInvolvementScope: involvementScope,
      coverMessage
    });

    setSubmittedRequestId(newReqId);
    setDemoStep(4); // Advance guided demo step
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      
      {/* Back Button */}
      <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 font-semibold">
        <ArrowLeft className="w-4 h-4" /> Back to Project Details
      </Link>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="saffron" className="text-xs uppercase font-extrabold">SIH Presentation Workflow</Badge>
          <span className="text-xs text-slate-500">Step 6-8: Partnership Proposal Submission</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Partner With: {project.title}
        </h1>
        <p className="text-xs text-slate-600">
          Propose formal corporate collaboration with <strong>{project.universityName}</strong>. Specify funding, mentor availability, testbed facilities, or IP commercialization interest.
        </p>
      </div>

      {submittedRequestId ? (
        /* Submission Success & Interactive University Review Simulator */
        <Card className="border-2 border-emerald-500 bg-emerald-50/40 p-8 space-y-6 text-center animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900">Partnership Request Submitted Successfully!</h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Your formal collaboration proposal has been routed to the <strong>University Collaboration Module</strong> for review by {project.leadFacultyName}.
            </p>
          </div>

          <div className="p-4 bg-white rounded-xl border border-emerald-200 max-w-md mx-auto text-left text-xs space-y-2">
            <div className="flex justify-between font-bold">
              <span className="text-slate-500">Status:</span>
              <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Pending University Review</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Organization:</span>
              <span className="font-semibold text-slate-900">{activePartner.organizationName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Committed CSR:</span>
              <span className="font-bold text-slate-900">{formatCurrencyINR(fundingAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Partnership Types:</span>
              <span className="font-semibold text-slate-900">{selectedTypes.join(', ')}</span>
            </div>
          </div>

          {/* SIH Hackathon Demo Accelerator Button */}
          <div className="p-5 bg-gradient-to-r from-slate-900 via-[#0A2540] to-indigo-950 rounded-xl text-white max-w-xl mx-auto space-y-3 shadow-lg">
            <div className="flex items-center justify-center gap-2 text-orange-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" /> SIH Hackathon Presentation Fast-Forward
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Click below to simulate {project.universityName} reviewing and accepting your proposal in real-time. This will instantiate the active workspace, milestones, and funding ledger.
            </p>
            <Button
              variant="saffron"
              onClick={() => {
                simulateUniversityAcceptance(submittedRequestId);
                setDemoStep(5);
                router.push('/partnerships');
              }}
              className="w-full font-extrabold text-xs shadow-md animate-pulse py-3"
            >
              Simulate University Acceptance 🎉 & Open Collaboration Hub &rarr;
            </Button>
          </div>

          <div className="flex justify-center gap-3">
            <Link href="/partnerships">
              <Button variant="outline" className="text-xs">Go to Partnerships Pipeline</Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="text-xs">Return to Dashboard</Button>
            </Link>
          </div>
        </Card>
      ) : (
        /* The Formal Request Form */
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* 1. Partnership Types Multi-Select */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">1. Select Partnership Modes</CardTitle>
              <CardDescription>Select all types of support your organization will provide to this university project.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { type: 'Mentorship' as PartnershipType, icon: <GraduationCap className="w-4 h-4 text-purple-600" />, desc: 'Technical & domain guidance' },
                  { type: 'CSR Funding' as PartnershipType, icon: <DollarSign className="w-4 h-4 text-emerald-600" />, desc: 'Sec 135 Schedule VII grants' },
                  { type: 'Equipment / Resources' as PartnershipType, icon: <FlaskConical className="w-4 h-4 text-blue-600" />, desc: 'Lab tools & hardware kits' },
                  { type: 'Pilot Testing' as PartnershipType, icon: <FlaskConical className="w-4 h-4 text-amber-600" />, desc: 'Field trials & facility access' },
                  { type: 'Technology Transfer' as PartnershipType, icon: <Share2 className="w-4 h-4 text-indigo-600" />, desc: 'Commercial IP licensing' },
                  { type: 'Commercialization' as PartnershipType, icon: <Building2 className="w-4 h-4 text-orange-600" />, desc: 'Joint venture / Spin-off' }
                ].map(({ type, icon, desc }) => {
                  const isChecked = selectedTypes.includes(type);
                  return (
                    <div
                      key={type}
                      onClick={() => toggleType(type)}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 select-none ${
                        isChecked
                          ? 'border-[#0A2540] bg-blue-50/50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="mt-0.5">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-[#0A2540]" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      <div className="flex-1 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          {icon}
                          <span>{type}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* 2. Dynamic Details Based on Selection */}
          
          {/* CSR Funding Input */}
          {selectedTypes.includes('CSR Funding') && (
            <Card className="border-l-4 border-l-emerald-600 animate-in fade-in duration-150">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-600" /> CSR Funding Commitment
                  </CardTitle>
                  <Badge variant="success" className="text-xs">Schedule VII Compliant</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Committed Amount (INR)</label>
                    <input
                      type="number"
                      value={fundingAmount}
                      onChange={(e) => setFundingAmount(Number(e.target.value))}
                      min={100000}
                      step={50000}
                      className="w-full p-2.5 text-sm font-bold border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0A2540]"
                    />
                    <p className="text-[11px] text-slate-500">Project Requested: {formatCurrencyINR(project.fundingRequiredInr)}</p>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Tranche Disbursement Model</label>
                    <select className="w-full p-2.5 text-xs border border-slate-300 rounded-lg bg-white">
                      <option>Milestone-Linked Tranches (40% - 40% - 20%)</option>
                      <option>Upfront 50% + 50% on Pilot Completion</option>
                      <option>Full Grant on MoU Execution</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Mentorship Input */}
          {selectedTypes.includes('Mentorship') && (
            <Card className="border-l-4 border-l-purple-600 animate-in fade-in duration-150">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-purple-600" /> Industry Mentorship Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1 sm:col-span-1">
                    <label className="font-semibold text-slate-700">Mentor Full Name</label>
                    <input
                      type="text"
                      value={mentorName}
                      onChange={(e) => setMentorName(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-1">
                    <label className="font-semibold text-slate-700">Designation</label>
                    <input
                      type="text"
                      value={mentorDesignation}
                      onChange={(e) => setMentorDesignation(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-1">
                    <label className="font-semibold text-slate-700">Monthly Commitment (Hours)</label>
                    <input
                      type="number"
                      value={mentorHours}
                      onChange={(e) => setMentorHours(Number(e.target.value))}
                      min={4}
                      max={40}
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Equipment & Pilot Testing Input */}
          {(selectedTypes.includes('Equipment / Resources') || selectedTypes.includes('Pilot Testing')) && (
            <Card className="border-l-4 border-l-blue-600 animate-in fade-in duration-150">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-blue-600" /> Equipment & Pilot Testbed Facility Support
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Equipment / Tools Offered</label>
                  <input
                    type="text"
                    value={equipmentOffered}
                    onChange={(e) => setEquipmentOffered(e.target.value)}
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Pilot Testbed Location & Scope</label>
                  <input
                    type="text"
                    value={pilotFacility}
                    onChange={(e) => setPilotFacility(e.target.value)}
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* 3. Cover Message & Scope */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">3. Proposal Note & Expected Involvement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Expected Involvement Scope</label>
                <input
                  type="text"
                  value={involvementScope}
                  onChange={(e) => setInvolvementScope(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Message to University Principal Investigator</label>
                <textarea
                  rows={4}
                  value={coverMessage}
                  onChange={(e) => setCoverMessage(e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-lg text-slate-600 text-[11px] leading-relaxed flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>By submitting, you agree to generate a bilateral MoU draft adhering to AICTE and MoE standard academia-industry collaboration guidelines.</span>
              </div>
            </CardContent>
          </Card>

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Link href={`/projects/${project.id}`}>
              <Button type="button" variant="outline">Cancel</Button>
            </Link>
            <Button type="submit" variant="saffron" size="lg" className="font-bold shadow-md">
              <Send className="w-4 h-4 mr-2" /> Submit Partnership Request
            </Button>
          </div>

        </form>
      )}

    </div>
  );
}
