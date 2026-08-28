'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  Search, 
  Handshake, 
  GraduationCap, 
  DollarSign, 
  FlaskConical, 
  Share2, 
  UserCheck, 
  Bell, 
  ChevronDown, 
  Check, 
  RotateCcw,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useAppState } from '@/context/StateContext';
import { SEED_INDUSTRY_PARTNERS } from '@/data/seedData';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatCurrencyINR } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const { 
    activePartner, 
    switchPartner, 
    activeUser, 
    notifications, 
    unreadNotificationCount, 
    markNotificationAsRead, 
    markAllNotificationsAsRead,
    resetDemoData
  } = useAppState();

  const [showPartnerMenu, setShowPartnerMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const navLinks = [
    { href: '/', label: 'Dashboard', icon: <Building2 className="w-4 h-4" /> },
    { href: '/projects', label: 'Discovery', icon: <Search className="w-4 h-4" /> },
    { href: '/partnerships', label: 'Partnerships', icon: <Handshake className="w-4 h-4" /> },
    { href: '/mentorship', label: 'Mentorship', icon: <GraduationCap className="w-4 h-4" /> },
    { href: '/funding', label: 'CSR Funding', icon: <DollarSign className="w-4 h-4" /> },
    { href: '/pilots', label: 'Pilot Testing', icon: <FlaskConical className="w-4 h-4" /> },
    { href: '/tech-transfer', label: 'Tech Transfer', icon: <Share2 className="w-4 h-4" /> },
    { href: '/profile', label: 'Profile', icon: <UserCheck className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A2540] text-white border-b border-slate-800 shadow-md">
      {/* Top Gov/SIH National Header Bar */}
      <div className="bg-[#051729] text-[11px] text-slate-300 px-4 py-1 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-orange-400">SIH 2024 / Problem Statement SIH26043</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400">Industry Partnership Module (Bridge to Scale & Commercialization)</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Govt. Innovation Grid Sync: Active
          </span>
          <button 
            onClick={resetDemoData}
            title="Reset to SIH presentation baseline"
            className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer text-[10px] bg-slate-800 px-2 py-0.5 rounded"
          >
            <RotateCcw className="w-3 h-3" /> Reset Demo State
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Platform Title */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF9933] via-white to-[#138808] p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-[#0A2540] rounded-[10px] flex items-center justify-center">
                  <Handshake className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight text-white">SIH-Collab</span>
                  <Badge variant="saffron" className="text-[9px] px-1.5 py-0 uppercase">Industry</Badge>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">Enterprise & CSR Partnership Hub</p>
              </div>
            </Link>
          </div>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-white/10 text-orange-400 shadow-inner border border-white/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Side: Partner Switcher & Notifications */}
          <div className="flex items-center gap-3">
            
            {/* Organization Persona Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowPartnerMenu(!showPartnerMenu)}
                className="flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-left transition-colors"
              >
                <div className="w-6 h-6 rounded-md bg-blue-900/60 border border-blue-500/30 flex items-center justify-center text-blue-300 font-bold text-[10px]">
                  {activePartner.organizationName.substring(0, 2).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="font-semibold text-white truncate max-w-[140px] leading-tight">
                    {activePartner.organizationName}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    CSR: {formatCurrencyINR(activePartner.annualCsrBudgetInr - activePartner.allocatedCsrBudgetInr)} left
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showPartnerMenu && (
                <div 
                  className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 text-slate-900 animate-in fade-in zoom-in-95 duration-100"
                  onMouseLeave={() => setShowPartnerMenu(false)}
                >
                  <div className="px-3 py-1.5 border-b border-slate-100">
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Switch Industry Partner Persona</p>
                  </div>
                  {SEED_INDUSTRY_PARTNERS.map((partner) => (
                    <button
                      key={partner.id}
                      onClick={() => {
                        switchPartner(partner.id);
                        setShowPartnerMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 transition-colors ${
                        activePartner.id === partner.id ? 'bg-blue-50/80 text-blue-900 font-bold' : 'text-slate-700'
                      }`}
                    >
                      <div>
                        <p className="font-semibold">{partner.organizationName}</p>
                        <p className="text-[10px] text-slate-500">{partner.organizationType} • {partner.industryDomain}</p>
                      </div>
                      {activePartner.id === partner.id && (
                        <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifMenu(!showNotifMenu)}
                className="relative p-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors border border-slate-700/80"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center animate-pulse">
                    {unreadNotificationCount}
                  </span>
                )}
              </button>

              {showNotifMenu && (
                <div 
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 text-slate-900 animate-in fade-in zoom-in-95 duration-100"
                  onMouseLeave={() => setShowNotifMenu(false)}
                >
                  <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-900">Real-Time Integration Alerts</h4>
                      {unreadNotificationCount > 0 && (
                        <Badge variant="saffron" className="text-[9px]">{unreadNotificationCount} new</Badge>
                      )}
                    </div>
                    {unreadNotificationCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-[10px] font-semibold text-blue-600 hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-slate-500 text-center">No notifications yet.</p>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationAsRead(notif.id)}
                          className={`p-3 text-xs transition-colors hover:bg-slate-50 cursor-pointer ${
                            !notif.isRead ? 'bg-orange-50/40 font-medium' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-bold text-slate-900">{notif.title}</span>
                            <span className="text-[10px] text-slate-400 shrink-0">Just now</span>
                          </div>
                          <p className="text-slate-600 text-[11px] leading-relaxed">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-2 bg-slate-50 text-center border-t border-slate-100">
                    <Link
                      href="/partnerships"
                      onClick={() => setShowNotifMenu(false)}
                      className="text-[11px] text-blue-600 font-semibold hover:underline"
                    >
                      View All Partnerships Lifecycle &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
