import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { SidebarNav } from '../common/SidebarNav';
import { LetterheadHeader } from '../common/LetterheadHeader';

export const PortalLayout: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="min-h-screen flex relative" style={{ background: '#F5F3EF', color: '#2C3B28' }}>
      {/* SocioSync Biophilic Ambient Glow Mesh */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(74,103,65,0.07)' }} />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(212,160,23,0.05)' }} />
        <div className="absolute top-2/3 right-10 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(45,74,45,0.04)' }} />
      </div>

      {/* Role-aware Sidebar Navigation */}
      <SidebarNav
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen z-10 min-w-0">
        <LetterheadHeader onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 w-full max-w-[1360px] mx-auto p-4 md:p-6 lg:p-8 min-w-0 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
