import React from 'react';

export function IdentityHeader({ data }) {
  if (!data) return null;

  return (
    <div className="card fade-in" style={{ marginBottom: '2rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <div>
        <span className="help-text" style={{ marginBottom: '0.25rem' }}>User ID</span>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{data.user_id}</div>
      </div>
      <div>
        <span className="help-text" style={{ marginBottom: '0.25rem' }}>Email ID</span>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{data.email_id}</div>
      </div>
      <div>
        <span className="help-text" style={{ marginBottom: '0.25rem' }}>Roll Number</span>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{data.college_roll_number}</div>
      </div>
    </div>
  );
}
