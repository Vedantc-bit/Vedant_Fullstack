import React from 'react';

export function BadgeGroup({ title, items, type = 'error' }) {
  if (!items || items.length === 0) return null;

  return (
    <div style={{ marginBottom: '1.5rem' }} className="fade-in">
      <h3>{title} <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>({items.length})</span></h3>
      <div className="badge-group">
        {items.map((item, idx) => (
          <span key={idx} className={`badge ${type}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
