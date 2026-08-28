import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { SocioSyncLogo } from './SocioSyncLogo';

interface SidebarNavProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  isOpen = false,
  onClose,
}) => {
  const { role, user } = useAuth();

  const getNavItems = () => {
    if (role === 'admin') {
      return [
        { label: 'Registry Home', path: '/admin/home', icon: 'account_balance' },
        { label: 'Challenge Queue', path: '/admin/challenge-queue', icon: 'fact_check' },
        { label: 'Analytics Dashboard', path: '/admin/analytics', icon: 'query_stats' },
        { section: 'Academic Management' },
        { label: 'Assigned Challenges', path: '/university/assigned-challenges', icon: 'assignment' },
        { label: 'Project Kanban', path: '/university/projects', icon: 'view_kanban' },
        { label: 'Project Detail View', path: '/university/project-detail', icon: 'description' },
        { section: 'Industry Alliances' },
        { label: 'Browse Opportunities', path: '/industry/opportunities', icon: 'travel_explore' },
        { label: 'My Collaborations', path: '/industry/collaborations', icon: 'handshake' },
        { section: 'Civil Society Intake' },
        { label: 'Citizen Home', path: '/citizen/home', icon: 'groups' },
        { label: 'File Challenge', path: '/citizen/submit-challenge', icon: 'add_circle' },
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

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-[#1A2614]/60 backdrop-blur-sm z-40 md:hidden animate-fade-in"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-64 z-50 flex flex-col py-5 transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: '#2D4A2D', borderRight: '1px solid rgba(74,103,65,0.45)' }}
      >
        {/* Brand Header */}
        <div className="px-5 mb-5 border-b border-[#3A5C35]/50 pb-5">
          <SocioSyncLogo size="md" showText={true} showSubtitle={false} variant="white" />
          <div className="flex items-center gap-1.5 mt-2 pl-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
            <span className="font-mono text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#E8F0E4', opacity: 0.7 }}>
              {getPortalLabel()}
            </span>
          </div>
        </div>

        {/* User Identity Chip */}
        <div
          className="mx-3 mb-4 p-3 rounded-2xl relative overflow-hidden group transition-all duration-300"
          style={{
            background: 'rgba(74,103,65,0.25)',
            border: '1px solid rgba(74,103,65,0.4)',
          }}
        >
          <div
            className="absolute top-0 right-0 w-20 h-20 rounded-full blur-xl opacity-20 group-hover:opacity-30 transition-opacity"
            style={{ background: '#D4A017' }}
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[10px] uppercase tracking-wider font-semibold" style={{ color: '#D4A017' }}>
                Representative
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="font-bold text-xs truncate" style={{ color: '#E8F0E4' }}>
              {user?.name}
            </p>
            <p className="text-[11px] truncate mt-0.5" style={{ color: 'rgba(232,240,228,0.6)' }}>
              {user?.institution || user?.organizationName}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-0.5 overflow-y-auto px-3">
          {navItems.map((item, idx) => {
            if ('section' in item && item.section) {
              return (
                <div
                  key={`sec-${idx}`}
                  className="px-3 pt-4 pb-1.5 font-mono text-[10px] uppercase tracking-wider font-semibold"
                  style={{ color: 'rgba(232,240,228,0.45)' }}
                >
                  {item.section}
                </div>
              );
            }

            if ('path' in item && item.path) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose && onClose()}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-xl flex items-center gap-3 font-medium text-xs transition-all duration-200 ${
                      isActive
                        ? 'font-semibold border-l-2'
                        : 'hover:opacity-100'
                    }`
                  }
                  style={({ isActive }) => isActive
                    ? {
                        background: 'rgba(212,160,23,0.18)',
                        color: '#D4A017',
                        borderColor: '#D4A017',
                        boxShadow: '0 0 16px rgba(212,160,23,0.12)',
                      }
                    : {
                        color: 'rgba(232,240,228,0.7)',
                        background: 'transparent',
                      }
                  }
                  onMouseEnter={e => {
                    const el = e.currentTarget;
                    if (!el.classList.contains('border-l-2')) {
                      el.style.background = 'rgba(74,103,65,0.3)';
                      el.style.color = '#E8F0E4';
                    }
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget;
                    if (!el.classList.contains('border-l-2')) {
                      el.style.background = 'transparent';
                      el.style.color = 'rgba(232,240,228,0.7)';
                    }
                  }}
                >
                  <span className="material-symbols-outlined text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              );
            }
            return null;
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto px-4 pt-3" style={{ borderTop: '1px solid rgba(74,103,65,0.35)' }}>
          <div className="flex flex-col gap-1 text-[11px] font-mono" style={{ color: 'rgba(232,240,228,0.45)' }}>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm" style={{ color: '#D4A017' }}>eco</span>
              SocioSync Platform v2.0
            </span>
            <span className="text-[10px] mt-0.5" style={{ color: 'rgba(232,240,228,0.3)' }}>
              Civic Innovation • ISO 27001
            </span>
          </div>
        </div>
      </aside>
    </>
  );
};
