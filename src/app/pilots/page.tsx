'use client';

import React from 'react';
import Link from 'next/link';
import { 
  FlaskConical, 
  MapPin, 
  Calendar, 
  Building2, 
  Activity, 
  Download, 
  CheckCircle2, 
  Clock, 
  Zap,
  TrendingUp
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';

export default function PilotTestingPage() {
  const { pilots, activePartner } = useAppState();

  const pipelineStages = ['Planning', 'Preparation', 'Active', 'Completed'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A2540] via-amber-950 to-[#FF9933] rounded-2xl p-6 sm:p-8 text-white shadow-xl space-y-2">
        <Badge variant="saffron" className="text-xs uppercase font-extrabold">Industrial Testbeds & Field Trials</Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Pilot Testing & Field Validation Lab</h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
          Provide company infrastructure, testing equipment, and industrial facilities to validate academic prototypes under real-world operating conditions.
        </p>
      </div>

      {/* 4-Stage Lifecycle Explanation */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">Pilot Validation Lifecycle:</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-900 block">1. Planning</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Testbed selection & metric definition</p>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
            <span className="font-bold text-slate-900 block">2. Preparation</span>
            <p className="text-[11px] text-slate-500 mt-0.5">Equipment dispatch & facility calibration</p>
          </div>
          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
            <span className="font-bold text-amber-900 block">3. Active Field Trials</span>
            <p className="text-[11px] text-amber-700 mt-0.5">Real-time IoT telemetry logging</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <span className="font-bold text-emerald-900 block">4. Completed</span>
            <p className="text-[11px] text-emerald-700 mt-0.5">Validation report & commercial sign-off</p>
          </div>
        </div>
      </div>

      {/* Active Pilots Grid */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-slate-900">Active Testbeds & Field Projects</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {pilots.map((pilot) => (
            <Card key={pilot.id} className="p-6 border-slate-200 space-y-4">
              
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> {pilot.universityName}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">{pilot.pilotTitle}</h3>
                  <p className="text-xs font-semibold text-blue-700 mt-0.5">{pilot.projectTitle}</p>
                </div>
                <Badge variant={pilot.status === 'Active' ? 'warning' : 'secondary'} className="text-xs">
                  {pilot.status}
                </Badge>
              </div>

              {/* Location & Dates */}
              <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1.5 border border-slate-100">
                <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                  <span>{pilot.facilityLocation}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Duration: {formatDate(pilot.startDate)} &rarr; {formatDate(pilot.endDate)}</span>
                </div>
              </div>

              {/* Real-time Telemetry Data if available */}
              {pilot.telemetryData && (
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block flex items-center gap-1">
                    <Activity className="w-3 h-3 text-emerald-500" /> Live Field Telemetry Metrics
                  </span>
                  <div className="grid grid-cols-4 gap-2 text-center p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                    <div>
                      <span className="text-[9px] text-emerald-800 font-bold block">Efficiency Gain</span>
                      <span className="font-extrabold text-sm text-emerald-700">+{pilot.telemetryData.efficiencyGainPct}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-emerald-800 font-bold block">Tests Done</span>
                      <span className="font-extrabold text-sm text-slate-900">{pilot.telemetryData.testsCompleted}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-emerald-800 font-bold block">Uptime</span>
                      <span className="font-extrabold text-sm text-blue-700">{pilot.telemetryData.uptimePct}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-emerald-800 font-bold block">Readings</span>
                      <span className="font-extrabold text-sm text-slate-900">{pilot.telemetryData.readingsLogged?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Outcomes */}
              {pilot.resultsSummary && (
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <strong>Outcome Log:</strong> {pilot.resultsSummary}
                </p>
              )}

              {/* Equipment Provided */}
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Company Hardware & Facility Provided:</span>
                <div className="flex flex-wrap gap-1">
                  {pilot.equipmentProvided.map((eq) => (
                    <span key={eq} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-medium border border-slate-200">
                      {eq}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">PLM Field Telemetry Synced</span>
                <button
                  onClick={() => alert('Downloading Comprehensive Field Validation Telemetry PDF...')}
                  className="inline-flex items-center gap-1 text-xs text-blue-600 font-bold hover:underline cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download Pilot Report
                </button>
              </div>

            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
