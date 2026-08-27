import React from 'react';
import { 
  X, 
  Cpu, 
  AlertTriangle, 
  MapPin, 
  GraduationCap, 
  Copy, 
  CheckCircle, 
  Layers, 
  Clock, 
  FileText 
} from 'lucide-react';

export default function AIAnalysisModal({ problem, onClose, onStatusChange }) {
  if (!problem) return null;

  const {
    title,
    description,
    location,
    category,
    priority,
    status,
    imageUrl,
    isDuplicate,
    similarityScore,
    duplicateOf,
    assignedDepartment,
    aiMetadata,
    createdAt
  } = problem;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '10px', color: '#818cf8' }}>
              <Cpu size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Full AI Diagnostic & Routing Audit
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Report ID: {problem._id} • Logged on {new Date(createdAt).toLocaleString()}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.4rem' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Main Complaint Overview */}
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '0.75rem' }}>
              {description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#38bdf8' }}>
              <MapPin size={16} />
              {location}
            </div>
          </div>

          {/* Image preview if exists */}
          {imageUrl && (
            <div style={{ borderRadius: '12px', overflow: 'hidden', maxHeight: '240px', background: '#000' }}>
              <img src={imageUrl} alt="Complaint Evidence" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}

          {/* AI Metrics Grid */}
          <div className="grid-2">
            {/* Category & Confidence */}
            <div className="glass-panel" style={{ padding: '1rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>1. AI Categorization</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#38bdf8' }}>{category}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                Classification Confidence: <strong>{aiMetadata?.confidence || 88}%</strong>
              </div>
            </div>

            {/* Priority & Factors */}
            <div className="glass-panel" style={{ padding: '1rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>2. Urgency Priority Assessment</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                <span className={`badge-priority ${priority}`}>{priority} PRIORITY</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Score: {aiMetadata?.priorityScore || 5}/10</span>
              </div>
            </div>
          </div>

          {/* Duplicate Analysis Section */}
          <div className="glass-panel" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Copy size={18} color="#c084fc" />
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>3. AI Duplicate Detection Scan</h4>
            </div>

            {isDuplicate ? (
              <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '10px', padding: '0.85rem' }}>
                <div style={{ color: '#f87171', fontWeight: 700, fontSize: '0.9rem' }}>
                  ⚠️ DUPLICATE COMPLAINT DETECTED ({similarityScore}% text overlap)
                </div>
                {duplicateOf && typeof duplicateOf === 'object' && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Original Linked Problem: <strong>"{duplicateOf.title}"</strong> logged in {duplicateOf.location}.
                  </div>
                )}
              </div>
            ) : (
              <div style={{ color: '#4ade80', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle size={16} />
                No matching duplicate complaints identified in MongoDB database.
              </div>
            )}
          </div>

          {/* University Department Routing */}
          {assignedDepartment && (
            <div className="glass-panel" style={{ padding: '1rem', border: '1px solid rgba(168, 85, 247, 0.4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#c084fc', marginBottom: '0.6rem' }}>
                <GraduationCap size={20} />
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>4. Routed University Department</h4>
              </div>

              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                {assignedDepartment.departmentName}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', fontSize: '0.85rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                <div><strong>Lead Faculty:</strong> {assignedDepartment.headOfDept}</div>
                <div><strong>Official Contact:</strong> {assignedDepartment.email}</div>
                <div><strong>Building Location:</strong> {assignedDepartment.location}</div>
                <div><strong>Estimated Resolution:</strong> {assignedDepartment.estimatedResolutionTime}</div>
              </div>

              <div style={{ marginTop: '0.75rem', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem' }}>
                <strong style={{ color: '#a855f7' }}>Department Action Plan:</strong> {assignedDepartment.actionPlan}
              </div>
            </div>
          )}

          {/* Quick Action Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Update Status:</span>
              <select 
                className="form-select"
                value={status}
                onChange={(e) => onStatusChange && onStatusChange(problem._id, e.target.value)}
                style={{ width: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
              >
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Duplicate">Duplicate</option>
              </select>
            </div>

            <button className="btn-secondary" onClick={onClose}>
              Close Modal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
