'use client';

import React, { useState } from 'react';
import {
  Rocket,
  MapPin,
  Calendar,
  Building2,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileCheck2,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Edit3,
} from 'lucide-react';
import { Project, PilotStatus, PilotProject } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatDate, getPilotStatusBadge } from '@/lib/utils';
import { PilotSpatialMap } from './PilotSpatialMap';

interface Props {
  project: Project;
}

export const IndustryPilotPanel: React.FC<Props> = ({ project }) => {
  const { updatePilotProject, currentRole, currentUser } = useApp();
  const pilot = project.pilot;

  const [isEditingResults, setIsEditingResults] = useState(false);
  const [actualResults, setActualResults] = useState(pilot?.actualResults || '');
  const [industryFeedback, setIndustryFeedback] = useState(pilot?.industryFeedback || '');
  const [facultyFeedback, setFacultyFeedback] = useState(pilot?.facultyFeedback || '');
  const [validationStatus, setValidationStatus] = useState<PilotStatus>(
    pilot?.validationStatus || 'planned'
  );

  if (!pilot) {
    return (
      <div className="p-12 text-center text-slate-400 bg-slate-900/60 rounded-2xl border border-slate-800 space-y-3">
        <Rocket className="w-10 h-10 text-slate-600 mx-auto" />
        <h3 className="text-sm font-bold text-white">No Industry Pilot Configured</h3>
        <p className="text-xs max-w-md mx-auto">
          Link a confirmed Industry Partner to configure field test parameters, geo-spatial deployment coordinates, and validation criteria.
        </p>
      </div>
    );
  }

  const badgeProps = getPilotStatusBadge(pilot.validationStatus);

  const handleSaveResults = (e: React.FormEvent) => {
    e.preventDefault();
    updatePilotProject(project.id, {
      actualResults,
      industryFeedback,
      facultyFeedback,
      validationStatus,
    });
    setIsEditingResults(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl text-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
            <Rocket className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">Industry Pilot Execution</h2>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeProps.className}`}>
                {badgeProps.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              Pilot Identifier: {pilot.pilotNumber} • Partner: {pilot.industryPartnerName}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsEditingResults(!isEditingResults)}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
        >
          <Edit3 className="w-4 h-4 text-blue-400" />
          <span>{isEditingResults ? 'Cancel Editing' : 'Update Pilot Results & Validation'}</span>
        </button>
      </div>

      {/* Interactive Spatial Leaflet Map */}
      <PilotSpatialMap
        pilots={[
          {
            pilot,
            projectTitle: project.title,
            projectNumber: project.projectNumber,
            health: project.health,
          },
        ]}
      />

      {/* Edit Form if toggled */}
      {isEditingResults && (
        <form
          onSubmit={handleSaveResults}
          className="p-6 rounded-2xl bg-slate-900 border border-blue-500/40 space-y-4 shadow-2xl text-xs"
        >
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-blue-400" />
            <span>Record Field Pilot Observations & Sign-off</span>
          </h3>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Validation Status:
            </label>
            <select
              value={validationStatus}
              onChange={(e) => setValidationStatus(e.target.value as PilotStatus)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-medium"
            >
              <option value="planned">Planned</option>
              <option value="in_progress">In Progress</option>
              <option value="testing">Live Testing</option>
              <option value="validated">Validated (Passed Criteria)</option>
              <option value="needs_improvement">Needs Improvement</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
              Actual Results Measured in Field:
            </label>
            <textarea
              value={actualResults}
              onChange={(e) => setActualResults(e.target.value)}
              rows={3}
              placeholder="e.g. Measured 98.4% packet delivery across 4 solar gateways. Average SOS trigger latency: 3.12 seconds."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-indigo-400 mb-1">
                Industry Partner Feedback & Recommendations:
              </label>
              <textarea
                value={industryFeedback}
                onChange={(e) => setIndustryFeedback(e.target.value)}
                rows={3}
                placeholder="Industry mentor feedback..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-emerald-400 mb-1">
                Faculty Mentor Evaluation:
              </label>
              <textarea
                value={facultyFeedback}
                onChange={(e) => setFacultyFeedback(e.target.value)}
                rows={3}
                placeholder="Faculty mentor review..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditingResults(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-md shadow-blue-600/30"
            >
              Save Results & Status
            </button>
          </div>
        </form>
      )}

      {/* Pilot Specifications Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6 shadow-xl text-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              Pilot Testing Site
            </span>
            <p className="font-semibold text-slate-200 mt-1">{pilot.location}</p>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">
              Lat: {pilot.latitude} • Long: {pilot.longitude}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-indigo-400" />
              Industry Mentor Lead
            </span>
            <p className="font-semibold text-indigo-300 mt-1">{pilot.industryMentorName}</p>
            <p className="text-[11px] text-slate-400">{pilot.industryPartnerName}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Pilot Window
            </span>
            <p className="font-semibold text-slate-200 mt-1">
              {formatDate(pilot.startDate)} ➔ {formatDate(pilot.endDate)}
            </p>
          </div>
        </div>

        {/* Objective & Test Parameters */}
        <div className="space-y-4 text-xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Pilot Objective:
            </span>
            <p className="mt-1 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 leading-relaxed">
              {pilot.pilotObjective}
            </p>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Test Parameters & Validation Benchmarks:
            </span>
            <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pilot.testParameters.map((param, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-slate-300 flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>{param}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Expected vs Actual Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Expected Benchmark Results:
              </span>
              <p className="text-slate-300 text-xs mt-1">{pilot.expectedResults}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/20 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Actual Field Results Measured:
              </span>
              <p className="text-emerald-300 text-xs mt-1">
                {pilot.actualResults || 'Field test execution in progress. Results pending logging.'}
              </p>
            </div>
          </div>

          {/* Feedback Blocks */}
          {(pilot.industryFeedback || pilot.facultyFeedback) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
              {pilot.industryFeedback && (
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-indigo-500/20 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-indigo-400">
                    Industry Partner Sign-off Feedback:
                  </span>
                  <p className="text-slate-300 italic text-xs mt-0.5">"{pilot.industryFeedback}"</p>
                </div>
              )}
              {pilot.facultyFeedback && (
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-blue-500/20 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-blue-400">
                    Faculty Mentor Feedback:
                  </span>
                  <p className="text-slate-300 italic text-xs mt-0.5">"{pilot.facultyFeedback}"</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
