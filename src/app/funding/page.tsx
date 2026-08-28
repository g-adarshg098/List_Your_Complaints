'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  DollarSign, 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  FileText, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Award,
  ChevronRight
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { Progress } from '@/components/ui/Progress';
import { formatCurrencyINR, formatDate } from '@/lib/utils';

export default function CSRFundingPage() {
  const { csrRecords, projects, activePartner, commitCSRFunding } = useAppState();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('proj-solar-microgrid');
  const [commitAmount, setCommitAmount] = useState<number>(700000);
  const [purpose, setPurpose] = useState('Hardware procurement & pilot field deployment in rural cluster');
  const [stage, setStage] = useState('Tranche 1 Grant');
  const [notes, setNotes] = useState('Section 135 Schedule VII item (iv) CleanTech and rural development support');

  // Budget calculations
  const annualBudget = activePartner.annualCsrBudgetInr;
  const allocatedBudget = activePartner.allocatedCsrBudgetInr;
  const unallocatedBudget = annualBudget - allocatedBudget;

  const handleCommitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    commitCSRFunding({
      projectId: selectedProjectId,
      amountInr: commitAmount,
      purpose,
      fundingStage: stage,
      notes
    });
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A2540] via-emerald-950 to-[#138808] rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="saffron" className="text-xs uppercase font-extrabold">Corporate Social Responsibility</Badge>
            <span className="text-xs text-emerald-300 flex items-center gap-1 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Section 135 & 80G Certified
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">CSR & Innovation Funding Hub</h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
            Co-fund impactful university innovations addressing rural challenges, clean energy, sustainable agriculture, and healthcare accessibility with transparent milestone-linked tranches.
          </p>
        </div>

        <Button 
          variant="saffron" 
          onClick={() => setIsModalOpen(true)}
          className="font-bold text-xs shrink-0 shadow-md"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Commit CSR Funding
        </Button>
      </div>

      {/* 3 Main Budget KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <Card className="border-l-4 border-l-slate-900">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-slate-500 uppercase">Annual CSR Budget (FY 2026-27)</span>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">{formatCurrencyINR(annualBudget)}</p>
            <p className="text-xs text-slate-500 mt-1">Total Corporate Mandate</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-600">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-slate-500 uppercase">Allocated & Committed Grants</span>
            <p className="text-3xl font-extrabold text-emerald-700 mt-1">{formatCurrencyINR(allocatedBudget)}</p>
            <p className="text-xs text-slate-500 mt-1">{((allocatedBudget / (annualBudget || 1)) * 100).toFixed(0)}% deployed across 6 projects</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-600">
          <CardContent className="p-5">
            <span className="text-xs font-bold text-slate-500 uppercase">Available Unallocated Balance</span>
            <p className="text-3xl font-extrabold text-blue-700 mt-1">{formatCurrencyINR(unallocatedBudget)}</p>
            <p className="text-xs text-slate-500 mt-1">Ready for high-affinity university proposals</p>
          </CardContent>
        </Card>

      </div>

      {/* Projects Seeking Funding (Section 11 Example: Solar Pump Requested ₹10L, Committed ₹7L, Utilized ₹4.5L, Remaining ₹2.5L) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Funded & In-Pipeline University Projects</h2>
          <span className="text-xs text-slate-500">{csrRecords.length} Active Records</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {csrRecords.map((record) => {
            const percentageUtilized = Math.min(100, Math.round((record.utilizedInr / (record.committedInr || 1)) * 100));
            return (
              <Card key={record.id} className="p-5 border-slate-200 space-y-4">
                
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" /> {record.universityName}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 mt-0.5">{record.projectTitle}</h3>
                  </div>
                  <Badge variant="success" className="text-[10px] shrink-0">{record.status}</Badge>
                </div>

                {/* 4 Financial Stats Box */}
                <div className="grid grid-cols-4 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Requested</span>
                    <span className="font-extrabold text-xs text-slate-700">{formatCurrencyINR(record.requestedInr)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Committed</span>
                    <span className="font-extrabold text-xs text-slate-900">{formatCurrencyINR(record.committedInr)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Utilized</span>
                    <span className="font-extrabold text-xs text-emerald-700">{formatCurrencyINR(record.utilizedInr)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Remaining</span>
                    <span className="font-extrabold text-xs text-orange-600">{formatCurrencyINR(record.remainingInr)}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Fund Utilization Progress</span>
                    <span>{percentageUtilized}%</span>
                  </div>
                  <Progress value={percentageUtilized} barColor="bg-emerald-600" />
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Cert: <strong className="text-slate-700">{record.complianceCertId}</strong></span>
                  <span className="font-semibold text-blue-600">Disbursed: {formatDate(record.disbursementDate)}</span>
                </div>

              </Card>
            );
          })}
        </div>
      </div>

      {/* Commit Funding Modal */}
      <Dialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Commit Corporate CSR Funding"
        description="Allocate prototype development and pilot testing grant"
      >
        <form onSubmit={handleCommitSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Target University Project</label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full p-2.5 text-xs border border-slate-300 rounded-lg bg-white font-medium"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} - Requested {formatCurrencyINR(p.fundingRequiredInr)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Committed Grant Amount (INR)</label>
            <input
              type="number"
              value={commitAmount}
              onChange={(e) => setCommitAmount(Number(e.target.value))}
              min={50000}
              step={50000}
              required
              className="w-full p-2 text-sm font-bold border border-slate-300 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Funding Purpose</label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              required
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Funding Stage</label>
            <input
              type="text"
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">CSR Compliance Notes</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="saffron" className="font-bold">Authorize CSR Grant</Button>
          </div>
        </form>
      </Dialog>

    </div>
  );
}
