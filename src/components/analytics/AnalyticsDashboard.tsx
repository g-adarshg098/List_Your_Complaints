'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { BarChart3, TrendingUp, DollarSign, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

export const AnalyticsDashboard: React.FC = () => {
  const { projects } = useApp();

  // 1. Projects Progress Data
  const progressData = projects.map((p) => ({
    name: p.projectNumber,
    title: p.title.slice(0, 20) + '...',
    progress: p.progressPercentage,
    releasedBudget: p.releasedBudget,
    totalBudget: p.totalBudget,
  }));

  // 2. Budget Allocation Data
  const totalAllocated = projects.reduce((sum, p) => sum + p.totalBudget, 0);
  const totalReleased = projects.reduce((sum, p) => sum + p.releasedBudget, 0);
  const totalPending = totalAllocated - totalReleased;

  const budgetPieData = [
    { name: 'Released Funds', value: totalReleased, color: '#10b981' },
    { name: 'Pending Escrow', value: totalPending, color: '#f59e0b' },
  ];

  // 3. Health Distribution
  const healthCounts = {
    on_track: projects.filter((p) => p.health === 'on_track').length,
    at_risk: projects.filter((p) => p.health === 'at_risk').length,
    delayed: projects.filter((p) => p.health === 'delayed').length,
    completed: projects.filter((p) => p.health === 'completed').length,
  };

  const healthData = [
    { name: 'On Track', count: healthCounts.on_track, fill: '#10b981' },
    { name: 'At Risk', count: healthCounts.at_risk, fill: '#f59e0b' },
    { name: 'Delayed', count: healthCounts.delayed, fill: '#f43f5e' },
    { name: 'Completed', count: healthCounts.completed, fill: '#3b82f6' },
  ];

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            <span>Platform Portfolio Analytics & Health Velocity</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Realtime metrics aggregated across all active and completed university-industry projects.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded-lg bg-blue-500/10 text-blue-300 font-bold border border-blue-500/20 font-mono">
          Recharts Engine
        </span>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Project Progress Percentages */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span>Project Completion Progress (%)</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">5 Active Baselines</span>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="progress" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Progress %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Total Budget Allocation vs Released */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Portfolio Escrow & Disbursement Ratio</span>
            </h3>
            <span className="text-[10px] text-emerald-400 font-mono font-bold">
              {formatCurrency(totalAllocated)} Total
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {budgetPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  formatter={(value: any) => formatCurrency(Number(value))}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Health Status Breakdown */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Portfolio Health Classification</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Live Sync</span>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={healthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Projects Count">
                  {healthData.map((entry, index) => (
                    <Cell key={`cell-h-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Budget Burn-down Comparison */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-400" />
              <span>Budget Allocation per Project (₹ INR)</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Financial Velocity</span>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  formatter={(val: any) => formatCurrency(Number(val))}
                />
                <Area type="monotone" dataKey="totalBudget" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} name="Total Budget" />
                <Area type="monotone" dataKey="releasedBudget" stroke="#10b981" fill="#10b981" fillOpacity={0.4} name="Released Budget" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
