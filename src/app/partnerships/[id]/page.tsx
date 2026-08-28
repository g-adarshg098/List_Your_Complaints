'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  Handshake, 
  Building2, 
  MapPin, 
  Calendar, 
  DollarSign, 
  GraduationCap, 
  FlaskConical, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Upload, 
  Download, 
  Plus, 
  ShieldCheck, 
  ChevronRight, 
  Video, 
  ExternalLink,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { Progress } from '@/components/ui/Progress';
import { formatCurrencyINR, formatDate } from '@/lib/utils';
import { Milestone } from '@/types';

export default function PartnershipDetailPage() {
  const params = useParams();
  const partnershipId = params?.id as string;
  const { 
    partnerships, 
    activePartner, 
    documents, 
    uploadDocument, 
    updateMilestoneStatus 
  } = useAppState();

  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docType, setDocType] = useState<any>('MoU Agreement');
  const [docFileName, setDocFileName] = useState('');

  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [sessionDate, setSessionDate] = useState('2026-09-05T14:30');
  const [sessionTopic, setSessionTopic] = useState('Milestone 2 Hardware Sensor Integration & LoRa Range Review');

  const partnership = partnerships.find(p => p.id === partnershipId) || partnerships[0];

  // Financial calculations matching Section 9 requirement
  const committed = partnership.totalFundingCommittedInr;
  const released = partnership.totalFundingReleasedInr;
  const utilized = partnership.totalFundingUtilizedInr;
  const remaining = committed - released;

  // Filter documents
  const partnerDocs = documents.filter(d => d.partnershipId === partnership.id || d.partnershipId === 'part-001');

  const handleUploadDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle) return;
    uploadDocument({
      partnershipId: partnership.id,
      title: docTitle,
      documentType: docType,
      fileName: docFileName || `${docTitle.replace(/\s+/g, '_')}.pdf`,
      fileSizeKb: 1240,
      uploadedBy: `${activePartner.organizationName} Legal Cell`
    });
    setIsDocModalOpen(false);
    setDocTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Dashboard</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/partnerships" className="hover:text-slate-900">Partnerships</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-semibold truncate max-w-sm">{partnership.project.title}</span>
      </div>

      {/* Header Banner: Company + University + Project */}
      <div className="bg-gradient-to-r from-[#0A2540] via-[#173860] to-[#004B87] rounded-2xl p-6 sm:p-8 text-white shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="saffron" className="text-xs uppercase font-extrabold">Active Collaborative Workspace</Badge>
            <span className="text-xs text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Bilateral MoU Signed
            </span>
          </div>

          <div className="text-xs text-slate-300">
            Agreement ID: <strong>{partnership.id}</strong> • MoU Date: {formatDate(partnership.mouSignedDate || partnership.startDate)}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-2">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
              {partnership.project.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200">
              <span className="flex items-center gap-1.5 font-bold">
                <Building2 className="w-4 h-4 text-orange-400" /> {partnership.partner.organizationName}
              </span>
              <span>&times;</span>
              <span className="flex items-center gap-1.5 font-bold">
                <GraduationCap className="w-4 h-4 text-emerald-400" /> {partnership.project.universityName}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {partnership.partnershipTypes.map((type) => (
              <span key={type} className="px-3 py-1 bg-white/10 text-white rounded-lg text-xs font-semibold border border-white/20">
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Financial Metric Cards (Section 9 Example: Committed, Released, Utilized, Remaining) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <Card className="border-l-4 border-l-slate-900">
          <CardContent className="p-4">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Total Committed</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{formatCurrencyINR(committed)}</p>
            <p className="text-[10px] text-slate-500 mt-1">Under CSR Grant Agreement</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-600">
          <CardContent className="p-4">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Funds Released</span>
            <p className="text-2xl font-extrabold text-blue-700 mt-1">{formatCurrencyINR(released)}</p>
            <p className="text-[10px] text-slate-500 mt-1">{((released / (committed || 1)) * 100).toFixed(0)}% of total grant</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-600">
          <CardContent className="p-4">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Funds Utilized</span>
            <p className="text-2xl font-extrabold text-emerald-700 mt-1">{formatCurrencyINR(utilized)}</p>
            <p className="text-[10px] text-slate-500 mt-1">Verified with lab invoices</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Remaining Balance</span>
            <p className="text-2xl font-extrabold text-orange-600 mt-1">{formatCurrencyINR(remaining)}</p>
            <p className="text-[10px] text-slate-500 mt-1">Reserved for Pilot Tranche 3</p>
          </CardContent>
        </Card>

      </div>

      {/* Grid: Milestones & PLM, Mentorship & Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Partnership Milestones (PLM Integration) */}
        <div className="lg:col-span-2 space-y-6">
          
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-600" /> Partnership Milestones & PLM Sync
                  </CardTitle>
                  <CardDescription>
                    Tracked directly in the Project Lifecycle Management System for tranche sign-offs.
                  </CardDescription>
                </div>
                <Badge variant="outline" className="text-[10px] text-emerald-700 bg-emerald-50">PLM Connected</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {partnership.milestones.length === 0 ? (
                <p className="text-xs text-slate-500">Milestones are being structured by the academic PI.</p>
              ) : (
                partnership.milestones.map((ms) => (
                  <div 
                    key={ms.id}
                    className={`p-4 rounded-xl border transition-all ${
                      ms.status === 'Completed'
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : ms.status === 'In Progress'
                        ? 'bg-blue-50/40 border-blue-200 ring-1 ring-blue-300'
                        : 'bg-slate-50/70 border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{ms.title}</span>
                          <Badge 
                            variant={ms.status === 'Completed' ? 'success' : ms.status === 'In Progress' ? 'blue' : 'secondary'}
                            className="text-[10px]"
                          >
                            {ms.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{ms.description}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">Tranche Amount</span>
                        <span className="font-extrabold text-slate-900 text-xs">{formatCurrencyINR(ms.fundingTrancheInr)}</span>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-slate-400 font-semibold">Deliverables:</span>
                        {ms.deliverables.map((deliv) => (
                          <span key={deliv} className="px-2 py-0.5 rounded bg-white text-slate-700 text-[10px] font-medium border border-slate-200">
                            {deliv}
                          </span>
                        ))}
                      </div>

                      {/* Milestone State Actions */}
                      <div className="flex items-center gap-2">
                        {ms.status !== 'Completed' && (
                          <Button
                            size="sm"
                            variant="green"
                            onClick={() => updateMilestoneStatus(partnership.id, ms.id, 'Completed')}
                            className="text-[11px] h-7 px-2.5 font-bold"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Sign-off Milestone
                          </Button>
                        )}
                        {ms.status === 'Completed' && (
                          <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Industry Verified
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Documents & Vault Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="w-5 h-5 text-slate-700" /> Documents & Legal Vault
                  </CardTitle>
                  <CardDescription>Securely stored via Supabase Storage</CardDescription>
                </div>
                <Button size="sm" variant="outline" onClick={() => setIsDocModalOpen(true)} className="text-xs">
                  <Upload className="w-3.5 h-3.5 mr-1" /> Upload Document
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-slate-100">
                {partnerDocs.map((doc) => (
                  <div key={doc.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-[10px]">
                        PDF
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{doc.title}</h4>
                        <p className="text-[10px] text-slate-400">
                          {doc.documentType} • {doc.fileSizeKb} KB • Uploaded by {doc.uploadedBy}
                        </p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => alert(`Downloading ${doc.fileName} from Supabase Storage Vault...`)}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors flex items-center gap-1 text-[11px] font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Col: Industry Mentor & Pilot Testing Status */}
        <div className="space-y-6">
          
          {/* Assigned Mentor Card */}
          <Card className="border-t-4 border-t-purple-600">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-purple-600" /> Assigned Industry Mentor
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="flex items-center gap-3 p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                <div className="w-11 h-11 rounded-full bg-purple-200 text-purple-800 flex items-center justify-center font-bold text-sm">
                  {partnership.leadMentorName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{partnership.leadMentorName}</h4>
                  <p className="text-[11px] text-slate-600">{partnership.leadMentorDesignation}</p>
                  <p className="text-[10px] text-purple-700 font-semibold">{partnership.leadMentorExpertise}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider">Upcoming Mentoring Sessions:</h5>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">Sprint 4 Hardware Review</span>
                    <Badge variant="purple" className="text-[9px]">Google Meet</Badge>
                  </div>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Scheduled: Friday, 3:30 PM IST (45 mins)
                  </p>
                  <a 
                    href="https://meet.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-blue-600 font-bold hover:underline"
                  >
                    <Video className="w-3.5 h-3.5" /> Join Mentorship Video Room
                  </a>
                </div>
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsSessionModalOpen(true)}
                className="w-full text-xs font-semibold"
              >
                + Schedule Advisory Session
              </Button>
            </CardContent>
          </Card>

          {/* Pilot Testing Status */}
          <Card className="border-t-4 border-t-amber-500">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-amber-500" /> Pilot Testing & Field Trial
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Current Phase:</span>
                <Badge variant="warning" className="text-[10px]">{partnership.pilotStatus}</Badge>
              </div>

              <div className="p-3 bg-amber-50/50 rounded-lg border border-amber-100 space-y-1">
                <span className="text-[10px] text-amber-800 uppercase font-bold block">Facility Location</span>
                <p className="font-semibold text-slate-900">Tata Sustainability Model Farm (Nashik/Palghar)</p>
                <p className="text-[10px] text-slate-500">Continuous 45-day telemetry collection active.</p>
              </div>

              <Link href="/pilots" className="block w-full pt-1">
                <Button variant="outline" size="sm" className="w-full text-xs font-bold">
                  View Real-time Sensor Telemetry &rarr;
                </Button>
              </Link>
            </CardContent>
          </Card>

        </div>

      </div>

      {/* Upload Document Modal */}
      <Dialog
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
        title="Upload Document to Storage Vault"
        description="Store partnership agreements, grant letters, or test reports"
      >
        <form onSubmit={handleUploadDoc} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Document Title</label>
            <input
              type="text"
              placeholder="e.g. Bilateral MoU Extension Letter"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              required
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Document Category</label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option>MoU Agreement</option>
              <option>CSR Grant Letter</option>
              <option>Technical Specification</option>
              <option>Pilot Evaluation Report</option>
              <option>Patent Filing Document</option>
              <option>NDA</option>
            </select>
          </div>

          <div className="p-4 border-2 border-dashed border-slate-300 rounded-xl text-center space-y-2 bg-slate-50">
            <Upload className="w-6 h-6 text-slate-400 mx-auto" />
            <p className="text-xs font-semibold text-slate-700">Click to select PDF or drag & drop</p>
            <p className="text-[10px] text-slate-400">Max size 25MB (Encrypted storage)</p>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button type="button" variant="outline" onClick={() => setIsDocModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="default" className="font-bold">Upload to Vault</Button>
          </div>
        </form>
      </Dialog>

      {/* Schedule Session Modal */}
      <Dialog
        isOpen={isSessionModalOpen}
        onClose={() => setIsSessionModalOpen(false)}
        title="Schedule Mentoring Session"
        description="Connect with university student leads and faculty mentors"
      >
        <div className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Session Topic</label>
            <input
              type="text"
              value={sessionTopic}
              onChange={(e) => setSessionTopic(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Proposed Date & Time</label>
            <input
              type="datetime-local"
              value={sessionDate}
              onChange={(e) => setSessionDate(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="p-3 bg-blue-50 text-blue-900 rounded-lg text-[11px]">
            ✓ Calendar invites with Google Meet link will be automatically dispatched to {partnership.project.leadStudentEmail} and {partnership.project.leadFacultyEmail}.
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button variant="outline" onClick={() => setIsSessionModalOpen(false)}>Cancel</Button>
            <Button 
              variant="default" 
              onClick={() => {
                alert('Mentorship session scheduled and calendar invite sent!');
                setIsSessionModalOpen(false);
              }}
              className="font-bold"
            >
              Send Invite
            </Button>
          </div>
        </div>
      </Dialog>

    </div>
  );
}
