'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  DollarSign, 
  MapPin, 
  Globe, 
  FileText, 
  Save, 
  CheckCircle2 
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatCurrencyINR } from '@/lib/utils';

export default function IndustryProfilePage() {
  const { activePartner, setActivePartner, addToast } = useAppState();

  const [formData, setFormData] = useState({
    organizationName: activePartner.organizationName,
    organizationType: activePartner.organizationType,
    cinRegistration: activePartner.cinRegistration,
    industryDomain: activePartner.industryDomain,
    description: activePartner.description,
    website: activePartner.website,
    headquartersCity: activePartner.headquartersCity,
    headquartersState: activePartner.headquartersState,
    annualCsrBudgetInr: activePartner.annualCsrBudgetInr,
    mentorshipCapacity: activePartner.mentorshipCapacity
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePartner({
      ...activePartner,
      ...formData
    });
    addToast({
      type: 'success',
      title: 'Profile Updated',
      description: 'Your industry partner profile and matching parameters have been saved.'
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organization Profile</h1>
            <Badge variant="success" className="text-xs">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {activePartner.verificationStatus}
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            CIN: {activePartner.cinRegistration} • Registered on National Innovation Grid
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={() => window.open(activePartner.website, '_blank')} className="text-xs">
          <Globe className="w-3.5 h-3.5 mr-1" /> Company Website
        </Button>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSave} className="space-y-6">
        
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Company & Entity Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Organization Legal Name</label>
                <input
                  type="text"
                  value={formData.organizationName}
                  onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Organization Type</label>
                <select
                  value={formData.organizationType}
                  onChange={(e: any) => setFormData({ ...formData, organizationType: e.target.value })}
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                >
                  <option>Corporate CSR</option>
                  <option>Enterprise</option>
                  <option>MSME</option>
                  <option>Startup</option>
                  <option>Research Lab</option>
                  <option>Innovation Hub</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Primary Industry Domain</label>
                <input
                  type="text"
                  value={formData.industryDomain}
                  onChange={(e) => setFormData({ ...formData, industryDomain: e.target.value })}
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Headquarters (City & State)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={formData.headquartersCity}
                    onChange={(e) => setFormData({ ...formData, headquartersCity: e.target.value })}
                    placeholder="City"
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={formData.headquartersState}
                    onChange={(e) => setFormData({ ...formData, headquartersState: e.target.value })}
                    placeholder="State"
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Corporate Overview & CSR Mission</label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">CSR & Mentorship Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Annual CSR Budget (INR)</label>
                <input
                  type="number"
                  value={formData.annualCsrBudgetInr}
                  onChange={(e) => setFormData({ ...formData, annualCsrBudgetInr: Number(e.target.value) })}
                  className="w-full p-2 text-sm font-bold border border-slate-300 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Concurrent Mentorship Capacity</label>
                <input
                  type="number"
                  value={formData.mentorshipCapacity}
                  onChange={(e) => setFormData({ ...formData, mentorshipCapacity: Number(e.target.value) })}
                  min={1}
                  max={50}
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-semibold text-slate-700">Areas of Core Technical Expertise:</label>
              <div className="flex flex-wrap gap-2">
                {activePartner.areasOfExpertise.map((exp) => (
                  <span key={exp} className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded-lg text-xs font-semibold border border-slate-200">
                    {exp}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="submit" variant="saffron" className="font-bold shadow-md">
            <Save className="w-4 h-4 mr-2" /> Save Profile Settings
          </Button>
        </div>

      </form>

    </div>
  );
}
