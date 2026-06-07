import React, { useState } from 'react';
import { FormInput, Button } from '../components/UI';

export default function AuthPage({ mode, onAuth, onSwitch }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handle = async () => {
    if (!form.email || !form.password) { setError('Please fill all required fields.'); return; }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    onAuth({ name: form.name || form.email.split('@')[0], email: form.email });
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '2rem',
    }} className="page-enter">
      <div style={{
        background: '#0f172a',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 24, padding: '2.5rem',
        width: '100%', maxWidth: 440,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Top gradient line */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #00f5c8, #7c3aed)' }} />
        {/* Background orb */}
        <div style={{ position: 'absolute', width: 250, height: 250, borderRadius: '50%', background: 'rgba(124,58,237,0.08)', filter: 'blur(60px)', top: -80, right: -80, pointerEvents: 'none' }} />

        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚡</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.4rem' }}>
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem' }}>
            {mode === 'login'
              ? 'Sign in to your FitAI dashboard and continue your journey.'
              : 'Start your AI-powered fitness transformation today.'}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mode === 'signup' && (
              <FormInput label="Full Name" value={form.name} onChange={set('name')} placeholder="Your name" />
            )}
            <FormInput label="Email" type="email" value={form.email} onChange={set('email')} placeholder="you@email.com" />
            <FormInput label="Password" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" />
          </div>

          {error && (
            <div style={{ marginTop: '1rem', padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, fontSize: '0.85rem', color: '#ef4444' }}>
              {error}
            </div>
          )}

          <button
            onClick={handle}
            disabled={loading}
            style={{
              width: '100%', marginTop: '1.5rem', marginBottom: '1.25rem',
              background: 'linear-gradient(135deg, #00f5c8, #00c4a0)',
              color: '#000', border: 'none', borderRadius: 12,
              padding: '0.9rem', fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700, fontSize: '0.95rem', cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            {loading ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Processing…</> : (mode === 'login' ? 'Sign In →' : 'Create Account →')}
          </button>

          <div style={{ textAlign: 'center', position: 'relative', margin: '1rem 0' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.07)' }} />
            <span style={{ position: 'relative', background: '#0f172a', padding: '0 1rem', fontSize: '0.8rem', color: '#64748b' }}>or</span>
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.88rem', color: '#64748b' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span onClick={onSwitch} style={{ color: '#00f5c8', cursor: 'pointer', fontWeight: 600 }}>
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
