
import React, { useEffect, useState } from 'react';

import Confetti from './Confetti';
import PartyTypeSelector from './PartyTypeSelector';
import CityList from './CityList';
import '../styles/theme.css';


export default function Home() {
  const [apiMessage, setApiMessage] = useState('');
  const [search, setSearch] = useState('');
  const [partyType, setPartyType] = useState('houseparty');

  useEffect(() => {
    fetch('/api/home')
      .then(res => res.json())
      .then(data => setApiMessage(data.message))
      .catch(err => setApiMessage(`Error: ${err.message}`));
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <Confetti />
      {/* Big Search Box */}
      <div style={{ width: '80%', maxWidth: 500, margin: '2.5rem 0 1.5rem 0', zIndex: 2 }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search for parties, locations, hosts..."
          style={{
            width: '100%',
            padding: '1.1em 1.2em',
            borderRadius: 18,
            border: 'none',
            fontSize: '1.2rem',
            fontWeight: 500,
            outline: 'none',
            boxShadow: '0 2px 12px #0002',
            background: '#fff',
            color: '#222',
            marginBottom: 0,
          }}
        />
      </div>
      {/* Party Type Selector with NPC images */}
      <PartyTypeSelector selected={partyType} onSelect={setPartyType} />
      {/* City List */}
      <CityList />
      <div className="card">
        <h1 style={{
          fontSize: '2.6rem',
          fontWeight: 800,
          letterSpacing: '-1px',
          marginBottom: '0.5em',
          lineHeight: 1.1,
          textShadow: '0 2px 12px #0004'
        }}>
          🎉 PartyHo <span style={{ color: 'var(--accent)' }}>Find House Parties Nearby!</span>
        </h1>
        <p style={{
          fontSize: '1.2rem',
          marginBottom: '1.2em',
          fontWeight: 500,
          color: 'var(--accent)'
        }}>
          <span role="img" aria-label="sparkles">✨</span> Discover the coolest house parties around you.  <br />
          <span style={{ color: '#fff' }}>Meet new friends, vibe, and make memories!</span>
        </p>
        <p style={{
          fontSize: '1rem',
          marginBottom: '1.5em',
          color: '#fff'
        }}>
          <span style={{ fontWeight: 600 }}>Backend says:</span> <span style={{ color: 'var(--accent2)' }}>{apiMessage}</span>
        </p>
        <a
          href="#explore"
          className="btn-primary"
        >
          🔥 Explore Parties
        </a>
      </div>
      <footer className="footer" style={{ position: 'static', marginTop: '2rem' }}>
        Made with <span style={{ color: '#ff6ec4' }}>💜</span> for the party people!
      </footer>
    </div>
  );
}
