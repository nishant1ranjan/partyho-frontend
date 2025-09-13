import React from 'react';

export default function HeroSection() {
  return (
    <section style={{
      width: '100%',
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #ff6ec4 0%, #7873f5 100%)',
      color: '#fff',
      padding: '4rem 1rem 2rem 1rem',
      position: 'relative',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: 12, letterSpacing: '-1px', textShadow: '0 2px 12px #0004' }}>
        Find <span style={{ color: 'var(--accent)' }}>YourVibe Tribe</span>
      </h1>
      <p style={{ fontSize: '1.25rem', maxWidth: 540, margin: '0 auto 2rem auto', color: '#fff', fontWeight: 500 }}>
        Discover verified, curated social gatherings. Connect with like-minded people. Create unforgettable memories. ✨
      </p>
      <div style={{ display: 'flex', gap: 18, justifyContent: 'center', marginBottom: 32 }}>
        <a href="#explore" className="btn-primary">Discover Events</a>
        <a href="#host" className="btn-primary" style={{ background: 'linear-gradient(90deg, #ff6ec4 0%, var(--accent) 100%)', color: '#fff' }}>Host an Event</a>
      </div>
  {/* Removed hero image for a cleaner look */}
    </section>
  );
}
