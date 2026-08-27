'use client';

import React, { useState } from 'react';
import { Database, Copy, Check, Download, Layers, ShieldCheck, ArrowRight } from 'lucide-react';

export default function SchemaPage() {
  const [copied, setCopied] = useState(false);

  const tables = [
    { name: 'users', count: '5 Roles (Admin, Faculty, Student, Industry, Mentor)', desc: 'Supabase Auth & RBAC identities' },
    { name: 'universities', count: 'Tier-1 & State Universities', desc: 'University Collaboration Module entity' },
    { name: 'departments', count: 'Engineering & Computing branches', desc: 'Academic subdivisions' },
    { name: 'faculty_mentors', count: 'Principal Investigators', desc: 'Academic guides and evaluators' },
    { name: 'student_teams', count: 'Design Teams & Rosters', desc: 'Assigned student researchers' },
    { name: 'student_team_members', count: 'Team Roster Details', desc: 'Individual students & project roles' },
    { name: 'technical_proposals', count: 'Approved Proposals', desc: 'Upstream Dependency 1: Research proposals' },
    { name: 'industry_partners', count: 'Confirmed Sponsors & CSR', desc: 'Upstream Dependency 2: Industry sponsors' },
    { name: 'projects', count: 'Core PLMS Hub', desc: 'Lifecycle execution engine' },
    { name: 'project_baselines', count: 'Draft / Confirmed / Locked', desc: 'Immutable baselines derived from proposals' },
    { name: 'milestones', count: 'Progress & Review Gates', desc: 'Weight percentage milestones (10% to 100%)' },
    { name: 'milestone_reviews', count: 'Multi-Role Sign-offs', desc: 'Faculty, Industry, and Admin review workflow' },
    { name: 'joint_milestones', count: 'Dual Responsibility Gates', desc: 'University vs Industry obligations' },
    { name: 'funding_stages', count: '4-Stage Tranches', desc: 'Initial (30%), Prototype (30%), Pilot (25%), Final (15%)' },
    { name: 'deliverables', count: 'Technical Artifacts', desc: 'Codebases, schematics, and reports' },
    { name: 'pilot_projects', count: 'Spatial Field Trials', desc: 'Testbed telemetry and Leaflet coordinates' },
    { name: 'ip_records', count: 'Patent & Tech Transfer', desc: 'Ownership splits, NDA, and licensing agreements' },
    { name: 'documents', count: 'Storage Buckets', desc: 'Supabase Storage document categories & versions' },
    { name: 'risks', count: 'Health Scoring Engine', desc: 'Probability/Impact risk matrix' },
    { name: 'notifications', count: 'Realtime Broadcasts', desc: 'Supabase Realtime event feed' },
    { name: 'project_activity', count: 'Audit Log Stream', desc: 'Immutable activity timeline' },
  ];

  const handleCopy = () => {
    fetch('/supabase/schema.sql')
      .then((res) => res.text())
      .catch(() => 'Supabase Schema ready')
      .then((text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
  };

  return (
    <div className="space-y-6 text-slate-100 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Database className="w-6 h-6 text-emerald-400" />
              <span>Supabase PostgreSQL Database Schema & Architecture</span>
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 font-mono">
              21 Relational Tables
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete production relational schema with Primary Keys, Foreign Keys, RLS Policies, and Supabase Realtime Publications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied SQL!' : 'Copy SQL Schema'}</span>
          </button>
        </div>
      </div>

      {/* Relational Tables Grid */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-400" />
          <span>Entity Relationship Schema Structure</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {tables.map((t, idx) => (
            <div key={t.name} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-emerald-400">
                  {idx + 1}. {t.name}
                </span>
              </div>
              <p className="font-semibold text-slate-200 text-[11px]">{t.count}</p>
              <p className="text-slate-400 text-[10px] leading-tight">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Architectural Foreign Key Workflows */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4 text-xs">
        <h3 className="text-sm font-bold text-white">Core Foreign Key Traversal Pipelines</h3>
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 font-mono text-[11px] space-y-1">
            <span className="text-emerald-400 font-bold uppercase text-[10px] block">
              1. Proposal Baseline Hierarchy:
            </span>
            <span>technical_proposals ➔ projects ➔ project_baselines ➔ milestones ➔ deliverables</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 font-mono text-[11px] space-y-1">
            <span className="text-indigo-400 font-bold uppercase text-[10px] block">
              2. Industry Synergy & Funding Hierarchy:
            </span>
            <span>industry_partners ➔ project_industry_partners ➔ joint_milestones ➔ funding_stages</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 font-mono text-[11px] space-y-1">
            <span className="text-amber-400 font-bold uppercase text-[10px] block">
              3. Pilot & Intellectual Property:
            </span>
            <span>projects ➔ pilot_projects (Leaflet telemetry) + ip_records (Patent docket)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
