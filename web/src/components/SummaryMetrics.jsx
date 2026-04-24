import React from 'react';

export function SummaryMetrics({ summary }) {
  if (!summary) return null;

  return (
    <div className="metrics-row fade-in">
      <div className="metric-card">
        <div className="metric-value">{summary.total_trees}</div>
        <div className="metric-label">Total Trees</div>
      </div>
      <div className="metric-card">
        <div className="metric-value" style={{ color: summary.total_cycles > 0 ? 'var(--warning-color)' : 'var(--accent-color)' }}>
          {summary.total_cycles}
        </div>
        <div className="metric-label">Total Cycles</div>
      </div>
      <div className="metric-card">
        <div className="metric-value" style={{ color: 'var(--success-color)' }}>
          {summary.largest_tree_root || 'N/A'}
        </div>
        <div className="metric-label">Largest Tree Root</div>
      </div>
    </div>
  );
}
