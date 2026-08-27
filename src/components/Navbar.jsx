import React from 'react';
import { 
  Zap, 
  LayoutDashboard, 
  PlusCircle, 
  ListFilter, 
  GraduationCap, 
  ShieldCheck 
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <a href="#" className="brand-logo" onClick={() => setActiveTab('dashboard')}>
          <div style={{
            background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
            padding: '0.5rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Zap size={20} color="white" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>CivicAI Engine</span>
              <span className="brand-badge">JS AI 2.0</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400 }}>
              Problem Management & Routing System
            </div>
          </div>
        </a>

        <div className="nav-links">
          <button 
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          
          <button 
            className={`nav-link ${activeTab === 'problems' ? 'active' : ''}`}
            onClick={() => setActiveTab('problems')}
          >
            <ListFilter size={18} />
            Problem Triage
          </button>

          <button 
            className={`nav-link ${activeTab === 'routing' ? 'active' : ''}`}
            onClick={() => setActiveTab('routing')}
          >
            <GraduationCap size={18} />
            University Routing
          </button>
          
          <button 
            className="btn-primary"
            onClick={() => setActiveTab('submit')}
          >
            <PlusCircle size={18} />
            Report Issue
          </button>
        </div>
      </div>
    </nav>
  );
}
