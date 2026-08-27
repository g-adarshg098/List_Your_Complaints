import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SubmitProblem from './pages/SubmitProblem';
import ProblemList from './pages/ProblemList';
import UniversityRouting from './pages/UniversityRouting';
import { Cpu, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
        {activeTab === 'submit' && <SubmitProblem setActiveTab={setActiveTab} />}
        {activeTab === 'problems' && <ProblemList />}
        {activeTab === 'routing' && <UniversityRouting />}
      </main>

      <footer style={{
        background: 'rgba(17, 24, 39, 0.9)',
        borderTop: '1px solid var(--border-color)',
        padding: '1.25rem 2rem',
        textAlign: 'center',
        fontSize: '0.85rem',
        color: 'var(--text-secondary)',
        marginTop: '3rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          <Cpu size={16} color="#818cf8" />
          <span>AI-Enabled Problem Management Module Prototype</span>
          <span>•</span>
          <span>Built for SIH College Prototype</span>
        </div>
      </footer>
    </div>
  );
}
