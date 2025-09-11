import React from 'react';

export default function Confetti() {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, width: '100vw', height: '100vh',
      pointerEvents: 'none', zIndex: 0,
      overflow: 'hidden'
    }}>
      {[...Array(30)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${Math.random() * 100}vw`,
          top: `${Math.random() * 100}vh`,
          width: 12, height: 12,
          borderRadius: '50%',
          background: `hsl(${Math.random() * 360}, 80%, 60%)`,
          opacity: 0.7,
          animation: `fall 3s linear ${Math.random() * 2}s infinite`
        }} />
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) scale(1); }
          100% { transform: translateY(110vh) scale(1.2); }
        }
      `}</style>
    </div>
  );
}
