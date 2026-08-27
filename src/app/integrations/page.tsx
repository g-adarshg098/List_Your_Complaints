'use client';

// ==============================================================================
// Integrations Page - Inter-Module Integration Specifications & Architecture
// SIH Problem Statement 26043 - Department of Higher & Technical Education, Govt of Jharkhand
// ==============================================================================

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { 
  Layers, 
  Cpu, 
  Building2, 
  Briefcase, 
  Activity, 
  BarChart3, 
  Bell, 
  Database, 
  Code2, 
  CheckCircle2, 
  Copy, 
  ExternalLink,
  ShieldCheck,
  Server
} from 'lucide-react';

export default function IntegrationsPage() {
  const { lang } = useLanguage();
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const sampleEventJson = JSON.stringify(
    {
      eventType: 'CHALLENGE_SUBMITTED',
      timestamp: '2026-08-27T10:30:00.000Z',
      payload: {
        challengeId: 'c1a8d02e-9f4a-4e2b-8a71-678a10110001',
        trackingId: 'JH-2026-WTR-8821',
        title: 'Severe Arsenic and Fluoride Contamination in Deep Borewells',
        description: 'Borewell water in Rajmahal shows dangerously high levels of fluoride (>3.5 mg/L)...',
        district: 'Sahibganj',
        coordinates: {
          lat: 25.0482,
          lng: 87.8341
        },
        domainId: 'water_management',
        attachmentsCount: 2,
        hasVoiceNote: true,
        submitterPhone: '+91 94311 88210'
      }
    },
    null,
    2
  );

  const modulesList = [
    {
      id: 'mod-1',
      title: 'Module 1: Citizen Engagement Module (Current)',
      badge: 'Built & Active',
      color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      icon: Layers,
      description: 'Public-facing portal for crowdsourcing community challenges with PostGIS geo-tagging, multimedia evidence, vernacular audio recording, and community +1 endorsements.'
    },
    {
      id: 'mod-2',
      title: 'Module 2: AI-Enabled Problem Management',
      badge: 'Integrated Hook',
      color: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      icon: Cpu,
      description: 'Ingests CHALLENGE_SUBMITTED events, performs NLP categorization, executes pgvector cosine similarity deduplication, and scores urgency.'
    },
    {
      id: 'mod-3',
      title: 'Module 3: University Collaboration Workspaces',
      badge: 'Schema Linked',
      color: 'bg-purple-100 text-purple-800 border-purple-300',
      icon: Building2,
      description: 'Provides HEIs (BIT Mesra, IIT Dhanbad, NIT Jamshedpur, etc.) multi-tenant workspaces to form faculty-student teams on routed challenges.'
    },
    {
      id: 'mod-4',
      title: 'Module 4: Industry Partnership & CSR Portal',
      badge: 'Schema Linked',
      color: 'bg-amber-100 text-amber-800 border-amber-300',
      icon: Briefcase,
      description: 'Connects Tata Steel CSR, Coal India, MSMEs, and startups to co-fund prototyping equipment and mentor student teams.'
    },
    {
      id: 'mod-5',
      title: 'Module 5: Project Lifecycle Management',
      badge: 'Schema Linked',
      color: 'bg-blue-100 text-blue-800 border-blue-300',
      icon: Activity,
      description: 'Manages deliverables, milestone approvals, prototype field testing, IP/patent filings, and pilot deployments.'
    },
    {
      id: 'mod-6',
      title: 'Module 6: Visual Analytics Dashboard',
      badge: 'API Linked',
      color: 'bg-teal-100 text-teal-800 border-teal-300',
      icon: BarChart3,
      description: 'Supplies real-time district aggregations, thematic heatmaps, resolution KPIs, and community satisfaction scorecard metrics.'
    },
    {
      id: 'mod-7',
      title: 'Module 7: Notification & Communication System',
      badge: 'Event Dispatched',
      color: 'bg-rose-100 text-rose-800 border-rose-300',
      icon: Bell,
      description: 'Automates Twilio SMS, push alerts, and syncs real-time discussion thread messages between citizens and researchers.'
    }
  ];

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-[10px] font-black uppercase tracking-wider border border-purple-300">
            System Architecture
          </span>
          <span className="text-xs text-slate-600 font-mono">
            Problem Statement 26043
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Citizen Engagement Module — Inter-Module Integration Specifications
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          While this codebase is specifically focused on the <strong>Citizen Engagement Module</strong>, it is architected with clean PostgreSQL + PostGIS schemas, REST API contracts, and event dispatchers to seamlessly integrate with all other 6 modules of the platform.
        </p>
      </div>

      {/* 7 Modules Ecosystem Overview */}
      <div className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-700" />
          <span>The 7 Platform Modules Architecture</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modulesList.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${m.color}`}>
                      {m.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{m.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* REST API Endpoints Contract */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-emerald-700" />
            <h2 className="text-lg font-black text-slate-900">
              Module 1 REST API Endpoints Exposed
            </h2>
          </div>
          <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold border border-emerald-200">
            Next.js App Router API
          </span>
        </div>

        <div className="space-y-3 text-xs">
          {[
            {
              method: 'GET',
              path: '/api/challenges',
              desc: 'Lists challenges with filters (district, domainId, status, severity, search, sortBy)'
            },
            {
              method: 'POST',
              path: '/api/challenges',
              desc: 'Submits a new challenge, assigns tracking ID (JH-2026-XXX-XXXX), and triggers AI ingestion event'
            },
            {
              method: 'GET',
              path: '/api/challenges/:id',
              desc: 'Fetches full challenge details, timeline events, and assigned HEI/CSR metadata'
            },
            {
              method: 'PATCH',
              path: '/api/challenges/:id',
              desc: 'Submits post-resolution citizen feedback and 1-5 star impact rating'
            },
            {
              method: 'POST',
              path: '/api/challenges/:id/upvote',
              desc: 'Toggles community "+1 I am also facing this issue" endorsement'
            },
            {
              method: 'GET / POST',
              path: '/api/challenges/:id/comments',
              desc: 'Clarification thread between citizens, university researchers, and officials'
            },
            {
              method: 'GET',
              path: '/api/stats',
              desc: 'Summary metrics (total submitted, active in HEIs, resolved solutions, districts covered)'
            },
            {
              method: 'GET',
              path: '/api/districts',
              desc: 'Reference geospatial centroids and blocks for all 24 Jharkhand districts'
            }
          ].map((ep, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 font-mono">
                <span className="px-2 py-0.5 bg-emerald-700 text-white rounded text-[10px] font-bold">
                  {ep.method}
                </span>
                <span className="font-bold text-slate-900">{ep.path}</span>
              </div>
              <span className="text-slate-600 text-[11px]">{ep.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Webhook & Event Dispatcher Payload Contract */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">
              Event Dispatcher Contract: <span className="text-emerald-400">CHALLENGE_SUBMITTED</span>
            </h2>
          </div>

          <button
            onClick={() => handleCopy(sampleEventJson, 'event_json')}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-300 rounded-lg transition-colors border border-slate-700"
          >
            {copiedSection === 'event_json' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSection === 'event_json' ? 'Copied' : 'Copy JSON'}</span>
          </button>
        </div>

        <p className="text-xs text-slate-300">
          This payload is dispatched to <code>Module 2: AI Problem Management (FastAPI)</code> for NLP categorization and vector deduplication, and to <code>Module 7: Notifications</code> for SMS tracking alerts.
        </p>

        <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-emerald-400 text-xs font-mono overflow-x-auto leading-relaxed">
          {sampleEventJson}
        </pre>
      </div>

      {/* Database PostGIS & pgvector DDL Location Callout */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-emerald-950 flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-700" />
            <span>Complete PostgreSQL + PostGIS + pgvector Schema File</span>
          </h3>
          <p className="text-xs text-emerald-800">
            Available at <code>src/db/schema.sql</code>. Ready for Supabase SQL Editor execution with PostGIS point indexing and foreign keys.
          </p>
        </div>

        <span className="px-3 py-1 bg-emerald-700 text-white rounded-xl text-xs font-bold shrink-0">
          ✓ PostGIS & pgvector Enabled
        </span>
      </div>

    </div>
  );
}
