import React from 'react';

const CATEGORY_COLORS = {
  'Water Management': '#38bdf8',
  'Sanitation': '#fb923c',
  'Agriculture': '#4ade80',
  'Road and Transport': '#f43f5e',
  'Electricity': '#facc15',
  'General': '#a855f7'
};

export function CategoryBarChart({ data = [] }) {
  const maxCount = Math.max(...data.map(d => d.count), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {data.map(item => {
        const percentage = Math.round((item.count / maxCount) * 100);
        const color = CATEGORY_COLORS[item.category] || '#6366f1';

        return (
          <div key={item.category}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.category}</span>
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                {item.count} complaints ({percentage}%)
              </span>
            </div>
            <div style={{ height: '10px', width: '100%', background: 'rgba(255,255,255,0.06)', borderRadius: '6px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  height: '100%', 
                  width: `${percentage}%`, 
                  background: `linear-gradient(90deg, ${color}, ${color}dd)`,
                  borderRadius: '6px',
                  transition: 'width 0.6s ease'
                }} 
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StatusDistribution({ data = [] }) {
  return (
    <div className="grid-3" style={{ gap: '0.75rem' }}>
      {data.map(item => (
        <div 
          key={item.status} 
          className="glass-panel" 
          style={{ padding: '0.85rem', textAlign: 'center' }}
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.status}</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
            {item.count}
          </div>
        </div>
      ))}
    </div>
  );
}
