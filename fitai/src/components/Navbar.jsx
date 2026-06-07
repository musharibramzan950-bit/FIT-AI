import React from 'react';
import { Button } from './UI';

export default function Navbar({ page, onNav, user, onLogout }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'bmi', label: 'BMI Calc' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
      height: 64,
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      background: 'rgba(3,7,18,0.85)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 2rem',
    }}>
      {/* Logo */}
      <div
        onClick={() => onNav('home')}
        style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.25rem',
          background: 'linear-gradient(135deg, #00f5c8, #7c3aed)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          cursor: 'pointer', userSelect: 'none', letterSpacing: '-0.01em',
        }}
      >
        ⚡ FitAI Pro
      </div>

      {/* Nav links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {links.map(l => (
          <button
            key={l.id}
            onClick={() => onNav(l.id)}
            style={{
              background: 'none', border: 'none',
              color: page === l.id ? '#00f5c8' : '#64748b',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.88rem', fontWeight: 500,
              padding: '0.4rem 0.9rem', borderRadius: 8,
              cursor: 'pointer', transition: 'all 0.2s',
              background: page === l.id ? 'rgba(0,245,200,0.07)' : 'none',
            }}
          >
            {l.label}
          </button>
        ))}

        {user && (
          <button
            onClick={() => onNav('dashboard')}
            style={{
              background: page === 'dashboard' ? 'rgba(0,245,200,0.07)' : 'none',
              border: 'none', color: page === 'dashboard' ? '#00f5c8' : '#64748b',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.88rem', fontWeight: 500,
              padding: '0.4rem 0.9rem', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            Dashboard
          </button>
        )}

        <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.07)', margin: '0 0.25rem' }} />

        {user ? (
          <>
            <button
              onClick={() => onNav('wizard')}
              style={{
                background: 'linear-gradient(135deg, #00f5c8, #00c4a0)',
                color: '#000', border: 'none',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700, fontSize: '0.85rem',
                padding: '0.45rem 1rem', borderRadius: 8, cursor: 'pointer',
              }}
            >
              New Analysis
            </button>
            <button
              onClick={onLogout}
              style={{
                background: 'none', border: '1px solid rgba(255,255,255,0.08)',
                color: '#64748b', fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.85rem', padding: '0.45rem 0.9rem',
                borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onNav('login')}
              style={{
                background: 'none', border: '1px solid rgba(255,255,255,0.08)',
                color: '#94a3b8', fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.85rem', padding: '0.45rem 0.9rem',
                borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => onNav('signup')}
              style={{
                background: 'linear-gradient(135deg, #00f5c8, #00c4a0)',
                color: '#000', border: 'none',
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700, fontSize: '0.85rem',
                padding: '0.45rem 1rem', borderRadius: 8, cursor: 'pointer',
              }}
            >
              Get Started
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
