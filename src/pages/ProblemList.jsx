import React, { useState, useEffect } from 'react';
import ProblemCard from '../components/ProblemCard';
import AIAnalysisModal from '../components/AIAnalysisModal';
import { fetchProblems, updateProblemStatus } from '../services/api';
import { Search, Filter, RefreshCw, ListFilter } from 'lucide-react';

export default function ProblemList() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProblem, setSelectedProblem] = useState(null);

  const [filters, setFilters] = useState({
    status: 'All',
    category: 'All',
    priority: 'All',
    search: ''
  });

  const loadProblems = async () => {
    setLoading(true);
    try {
      const res = await fetchProblems(filters);
      if (res.success) {
        setProblems(res.data);
      }
    } catch (err) {
      console.error('Failed to load problems:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblems();
  }, [filters.status, filters.category, filters.priority]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadProblems();
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateProblemStatus(id, newStatus);
      loadProblems();
      if (selectedProblem && selectedProblem._id === id) {
        setSelectedProblem(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Page Title & Search Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Problem Triage & Resolution Board
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            Inspect AI prioritized grievances, handle duplicate flags, and route status updates.
          </p>
        </div>

        <button className="btn-secondary" onClick={loadProblems}>
          <RefreshCw size={16} />
          Reload List
        </button>
      </div>

      {/* Filter Control Bar */}
      <div className="glass-card" style={{ padding: '1rem 1.25rem' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '1rem', alignItems: 'center' }}>
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search by title, location or keywords..."
              style={{ paddingLeft: '2.5rem' }}
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>

          {/* Status Filter */}
          <select 
            className="form-select"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="All">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Duplicate">Duplicate</option>
          </select>

          {/* Category Filter */}
          <select 
            className="form-select"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="All">All Categories</option>
            <option value="Water Management">Water Management</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Road and Transport">Road & Transport</option>
            <option value="Electricity">Electricity</option>
            <option value="General">General</option>
          </select>

          {/* Priority Filter */}
          <select 
            className="form-select"
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="All">All Priorities</option>
            <option value="HIGH">HIGH Priority</option>
            <option value="MEDIUM">MEDIUM Priority</option>
            <option value="LOW">LOW Priority</option>
          </select>

          <button type="submit" className="btn-primary" style={{ padding: '0.75rem 1rem' }}>
            <Filter size={16} />
            Filter
          </button>
        </form>
      </div>

      {/* Problem Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
          <RefreshCw size={32} className="ai-pulse" style={{ marginBottom: '0.75rem' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Loading problems...</p>
        </div>
      ) : problems.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
          <ListFilter size={40} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
          <h3>No matching problem records found.</h3>
          <p style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>Try clearing your filters or search keywords.</p>
        </div>
      ) : (
        <div className="grid-3">
          {problems.map(problem => (
            <ProblemCard 
              key={problem._id} 
              problem={problem} 
              onSelect={(p) => setSelectedProblem(p)}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {/* AI Detailed Breakdown Modal */}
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
