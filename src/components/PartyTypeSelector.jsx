import React from 'react';

const partyTypes = [
  { label: 'House Party', value: 'houseparty', img: 'https://api.dicebear.com/7.x/adventurer/svg?seed=party1' },
  { label: 'Kitty Party', value: 'kittyparty', img: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kitty1' },
  { label: 'Tech Meetup', value: 'techmeetup', img: 'https://api.dicebear.com/7.x/adventurer/svg?seed=tech1' },
];

export default function PartyTypeSelector({ selected, onSelect }) {
  return (
    <div style={{ display: 'flex', gap: 24, justifyContent: 'center', margin: '2rem 0' }}>
      {partyTypes.map(type => (
        <div
          key={type.value}
          onClick={() => onSelect(type.value)}
          style={{
            cursor: 'pointer',
            border: selected === type.value ? '3px solid var(--accent)' : '2px solid #fff3',
            borderRadius: 16,
            padding: 12,
            background: '#fff1',
            textAlign: 'center',
            width: 110,
            transition: 'border 0.2s',
            boxShadow: selected === type.value ? '0 2px 12px #fffd8233' : 'none',
          }}
        >
          <img src={type.img} alt={type.label} style={{ width: 60, height: 60, borderRadius: '50%', marginBottom: 8, background: '#fff' }} />
          <div style={{ color: '#fff', fontWeight: 600, fontSize: '1rem' }}>{type.label}</div>
        </div>
      ))}
    </div>
  );
}
