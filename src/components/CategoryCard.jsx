import React from 'react';

export default function CategoryCard({ emoji, title, desc, count }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.08)',
      borderRadius: 18,
      padding: '1.2rem 1.1rem',
      minWidth: 160,
      maxWidth: 180,
      margin: '0 0.5rem',
      boxShadow: '0 2px 8px #0001',
      textAlign: 'center',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ fontSize: '2.1rem', marginBottom: 8 }}>{emoji}</div>
      <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: '0.98rem', color: 'var(--accent2)', marginBottom: 6 }}>{desc}</div>
      <div style={{ fontSize: '0.95rem', color: 'var(--accent)' }}>{count} events</div>
    </div>
  );
}
