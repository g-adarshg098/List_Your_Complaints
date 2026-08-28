'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { formatCurrencyINR } from '@/lib/utils';

interface OverviewChartsProps {
  csrCommitted: number;
  csrReleased: number;
  csrUtilized: number;
}

export function OverviewCharts({ csrCommitted, csrReleased, csrUtilized }: OverviewChartsProps) {
  const fundingData = [
    { name: 'Committed', amount: csrCommitted, fill: '#0A2540' },
    { name: 'Released', amount: csrReleased, fill: '#FF9933' },
    { name: 'Utilized', amount: csrUtilized, fill: '#138808' },
  ];

  const domainData = [
    { name: 'Agriculture & Water', value: 42, color: '#138808' },
    { name: 'CleanTech & Energy', value: 28, color: '#FF9933' },
    { name: 'Healthcare / BioTech', value: 18, color: '#0052CC' },
    { name: 'EV & Smart Mobility', value: 12, color: '#7950F2' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* CSR Fund Utilization Velocity */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">CSR Funding Allocation & Utilization</h4>
            <p className="text-xs text-slate-500">Corporate Social Responsibility tranche progression (INR)</p>
          </div>
          <span className="text-[11px] bg-slate-100 font-semibold px-2 py-1 rounded text-slate-700">FY 2026-27</span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fundingData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis 
                tickFormatter={(val) => `₹${val / 100000}L`} 
                tick={{ fontSize: 11, fill: '#64748b' }} 
                axisLine={false} 
                tickLine={false} 
              />
              <Tooltip 
                formatter={(val: any) => [formatCurrencyINR(val), 'Amount']}
                contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Portfolio Domain Distribution */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Supported Projects by Problem Domain</h4>
            <p className="text-xs text-slate-500">Sectoral distribution of partnered academic innovations</p>
          </div>
          <span className="text-[11px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-1 rounded border border-emerald-200">
            Multi-Disciplinary
          </span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={domainData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {domainData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(val: any) => [`${val}%`, 'Share']}
                contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
              />
              <Legend 
                layout="horizontal" 
                verticalAlign="bottom" 
                align="center"
                wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
