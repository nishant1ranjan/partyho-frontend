import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../AuthContext';

import Confetti from './Confetti';
import PartyTypeSelector from './PartyTypeSelector';
import CityList from './CityList';
import '../styles/theme.css';



export default function Home() {
  const { user, logout } = useAuth();
  const [apiMessage, setApiMessage] = useState('');
  const [search, setSearch] = useState('');
  const [partyType, setPartyType] = useState('houseparty');
  const [placeholder, setPlaceholder] = useState('');
  const typewriterPhrases = [
    'Search for parties, locations, hosts...',
    'Find your next house party!',
    'Looking for a tech meetup?',
    'Kitty party in your city?',
    'Birthday bash, pool party, and more!'
  ];
  const typeIndex = useRef(0);
  const charIndex = useRef(0);
  const typing = useRef(true);

  useEffect(() => {
    let timeout;
    const type = () => {
      const phrase = typewriterPhrases[typeIndex.current];
      if (typing.current) {
        if (charIndex.current < phrase.length) {
          setPlaceholder(phrase.slice(0, charIndex.current + 1));
          charIndex.current++;
          timeout = setTimeout(type, 60);
        } else {
          typing.current = false;
          timeout = setTimeout(type, 1200);
        }
      } else {
        if (charIndex.current > 0) {
          setPlaceholder(phrase.slice(0, charIndex.current - 1));
          charIndex.current--;
          timeout = setTimeout(type, 30);
        } else {
          typing.current = true;
          typeIndex.current = (typeIndex.current + 1) % typewriterPhrases.length;
          timeout = setTimeout(type, 400);
        }
      }
    };
    type();
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    fetch('/api/v1/home')
      .then(async res => {
        try {
          const data = await res.json();
          setApiMessage(data.message || 'API working');
        } catch {
          setApiMessage('API not available');
        }
      })
      .catch(err => setApiMessage(`API not available`));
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
        background: '#111',
        color: '#fff',
      }}
    >
      {/* Top right Logout button only if signed in */}
      {user && (
        <button
          className="btn-primary"
          style={{ position: 'absolute', top: 24, right: 32, zIndex: 10, background: '#e53935', borderColor: '#e53935' }}
          onClick={logout}
        >
          Logout
        </button>
      )}
      {/* Login button only if not signed in */}
      {!user && (
        <div style={{ position: 'absolute', top: 24, right: 32, zIndex: 10 }}>
          <a href="/" className="btn-primary">Login</a>
        </div>
      )}
      <Confetti />
      {/* Big Search Box */}
      <div style={{ width: '80%', maxWidth: 500, margin: '2.5rem 0 1.5rem 0', zIndex: 2 }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            padding: '1.1em 1.2em',
            borderRadius: 18,
            border: 'none',
            fontSize: '1.2rem',
            fontWeight: 500,
            outline: 'none',
            boxShadow: '0 2px 12px #0002',
            background: '#181818',
            color: '#fff',
            marginBottom: 0,
          }}
        />
      </div>
      {/* Party Type Selector with NPC images, horizontally scrollable and more categories */}
      <div style={{ width: '100%', overflowX: 'auto', padding: '0 0.5rem', marginBottom: '1.5rem' }}>
        <PartyTypeSelector selected={partyType} onSelect={setPartyType} />
      </div>
      {/* City List */}
      <CityList />

      {/* Creative party info section instead of old card */}
      <div style={{
        background: 'linear-gradient(90deg, #181818 60%, #232526 100%)',
        color: '#fff',
        borderRadius: 24,
        padding: '2.2rem 2rem',
        boxShadow: '0 4px 32px 0 #0008',
        textAlign: 'center',
        maxWidth: 480,
        width: '90%',
        margin: '2rem auto 0 auto',
        zIndex: 1,
        border: '2px solid #222',
      }}>
        <div style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 12, letterSpacing: '-1px', color: 'var(--accent)' }}>
          <span role="img" aria-label="party">🥳</span> Ready to Party?
        </div>
        <div style={{ fontSize: '1.15rem', color: '#fff', marginBottom: 18, fontWeight: 500 }}>
          Find, join, or host the most happening parties and meetups in your city.<br />
          <span style={{ color: 'var(--accent2)' }}>Swipe through categories, search for your vibe, and get your invite!</span>
        </div>
        <div style={{ fontSize: '1.05rem', color: '#aaa', marginBottom: 18 }}>
          <span style={{ fontWeight: 600 }}>API Status:</span> <span style={{ color: 'var(--accent2)' }}>{apiMessage}</span>
        </div>
        <a
          href="#explore"
          className="btn-primary"
          style={{
            background: 'linear-gradient(90deg, #fffd82 0%, #ff6ec4 100%)',
            color: '#181818',
            fontWeight: 700,
            boxShadow: '0 2px 8px #0002',
            border: '2px solid #fffd82',
          }}
        >
          🔥 Explore Parties
        </a>
      </div>
      <div style={{ margin: '1.5rem 0' }}>
        {!user ? (
          <a href="/" className="btn-primary" style={{ marginRight: 12 }}>Login</a>
        ) : null}
      </div>
      <footer className="footer" style={{ position: 'static', marginTop: '2rem' }}>
        Made with <span style={{ color: '#ff6ec4' }}>💜</span> for the party people!
      </footer>
    </div>
  );
}
