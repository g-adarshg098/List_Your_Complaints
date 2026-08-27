import React, { useState, useEffect } from 'react';
import MetricCard from '../components/MetricCard';
import { CategoryBarChart, StatusDistribution } from '../components/Charts';
import ProblemCard from '../components/ProblemCard';
import AIAnalysisModal from '../components/AIAnalysisModal';
import { fetchDashboardStats, updateProblemStatus } from '../services/api';
import { 
  FileText, 
  AlertTriangle, 
  Copy, 
  CheckCircle2, 
  GraduationCap, 
  TrendingUp, 
  RefreshCw,
  PlusCircle
} from 'lucide-react';

export default function Dashboard({ setActiveTab }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedProblem, setSelectedProblem] = useState(null);

  const loadStats = async () => {
    setLoading(true);
    try {
      const res = await fetchDashboardStats();
      if (res.success) {
        setStats(res.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateProblemStatus(id, newStatus);
      loadStats(); // reload stats after status update
    } catch (err) {
      alert('Failed to update problem status');
    }
  };

  if (loading && !stats) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <RefreshCw size={36} className="ai-pulse" style={{ marginBottom: '1rem' }} />
        <h3 style={{ color: 'var(--text-secondary)' }}>Loading AI Dashboard Analytics...</h3>
      </div>
    );
  }

  const { summary, byCategory, byStatus, byLocation, byDepartment, recentActivity } = stats || {};

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
            Problem Management Executive Dashboard
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            Real-time citizen problem categorization, duplicate detection & university department routing analytics.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={loadStats}>
            <RefreshCw size={16} />
            Refresh Stats
          </button>

          <button className="btn-primary" onClick={() => setActiveTab('submit')}>
            <PlusCircle size={16} />
            New Complaint
          </button>
        </div>
      </div>

      {/* Top Stat Metric Cards (Required: Total, High Priority, Duplicates, Status, Category) */}
      <div className="grid-4">
        <MetricCard 
          title="Total Problems Submitted" 
          value={summary?.total || 0} 
          subtext="All citizen grievances" 
          icon={FileText} 
          color="#38bdf8" 
        />
        
        <MetricCard 
          title="High Priority Escalations" 
          value={summary?.highPriority || 0} 
          subtext="Immediate intervention needed" 
          icon={AlertTriangle} 
          color="#f43f5e" 
        />

        <MetricCard 
          title="Duplicates Identified" 
          value={summary?.duplicates || 0} 
          subtext="AI similarity scan flagged" 
          icon={Copy} 
          color="#c084fc" 
        />

        <MetricCard 
          title="Resolution Rate" 
          value={`${summary?.resolutionRate || 0}%`} 
          subtext={`${summary?.resolved || 0} Problems Resolved`} 
          icon={CheckCircle2} 
          color="#4ade80" 
        />
      </div>

      {/* Main Charts & Analytics Section */}
      <div className="grid-2">
        {/* Category Breakdown Bar Chart */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Problems by Category</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Auto-classified by AI</span>
          </div>
          <CategoryBarChart data={byCategory} />
        </div>

        {/* Status Distribution */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Status Metrics Breakdown</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Workflow status</span>
            </div>
            <StatusDistribution data={byStatus} />
          </div>

          {/* Top Locations Summary */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
              Top Problem Locations Reported
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {byLocation?.map(loc => (
                <span key={loc.location} className="glass-panel" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                  📍 {loc.location} ({loc.count})
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* University Department Routing Overview */}
      <div className="glass-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <GraduationCap size={22} color="#a855f7" />
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Routed University Department Workload</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Automated department assignment for expert resolution</p>
          </div>
        </div>

        <div className="grid-3" style={{ gap: '1rem' }}>
          {byDepartment?.map(dept => (
            <div key={dept.departmentName} className="glass-panel" style={{ padding: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#c084fc', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                {dept.departmentCode}
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.3rem 0' }}>
                {dept.departmentName}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Head: {dept.headOfDept}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{dept.count} Routed Complaints</span>
                {dept.highPriority > 0 && (
                  <span style={{ color: '#fb7185', fontWeight: 600 }}>{dept.highPriority} High Priority</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Problems Stream */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Recent Problem Submissions</h2>
          <button className="btn-secondary" style={{ fontSize: '0.85rem' }} onClick={() => setActiveTab('problems')}>
            View All Problems →
          </button>
        </div>

        <div className="grid-3">
          {recentActivity?.map(prob => (
            <ProblemCard 
              key={prob._id} 
              problem={prob} 
              onSelect={(p) => setSelectedProblem(p)}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      </div>

      {/* Modal Detailed AI View */}
      {selectedProblem && (
        <AIAnalysisModal 
          problem={selectedProblem} 
          onClose={() => setSelectedProblem(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
