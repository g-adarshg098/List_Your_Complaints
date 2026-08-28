import React from 'react';
import { Handshake, ShieldCheck, Landmark, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <Handshake className="w-5 h-5 text-orange-400" />
              <span>Smart India Hackathon 2024 • SIH26043</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-lg">
              <strong>Industry Partnership Module:</strong> Digital bridge connecting validated university research with Corporate CSR funds, industrial testbeds, expert mentorship, and commercial IP technology transfer.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-2">
              <span className="flex items-center gap-1"><Landmark className="w-3.5 h-3.5 text-orange-400" /> AICTE & Ministry of Education Innovation Cell</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Section 135 CSR & 80G Compliant</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-3 uppercase tracking-wider">Integrated Subsystems</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-300">&bull; University Collaboration Module</span> (Upstream Proposals)</li>
              <li><span className="text-slate-300">&bull; Project Lifecycle Management</span> (PLM Milestones)</li>
              <li><span className="text-slate-300">&bull; Real-time Notification System</span> (WebSockets)</li>
              <li><span className="text-slate-300">&bull; Visual Analytics Dashboard</span> (Recharts / CSR)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-xs mb-3 uppercase tracking-wider">Commercialization Gateway</h4>
            <ul className="space-y-2 text-xs">
              <li>&bull; Non-Exclusive & Exclusive IP Licensing</li>
              <li>&bull; Pilot Field Trials & Sensor Telemetry</li>
              <li>&bull; Joint Academic-Corporate Spin-off Hub</li>
              <li>&bull; pgvector Semantic Matching Engine</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 Smart India Hackathon Prototype • SIH26043 Industry Partnership Platform.</p>
          <p className="text-slate-400 font-medium">Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Recharts & Supabase.</p>
        </div>
      </div>
    </footer>
  );
}
