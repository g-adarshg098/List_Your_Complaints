'use client';

import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Plus,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { Project, Risk, RiskLevel, RiskStatus } from '@/types';
import { useApp } from '@/context/AppContext';
import { ProjectHealthBadge } from '@/components/dashboard/ProjectHealthBadge';

interface Props {
  project: Project;
}

export const RiskMatrixPanel: React.FC<Props> = ({ project }) => {
  const { addRisk, updateRisk } = useApp();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [riskName, setRiskName] = useState('');
  const [description, setDescription] = useState('');
  const [probability, setProbability] = useState<'low' | 'medium' | 'high'>('medium');
  const [impact, setImpact] = useState<'low' | 'medium' | 'high' | 'critical'>('high');
  const [mitigation, setMitigation] = useState('');
  const [owner, setOwner] = useState(project.studentTeamName);

  const calculateLevel = (
    p: 'low' | 'medium' | 'high',
    i: 'low' | 'medium' | 'high' | 'critical'
  ): RiskLevel => {
    if (i === 'critical' || (p === 'high' && i === 'high')) return 'critical';
    if (p === 'high' || i === 'high') return 'high';
    if (p === 'medium' || i === 'medium') return 'medium';
    return 'low';
  };

  const handleAddRisk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!riskName) return;

    const level = calculateLevel(probability, impact);

    addRisk(project.id, {
      riskName,
      description,
      probability,
      impact,
      riskLevel: level,
      mitigation,
      owner,
      status: 'identified',
      identifiedDate: new Date().toISOString().split('T')[0],
    });

    setRiskName('');
    setDescription('');
    setMitigation('');
    setIsAddOpen(false);
  };

  const handleStatusChange = (riskId: string, newStatus: RiskStatus) => {
    updateRisk(project.id, riskId, { status: newStatus });
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner with Auto Project Health Integration */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" />
              <span>Project Risk Matrix & Auto-Calculated Health</span>
            </h2>
            <ProjectHealthBadge health={project.health} size="md" />
          </div>
          <p className="text-xs text-slate-400 mt-1">
            System automatically derives project health (🟢 On Track, 🟡 At Risk, 🔴 Delayed) based on open critical risks and milestone schedules.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(!isAddOpen)}
          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-rose-600/30 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Log Project Risk</span>
        </button>
      </div>

      {/* Add Risk Form */}
      {isAddOpen && (
        <form
          onSubmit={handleAddRisk}
          className="p-6 rounded-2xl bg-slate-900 border border-rose-500/40 space-y-4 shadow-2xl text-xs"
        >
          <h3 className="text-sm font-bold text-white">Log Project Hazard / Technical Risk</h3>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Risk Summary:
            </label>
            <input
              type="text"
              value={riskName}
              onChange={(e) => setRiskName(e.target.value)}
              placeholder="e.g. Inverter MOSFET thermal throttling during hill climbs"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Root Cause & Technical Description:
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Probability:
              </label>
              <select
                value={probability}
                onChange={(e) => setProbability(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="low">Low (10-30%)</option>
                <option value="medium">Medium (40-60%)</option>
                <option value="high">High (&gt;70%)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">Impact:</label>
              <select
                value={impact}
                onChange={(e) =>
                  setImpact(e.target.value as 'low' | 'medium' | 'high' | 'critical')
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              >
                <option value="low">Low (Minor Delay)</option>
                <option value="medium">Medium (Moderate Scope Impact)</option>
                <option value="high">High (Milestone Threat)</option>
                <option value="critical">Critical (Project Stalling)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                Assigned Owner:
              </label>
              <input
                type="text"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Mitigation Plan & Contingency Action:
            </label>
            <textarea
              value={mitigation}
              onChange={(e) => setMitigation(e.target.value)}
              rows={2}
              placeholder="e.g. Added aluminum heatsink extrusion with forced air fan cooling..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold shadow-md shadow-rose-600/30"
            >
              Save Risk Entry
            </button>
          </div>
        </form>
      )}

      {/* Risk Cards */}
      <div className="space-y-4">
        {project.risks.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs bg-slate-900/40 rounded-2xl border border-slate-800">
            No active risks identified for this project baseline.
          </div>
        ) : (
          project.risks.map((risk) => {
            const riskColors = {
              low: 'border-slate-800 bg-slate-900/80 text-blue-400',
              medium: 'border-amber-500/30 bg-amber-950/10 text-amber-400',
              high: 'border-rose-500/40 bg-rose-950/10 text-rose-400',
              critical: 'border-red-600/60 bg-red-950/20 text-red-400 animate-pulse',
            };

            return (
              <div
                key={risk.id}
                className={`p-5 rounded-2xl border transition-all shadow-xl space-y-3 ${riskColors[risk.riskLevel]} text-xs`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white text-sm">{risk.riskName}</h4>
                      <p className="text-[11px] text-slate-400">
                        Owner: <strong className="text-slate-200">{risk.owner}</strong> • Probability:{' '}
                        {risk.probability.toUpperCase()} • Impact: {risk.impact.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                        risk.riskLevel === 'critical'
                          ? 'bg-red-500/20 text-red-300 border-red-500/30'
                          : risk.riskLevel === 'high'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                          : risk.riskLevel === 'medium'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          : 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                      }`}
                    >
                      {risk.riskLevel} Level Risk
                    </span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {risk.status}
                    </span>
                  </div>
                </div>

                <p className="text-slate-300">{risk.description}</p>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-emerald-400">
                    Mitigation Strategy:
                  </span>
                  <p className="text-slate-300 text-[11px]">{risk.mitigation}</p>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Identified on {risk.identifiedDate}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleStatusChange(risk.id, 'mitigating')}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
                    >
                      Set Mitigating
                    </button>
                    <button
                      onClick={() => handleStatusChange(risk.id, 'closed')}
                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px]"
                    >
                      Mark Mitigated & Closed
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
