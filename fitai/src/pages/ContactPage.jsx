import React, { useState } from 'react';
import { Card } from '../components/UI';
import { CONTACT_LINKS } from '../utils/constants';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '5rem 2rem' }} className="page-enter">
      <div style={{ marginBottom: '3.5rem' }}>
        <div style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00f5c8', marginBottom: '0.75rem', fontWeight: 600 }}>Contact</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Get In Touch</h1>
        <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: 500, lineHeight: 1.7 }}>Reach out for collaborations, questions, custom fitness plans, or just to share your transformation progress!</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '3rem', alignItems: 'start' }}>
        {/* Left — Social Links */}
        <div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.15rem', marginBottom: '1.5rem' }}>Connect With Me</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {CONTACT_LINKS.map(l => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '1rem 1.25rem',
                  background: '#0f172a',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14, color: '#f1f5f9', textDecoration: 'none',
                  transition: 'all 0.25s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(0,245,200,0.35)';
                  e.currentTarget.style.background = 'rgba(0,245,200,0.04)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.background = '#0f172a';
                }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(0,245,200,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>
                  {l.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 2 }}>{l.label}</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{l.val}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Info card */}
          <Card style={{ background: 'linear-gradient(135deg, rgba(0,245,200,0.05), rgba(124,58,237,0.05))', border: '1px solid rgba(0,245,200,0.12)' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>⚡</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '0.5rem' }}>FitAI Pro</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.65 }}>
              Building AI-powered tools that make elite-level fitness coaching accessible to everyone. Open to freelance projects, collaborations, and consulting.
            </div>
          </Card>
        </div>

        {/* Right — Contact Form */}
        <Card accent>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1.75rem' }}>Send a Message</h3>

          {sent ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: '0.5rem' }}>Message Sent!</div>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                style={{ marginTop: '1.5rem', background: 'none', border: '1px solid rgba(0,245,200,0.3)', color: '#00f5c8', borderRadius: 10, padding: '0.6rem 1.25rem', cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.88rem' }}
              >
                Send another
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[{ k: 'name', label: 'Full Name', ph: 'Your name' }, { k: 'email', label: 'Email', ph: 'you@email.com' }].map(f => (
                  <div key={f.k}>
                    <label style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 7 }}>{f.label}</label>
                    <input type={f.k === 'email' ? 'email' : 'text'} value={form[f.k]} onChange={set(f.k)} placeholder={f.ph} style={inputStyle} onFocus={e => e.target.style.borderColor = 'rgba(0,245,200,0.45)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'} />
                  </div>
                ))}
              </div>
              <div>
                <label style={labelStyle}>Subject</label>
                <input type="text" value={form.subject} onChange={set('subject')} placeholder="Fitness collaboration / Question / Feedback" style={inputStyle} onFocus={e => e.target.style.borderColor = 'rgba(0,245,200,0.45)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'} />
              </div>
              <div>
                <label style={labelStyle}>Message</label>
                <textarea value={form.message} onChange={set('message')} placeholder="Tell me about your fitness goals, project idea, or question…" rows={5} style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.65 }} onFocus={e => e.target.style.borderColor = 'rgba(0,245,200,0.45)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'} />
              </div>
              <button
                onClick={handleSend}
                disabled={!form.name || !form.email || !form.message}
                style={{
                  background: 'linear-gradient(135deg, #00f5c8, #00c4a0)', color: '#000',
                  border: 'none', borderRadius: 12, padding: '0.9rem',
                  fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
                  fontSize: '0.95rem', cursor: 'pointer', marginTop: 4,
                  opacity: (!form.name || !form.email || !form.message) ? 0.5 : 1,
                  transition: 'all 0.2s',
                }}
              >
                Send Message →
              </button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%', background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.07)', borderRadius: 10,
  padding: '0.75rem 1rem', color: '#f1f5f9', fontSize: '0.92rem',
  fontFamily: "'Space Grotesk', sans-serif", outline: 'none',
  transition: 'border-color 0.2s',
};
const labelStyle = {
  fontSize: '0.75rem', color: '#64748b', fontWeight: 500,
  letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 7,
};
