import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { SocioSyncLogo } from './SocioSyncLogo';

export const HorizontalNav: React.FC = () => {
  const { role, user, logout } = useAuth();
  const navigate = useNavigate();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavItems = () => {
    if (role === 'admin') {
      return [
        { label: 'Registry Home', path: '/admin/home', icon: 'account_balance' },
        { label: 'Challenge Queue', path: '/admin/challenge-queue', icon: 'fact_check' },
        { label: 'Analytics Dashboard', path: '/admin/analytics', icon: 'query_stats' },
        { label: 'Assigned Challenges', path: '/university/assigned-challenges', icon: 'assignment' },
        { label: 'Projects', path: '/university/projects', icon: 'view_kanban' },
        { label: 'Opportunities', path: '/industry/opportunities', icon: 'travel_explore' },
        { label: 'Collaborations', path: '/industry/collaborations', icon: 'handshake' },
        { label: 'Citizen Portal', path: '/citizen/home', icon: 'groups' },
      ];
    } else if (role === 'industry') {
      return [
        { label: 'Industry Home', path: '/industry/home', icon: 'account_balance' },
        { label: 'Browse Opportunities', path: '/industry/opportunities', icon: 'travel_explore' },
        { label: 'My Collaborations', path: '/industry/collaborations', icon: 'handshake' },
      ];
    } else if (role === 'citizen') {
      return [
        { label: 'Citizen Home', path: '/citizen/home', icon: 'account_balance' },
        { label: 'File Civic Challenge', path: '/citizen/submit-challenge', icon: 'add_circle' },
      ];
    } else {
      return [
        { label: 'University Home', path: '/university/home', icon: 'account_balance' },
        { label: 'Assigned Challenges', path: '/university/assigned-challenges', icon: 'assignment' },
        { label: 'My Projects', path: '/university/projects', icon: 'view_kanban' },
        { label: 'Project Detail', path: '/university/project-detail', icon: 'description' },
      ];
    }
  };

  const navItems = getNavItems();

  const getPortalLabel = () => {
    switch (role) {
      case 'admin':      return 'Administration';
      case 'industry':   return 'Industry Portal';
      case 'citizen':    return 'Citizen Portal';
      case 'university': return 'University Portal';
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* ── Top Horizontal Navigation Header Bar ── */}
      <header
        className="w-full sticky top-0 z-40 transition-all shadow-md"
        style={{
          background: '#2D4A2D',
          borderBottom: '1px solid rgba(74,103,65,0.45)',
        }}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-6 py-2.5 flex items-center justify-between gap-4">
          
          {/* 1. Left: Branding & Portal Tag */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl transition-all cursor-pointer"
              style={{
                color: '#E8F0E4',
                background: 'rgba(74,103,65,0.3)',
                border: '1px solid rgba(74,103,65,0.5)',
              }}
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-xl">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <div className="flex flex-col">
              <SocioSyncLogo size="sm" showText={true} showSubtitle={false} variant="white" />
              <div className="hidden sm:flex items-center gap-1.5 mt-0.5 pl-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
                <span className="font-mono text-[9px] uppercase tracking-widest font-semibold" style={{ color: '#E8F0E4', opacity: 0.7 }}>
                  {getPortalLabel()} • v2.0
                </span>
              </div>
            </div>
          </div>

          {/* 2. Center: Horizontal Navigation Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-1.5 overflow-x-auto py-1 px-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-2xl flex items-center gap-2 font-medium text-xs whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'font-bold shadow-sm'
                      : 'hover:opacity-100'
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
                        background: 'rgba(212,160,23,0.18)',
                        color: '#D4A017',
                        border: '1px solid rgba(212,160,23,0.5)',
                        boxShadow: '0 0 16px rgba(212,160,23,0.15)',
                      }
                    : {
                        color: 'rgba(232,240,228,0.8)',
                        background: 'transparent',
                        border: '1px solid transparent',
                      }
                }
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  if (!el.getAttribute('style')?.includes('rgba(212, 160, 23, 0.18)')) {
                    el.style.background = 'rgba(74,103,65,0.35)';
                    el.style.color = '#E8F0E4';
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  if (!el.getAttribute('style')?.includes('rgba(212, 160, 23, 0.18)')) {
                    el.style.background = 'transparent';
                    el.style.color = 'rgba(232,240,228,0.8)';
                  }
                }}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* 3. Right: Representative Chip, Search, Actions & Profile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Representative User Badge (Matching Screenshot) */}
            <div
              className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-2xl relative overflow-hidden transition-all duration-300"
              style={{
                background: 'rgba(74,103,65,0.25)',
                border: '1px solid rgba(74,103,65,0.4)',
              }}
            >
              <div
                className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"
                title="Active Session"
              />
              <div className="flex flex-col text-left">
                <span className="font-mono text-[9px] uppercase tracking-wider font-bold leading-tight" style={{ color: '#D4A017' }}>
                  REPRESENTATIVE
                </span>
                <span className="font-bold text-xs leading-tight truncate max-w-[130px]" style={{ color: '#E8F0E4' }}>
                  {user?.name || role}
                </span>
                <span className="text-[10px] leading-tight truncate max-w-[130px]" style={{ color: 'rgba(232,240,228,0.6)' }}>
                  {user?.organizationName || user?.institution || 'SocioSync Network'}
                </span>
              </div>
            </div>

            {/* Quick Search */}
            <button
              onClick={() => setShowSearchModal(true)}
              className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                color: 'rgba(232,240,228,0.8)',
                background: 'rgba(74,103,65,0.3)',
                border: '1px solid rgba(74,103,65,0.45)',
              }}
              title="Search records (Cmd+K)"
            >
              <span className="material-symbols-outlined text-sm" style={{ color: '#D4A017' }}>search</span>
              <span className="hidden lg:inline text-[11px]">SEARCH</span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2 rounded-full p-1.5 sm:px-2.5 sm:py-1.5 transition-all text-left group cursor-pointer"
                style={{
                  background: 'rgba(74,103,65,0.3)',
                  border: '1px solid rgba(74,103,65,0.45)',
                }}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: '#C8960C' }}
                >
                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ color: '#1A2614', fontVariationSettings: "'FILL' 1" }}
                  >
                    shield_person
                  </span>
                </div>
                <span className="material-symbols-outlined text-xs" style={{ color: 'rgba(232,240,228,0.6)' }}>
                  expand_more
                </span>
              </button>

              {/* Dropdown Menu */}
              {showRoleMenu && (
                <div
                  className="absolute right-0 mt-2.5 w-72 rounded-2xl shadow-2xl z-50 p-4 text-xs space-y-3 animate-slide-up"
                  style={{
                    background: '#F5F3EF',
                    border: '1px solid rgba(58,92,53,0.25)',
                    boxShadow: '0 20px 40px rgba(45,74,45,0.3)',
                  }}
                >
                  <div className="pb-3" style={{ borderBottom: '1px solid rgba(58,92,53,0.15)' }}>
                    <p className="font-mono text-[10px] uppercase tracking-wider mb-1 font-semibold" style={{ color: '#4A7C59' }}>
                      Authenticated Identity
                    </p>
                    <p className="font-bold text-sm" style={{ color: '#1A2614' }}>{user?.name || 'Authorized User'}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: '#6B7B5E' }}>{user?.institution || user?.organizationName}</p>
                    {user?.designation && (
                      <p className="text-[11px] font-mono mt-1" style={{ color: '#6B7B5E' }}>{user?.designation}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between font-mono text-[11px] px-1">
                    <span style={{ color: '#6B7B5E' }}>Access Tier:</span>
                    <span
                      className="font-bold uppercase px-2.5 py-0.5 rounded-full"
                      style={{ color: '#2D4A2D', background: 'rgba(45,74,45,0.1)', border: '1px solid rgba(45,74,45,0.25)' }}
                    >
                      {role}
                    </span>
                  </div>

                  <div className="pt-2" style={{ borderTop: '1px solid rgba(58,92,53,0.15)' }}>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider font-bold transition-all cursor-pointer"
                      style={{
                        color: '#D4860A',
                        border: '1px solid rgba(212,134,10,0.3)',
                        background: 'rgba(212,134,10,0.05)',
                      }}
                    >
                      <span className="material-symbols-outlined text-sm">logout</span>
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Mobile Navigation Drawer ── */}
        {isMobileMenuOpen && (
          <div
            className="xl:hidden px-4 py-3 space-y-2 border-t border-[#3A5C35]/50 animate-fade-in"
            style={{ background: '#253E25' }}
          >
            {/* Mobile Representative Chip */}
            <div
              className="p-3 rounded-2xl mb-3 flex items-center justify-between"
              style={{
                background: 'rgba(74,103,65,0.25)',
                border: '1px solid rgba(74,103,65,0.4)',
              }}
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold block" style={{ color: '#D4A017' }}>
                  REPRESENTATIVE
                </span>
                <p className="font-bold text-xs" style={{ color: '#E8F0E4' }}>{user?.name || role}</p>
                <p className="text-[11px]" style={{ color: 'rgba(232,240,228,0.6)' }}>{user?.organizationName || user?.institution}</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {/* Mobile Nav Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-xl flex items-center gap-2.5 font-medium text-xs transition-all ${
                      isActive ? 'font-bold' : ''
                    }`
                  }
                  style={({ isActive }) =>
                    isActive
                      ? {
                          background: 'rgba(212,160,23,0.18)',
                          color: '#D4A017',
                          border: '1px solid rgba(212,160,23,0.5)',
                        }
                      : {
                          color: 'rgba(232,240,228,0.8)',
                          background: 'rgba(74,103,65,0.15)',
                        }
                  }
                >
                  <span className="material-symbols-outlined text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            {/* Mobile Platform Footer */}
            <div className="pt-3 mt-2 border-t border-[#3A5C35]/40 flex items-center justify-between text-[10px] font-mono" style={{ color: 'rgba(232,240,228,0.5)' }}>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xs" style={{ color: '#D4A017' }}>eco</span>
                SocioSync Platform v2.0
              </span>
              <span>Civic Innovation • ISO 27001</span>
            </div>
          </div>
        )}
      </header>

      {/* ── Search Modal ── */}
      {showSearchModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 animate-fade-in"
          style={{ background: 'rgba(26,38,20,0.75)', backdropFilter: 'blur(8px)' }}
        >
          <div
            className="w-full max-w-xl rounded-3xl p-6 relative animate-slide-up"
            style={{
              background: '#F5F3EF',
              border: '1px solid rgba(58,92,53,0.25)',
              boxShadow: '0 25px 50px rgba(45,74,45,0.35)',
            }}
          >
            <div className="flex items-center justify-between pb-3 mb-4" style={{ borderBottom: '1px solid rgba(58,92,53,0.15)' }}>
              <div className="flex items-center gap-2 font-bold text-base" style={{ color: '#1A2614' }}>
                <span className="material-symbols-outlined" style={{ color: '#D4A017' }}>search</span>
                <span>Registry Record Search</span>
              </div>
              <button
                onClick={() => setShowSearchModal(false)}
                className="font-mono text-xs px-2 py-1 rounded-lg transition-colors cursor-pointer"
                style={{ color: '#6B7B5E', background: '#E8E4DC', border: '1px solid rgba(58,92,53,0.2)' }}
              >
                ESC
              </button>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Tracking ID, keyword, lab, or sector..."
              className="w-full rounded-2xl px-4 py-3 font-sans text-sm focus:outline-none mb-4 transition-all"
              style={{
                background: '#FAFAF8',
                border: '1px solid rgba(58,92,53,0.2)',
                color: '#1A2614',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#4A6741')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(58,92,53,0.2)')}
              autoFocus
            />

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              <p className="font-mono text-[11px] uppercase tracking-wider mb-2 font-semibold" style={{ color: '#6B7B5E' }}>
                Quick Direct Navigation
              </p>
              {navItems.slice(0, 4).map((item) => (
                <div
                  key={item.path}
                  onClick={() => {
                    setShowSearchModal(false);
                    navigate(item.path);
                  }}
                  className="p-3 rounded-2xl cursor-pointer flex items-center justify-between transition-all"
                  style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.15)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(74,103,65,0.4)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(58,92,53,0.15)'; }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base" style={{ color: '#D4A017' }}>{item.icon}</span>
                    <p className="font-bold text-sm" style={{ color: '#1A2614' }}>{item.label}</p>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full ss-badge-published">
                    OPEN →
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
