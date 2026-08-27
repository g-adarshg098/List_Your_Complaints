import React from 'react';
import { 
  MapPin, 
  AlertTriangle, 
  Copy, 
  GraduationCap, 
  ExternalLink, 
  Clock,
  Droplet,
  Trash2,
  Sprout,
  Truck,
  Zap,
  HelpCircle
} from 'lucide-react';

const CATEGORY_ICONS = {
  'Water Management': Droplet,
  'Sanitation': Trash2,
  'Agriculture': Sprout,
  'Road and Transport': Truck,
  'Electricity': Zap,
  'General': HelpCircle
};

export default function ProblemCard({ problem, onSelect, onStatusChange }) {
  const CategoryIcon = CATEGORY_ICONS[problem.category] || HelpCircle;

  return (
    <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Header Badges */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className={`badge-priority ${problem.priority}`}>
            <AlertTriangle size={12} />
            {problem.priority} Priority
          </span>
          <span className="badge-category">
            <CategoryIcon size={14} />
            {problem.category}
          </span>
        </div>

        {problem.isDuplicate && (
          <span className="badge-duplicate">
            <Copy size={12} />
            Duplicate ({problem.similarityScore}% match)
          </span>
        )}
      </div>

      {/* Main Title & Description */}
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem', lineHeight: '1.4' }}>
          {problem.title}
        </h3>
        <p style={{ 
          fontSize: '0.85rem', 
          color: 'var(--text-secondary)', 
          lineHeight: '1.5',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {problem.description}
        </p>
      </div>

      {/* Image Thumbnail if available */}
      {problem.imageUrl && (
        <div style={{ height: '140px', width: '100%', borderRadius: '10px', overflow: 'hidden', background: '#1e293b' }}>
          <img 
            src={problem.imageUrl} 
            alt={problem.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      )}

      {/* Location & Routing Info */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.5)',
        padding: '0.75rem',
        borderRadius: '10px',
        fontSize: '0.8rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
          <MapPin size={14} color="#38bdf8" />
          <strong style={{ color: 'var(--text-primary)' }}>Location:</strong> {problem.location}
        </div>

        {problem.assignedDepartment && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
            <GraduationCap size={14} color="#a855f7" />
            <strong style={{ color: 'var(--text-primary)' }}>Routed to:</strong> {problem.assignedDepartment.departmentName}
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div style={{
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        paddingTop: '0.5rem',
        borderTop: '1px solid var(--border-color)',
        gap: '0.5rem'
      }}>
        {/* Status Dropdown */}
        <select 
          className={`form-select status-badge status-${(problem.status || 'Submitted').replace(/\s+/g, '-')}`}
          value={problem.status}
          onChange={(e) => onStatusChange && onStatusChange(problem._id, e.target.value)}
          style={{ width: 'auto', padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
        >
          <option value="Submitted">Submitted</option>
          <option value="Under Review">Under Review</option>
          <option value="Assigned">Assigned</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Duplicate">Duplicate</option>
        </select>

        {/* View Details AI Modal Trigger */}
        <button 
          className="btn-secondary"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
          onClick={() => onSelect && onSelect(problem)}
        >
          AI Breakdown
          <ExternalLink size={14} />
        </button>
      </div>
    </div>
  );
}
