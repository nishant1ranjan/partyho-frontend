import React, { useEffect, useState } from 'react';

export default function Home() {
  const [apiMessage, setApiMessage] = useState('');

  useEffect(() => {
    fetch('/api/home')
      .then(res => res.json())
      .then(data => setApiMessage(data.message))
      .catch(err => setApiMessage(`Error: ${err.message}`));
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Hi, This is my homepage</h1>
      <p>Backend says: <strong>{apiMessage}</strong></p>
    </div>
  );
}
