'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Share2, 
  Award, 
  Building2, 
  CheckCircle2, 
  FileText, 
  Send, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { formatCurrencyINR } from '@/lib/utils';
import { TechTransferItem } from '@/types';

export default function TechTransferPage() {
  const { techTransfers, activePartner, submitTechTransferRequest } = useAppState();

  const [selectedItem, setSelectedItem] = useState<TechTransferItem | null>(null);
  const [model, setModel] = useState('Non-Exclusive Licensing with Royalty');
  const [intendedUse, setIntendedUse] = useState('Integration into enterprise commercial precision agritech hardware product line');
  const [commercialPlan, setCommercialPlan] = useState('Manufacturing 10,000 units across Tier-2/3 states with distribution through existing dealer network.');
  const [scale, setScale] = useState('10,000 units / Year 1');
  const [royalty, setRoyalty] = useState(4.0);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    submitTechTransferRequest({
      projectId: selectedItem.projectId,
      commercializationModel: model,
      intendedUseCase: intendedUse,
      commercializationPlan: commercialPlan,
      deploymentScale: scale,
      proposedRoyaltyPct: royalty
    });
    setSelectedItem(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A2540] via-indigo-950 to-[#0052CC] rounded-2xl p-6 sm:p-8 text-white shadow-xl space-y-2">
        <Badge variant="saffron" className="text-xs uppercase font-extrabold">Intellectual Property & Commercial Scale</Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Technology Transfer & Commercialization</h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
          Access high-TRL patented academic inventions ready for industrial manufacturing, exclusive/non-exclusive licensing, or corporate startup incubation.
        </p>
      </div>

      {/* Pipeline Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techTransfers.map((item) => (
          <Card key={item.id} className="p-6 border-slate-200 space-y-4 flex flex-col justify-between hover:border-blue-300 transition-all">
            
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> {item.universityName}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">{item.projectTitle}</h3>
                </div>
                <Badge variant={item.status === 'Term Sheet Signed' ? 'success' : 'purple'} className="text-xs shrink-0">
                  {item.status}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-800 font-bold rounded border border-blue-200">
                  {item.technologyReadiness}
                </span>
                <span className="px-2 py-0.5 bg-purple-50 text-purple-800 font-bold rounded border border-purple-200">
                  {item.patentStatus}
                </span>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-semibold rounded">
                  Market: {item.estimatedMarketSizeInr}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>

              {/* Key Features */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Patented Key Capabilities:</span>
                <ul className="space-y-1 text-xs text-slate-700">
                  {item.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3 mt-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Licensing Model:</span>
                <strong className="text-slate-900">{item.ipLicensingModel}</strong>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Benchmark Royalty:</span>
                <strong className="text-emerald-700 font-extrabold">~{item.suggestedRoyaltyPct}% on Net Sales</strong>
              </div>

              <Button
                variant="saffron"
                onClick={() => setSelectedItem(item)}
                className="w-full text-xs font-bold shadow-sm"
              >
                <Share2 className="w-3.5 h-3.5 mr-1.5" /> Request Technology Transfer &rarr;
              </Button>
            </div>

          </Card>
        ))}
      </div>

      {/* Tech Transfer Request Modal */}
      {selectedItem && (
        <Dialog
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          title={`Request Technology Transfer: ${selectedItem.projectTitle}`}
          description="Initiate formal commercial licensing & IP due diligence with University IP Cell"
        >
          <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs">
            <div className="p-3 bg-blue-50 text-blue-900 rounded-lg text-xs font-medium">
              Proposing organization: <strong>{activePartner.organizationName}</strong>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Preferred Commercialization Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
              >
                <option>Exclusive Licensing</option>
                <option>Non-Exclusive Licensing</option>
                <option>Startup Incubation & Joint Spin-off</option>
                <option>Joint Venture / Manufacturing Rights</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Intended Commercial Product / Use Case</label>
              <textarea
                rows={2}
                value={intendedUse}
                onChange={(e) => setIntendedUse(e.target.value)}
                required
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Estimated Deployment Scale (Year 1)</label>
              <input
                type="text"
                value={scale}
                onChange={(e) => setScale(e.target.value)}
                required
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Commercialization Plan & Manufacturing Capabilities</label>
              <textarea
                rows={3}
                value={commercialPlan}
                onChange={(e) => setCommercialPlan(e.target.value)}
                required
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t">
              <Button type="button" variant="outline" onClick={() => setSelectedItem(null)}>Cancel</Button>
              <Button type="submit" variant="saffron" className="font-bold">Submit Licensing Expression</Button>
            </div>
          </form>
        </Dialog>
      )}

    </div>
  );
}
