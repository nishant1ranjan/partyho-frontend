import React from 'react';

const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Pune'];

export default function CityList() {
  return (
    <div style={{ margin: '1.5rem 0', color: 'var(--accent)', fontWeight: 600, fontSize: '1.1rem' }}>
      <span>Available in: </span>
      {cities.map((city, idx) => (
        <span key={city} style={{ marginRight: idx !== cities.length - 1 ? 12 : 0 }}>
          {city}{idx !== cities.length - 1 ? ',' : ''}
        </span>
      ))}
    </div>
  );
}
