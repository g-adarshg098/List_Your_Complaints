import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { SocioSyncLogo } from './SocioSyncLogo';

interface LetterheadHeaderProps {
  onToggleSidebar?: () => void;
  title?: string;
}

export const LetterheadHeader: React.FC<LetterheadHeaderProps> = ({
  onToggleSidebar,
  title = 'SOCIOSYNC',
}) => {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* ── Top Header Bar: Dark Forest Green ── */}
      <header
        className="w-full px-4 md:px-8 py-3.5 sticky top-0 z-30 transition-all"
        style={{
          background: 'rgba(45,74,45,0.97)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(74,103,65,0.4)',
        }}
      >
        <div className="max-w-[1360px] mx-auto flex justify-between items-center w-full">
          {/* Left: Mobile Menu + Title */}
          <div className="flex items-center gap-4">
            <button
              onClick={onToggleSidebar}
              className="md:hidden p-2 rounded-xl transition-all"
              style={{
                color: '#E8F0E4',
                background: 'rgba(74,103,65,0.3)',
                border: '1px solid rgba(74,103,65,0.5)',
              }}
              aria-label="Toggle Navigation"
            >
              <span className="material-symbols-outlined text-xl">menu</span>
            </button>

            <div className="hidden md:block">
              <SocioSyncLogo size="sm" showText={true} showSubtitle={false} variant="white" />
            </div>

            <div className="flex flex-col md:hidden">
              <h1 className="font-sans text-base font-bold tracking-tight leading-none" style={{ color: '#E8F0E4' }}>
                {title}
              </h1>
              <span className="font-mono text-[10px] uppercase tracking-widest mt-0.5" style={{ color: 'rgba(232,240,228,0.5)' }}>
                Civic Innovation Platform
              </span>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2.5 md:gap-3">
            {/* Search Pill */}
            <button
              onClick={() => setShowSearchModal(true)}
              className="flex items-center gap-2 text-xs font-mono px-3.5 py-1.5 rounded-full transition-all duration-300"
              style={{
                color: 'rgba(232,240,228,0.75)',
                background: 'rgba(74,103,65,0.3)',
                border: '1px solid rgba(74,103,65,0.45)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(74,103,65,0.5)';
                (e.currentTarget as HTMLButtonElement).style.color = '#E8F0E4';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(74,103,65,0.3)';
                (e.currentTarget as HTMLButtonElement).style.color = 'rgba(232,240,228,0.75)';
              }}
            >
              <span className="material-symbols-outlined text-sm" style={{ color: '#D4A017' }}>search</span>
              <span className="hidden sm:inline">SEARCH</span>
              <span className="hidden md:inline-block px-1.5 py-0.5 rounded text-[10px]" style={{ background: 'rgba(74,103,65,0.5)', color: 'rgba(232,240,228,0.5)' }}>⌘K</span>
            </button>

            {/* Notifications */}
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center relative transition-all"
              style={{
                color: 'rgba(232,240,228,0.75)',
                background: 'rgba(74,103,65,0.3)',
                border: '1px solid rgba(74,103,65,0.45)',
              }}
              title="Notifications"
            >
              <span className="material-symbols-outlined text-lg">notifications</span>
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full animate-pulse"
                style={{ background: '#D4A017', boxShadow: '0 0 6px #D4A017' }}
              />
            </button>

            {/* User Profile Pill */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2.5 rounded-full px-3 py-1.5 transition-all text-left group"
                style={{
                  background: 'rgba(74,103,65,0.3)',
                  border: '1px solid rgba(74,103,65,0.45)',
                }}
              >
                {/* Avatar circle with amber ring */}
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: '#C8960C' }}
                >
                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ color: '#1A2614', fontVariationSettings: "'FILL' 1" }}
                  >
                    shield_person
                  </span>
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: '#D4A017' }}>
                    {role}
                  </span>
                  <span className="text-[10px] truncate max-w-[110px]" style={{ color: 'rgba(232,240,228,0.6)' }}>
                    {user?.name || 'Authorized User'}
                  </span>
                </div>
                <span className="material-symbols-outlined text-xs" style={{ color: 'rgba(232,240,228,0.5)' }}>
                  expand_more
                </span>
              </button>

              {/* Dropdown */}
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
                      className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider font-bold transition-all"
                      style={{
                        color: '#D4860A',
                        border: '1px solid rgba(212,134,10,0.3)',
                        background: 'rgba(212,134,10,0.05)',
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(212,134,10,0.12)';
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(212,134,10,0.05)';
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
      </header>

      {/* ── Search Modal ── */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 animate-fade-in"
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
                className="font-mono text-xs px-2 py-1 rounded-lg transition-colors"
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
              onFocus={e => (e.target.style.borderColor = '#4A6741')}
              onBlur={e => (e.target.style.borderColor = 'rgba(58,92,53,0.2)')}
              autoFocus
            />

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              <p className="font-mono text-[11px] uppercase tracking-wider mb-2 font-semibold" style={{ color: '#6B7B5E' }}>
                Recent Registry Queries
              </p>
              <div
                onClick={() => { setShowSearchModal(false); navigate('/university/assigned-challenges'); }}
                className="p-3 rounded-2xl cursor-pointer flex items-center justify-between transition-all"
                style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.15)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(74,103,65,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(58,92,53,0.15)'; }}
              >
                <div>
                  <p className="font-bold text-sm" style={{ color: '#1A2614' }}>CH-2026-8941: Solar Desalination</p>
                  <p className="text-xs mt-0.5" style={{ color: '#6B7B5E' }}>MIT Civic Tech Lab • Water Security</p>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full ss-badge-review">
                  CRITICAL
                </span>
              </div>
              <div
                onClick={() => { setShowSearchModal(false); navigate('/university/project-detail'); }}
                className="p-3 rounded-2xl cursor-pointer flex items-center justify-between transition-all"
                style={{ background: '#EDE9E3', border: '1px solid rgba(58,92,53,0.15)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(74,103,65,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(58,92,53,0.15)'; }}
              >
                <div>
                  <p className="font-bold text-sm" style={{ color: '#1A2614' }}>PRJ-2026-001: Bio-Composite Materials</p>
                  <p className="text-xs mt-0.5" style={{ color: '#6B7B5E' }}>Vulcan Materials Co-Dev • Approved</p>
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full ss-badge-published">
                  APPROVED
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
