import React from 'react';
import { 
  Cpu, 
  AlertOctagon, 
  CheckCircle2, 
  GraduationCap, 
  Layers, 
  Copy 
} from 'lucide-react';

export default function LiveAIPreview({ aiAnalysis, loading }) {
  if (loading) {
    return (
      <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
        <div className="ai-pulse" style={{ marginBottom: '0.75rem' }} />
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          JS AI Engine evaluating problem features...
        </div>
      </div>
    );
  }

  if (!aiAnalysis) {
    return (
      <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <Cpu size={32} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
        <p style={{ fontSize: '0.85rem' }}>
          Start typing title and description to see live AI categorization, priority assignment, and university routing.
        </p>
      </div>
    );
  }

  const { category, confidence, priority, isDuplicate, similarityScore, routing, matchedProblem } = aiAnalysis;

  return (
    <div className="glass-card animate-fade-in" style={{ borderColor: 'rgba(99, 102, 241, 0.4)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="ai-pulse" />
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Live AI Detection Results
          </h4>
        </div>
        <span style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', padding: '0.15rem 0.5rem', borderRadius: '6px', fontFamily: 'var(--font-mono)' }}>
          {confidence}% Confidence
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Category & Priority Grid */}
        <div className="grid-2" style={{ gap: '0.75rem' }}>
          <div className="glass-panel" style={{ padding: '0.75rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Detected Category</div>
            <div style={{ fontWeight: 700, color: '#38bdf8', fontSize: '0.95rem', marginTop: '0.2rem' }}>
              {category}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '0.75rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Assigned Priority</div>
            <div style={{ marginTop: '0.2rem' }}>
              <span className={`badge-priority ${priority}`}>{priority}</span>
            </div>
          </div>
        </div>

        {/* Duplicate Alert if matched */}
        {isDuplicate ? (
          <div style={{
            background: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: '10px',
            padding: '0.75rem',
            fontSize: '0.8rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#f87171', fontWeight: 700 }}>
              <Copy size={16} />
              Potential Duplicate Match Found ({similarityScore}% similarity)
            </div>
            {matchedProblem && (
              <div style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                Similar complaint logged: "{matchedProblem.title}" ({matchedProblem.location})
              </div>
            )}
          </div>
        ) : (
          <div style={{
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            borderRadius: '10px',
            padding: '0.6rem 0.75rem',
            fontSize: '0.8rem',
            color: '#4ade80',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            <CheckCircle2 size={16} />
            Unique complaint. No duplicates found in database.
          </div>
        )}

        {/* University Department Routing */}
        {routing && (
          <div className="glass-panel" style={{ padding: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#c084fc', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.3rem' }}>
              <GraduationCap size={16} />
              Automated University Department Route
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {routing.departmentName}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Lead: {routing.headOfDept}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
