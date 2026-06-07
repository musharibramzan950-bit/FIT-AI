import React from 'react';
import { DumbbellSVG, Particles, SectionHeader } from '../components/UI';
import { FEATURES, TESTIMONIALS } from '../utils/constants';

export default function LandingPage({ onStart, onDash, user }) {
  return (
    <div className="page-enter">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '6rem 1.5rem 4rem',
        position: 'relative', overflow: 'hidden',
      }}>
        <Particles />
        {/* Orbs */}
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'rgba(124,58,237,0.1)', filter: 'blur(90px)', top: -100, right: -100, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 350, height: 350, borderRadius: '50%', background: 'rgba(0,245,200,0.07)', filter: 'blur(90px)', bottom: 0, left: -80, pointerEvents: 'none' }} />

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(0,245,200,0.07)', border: '1px solid rgba(0,245,200,0.2)',
          borderRadius: 100, padding: '0.35rem 1.1rem', fontSize: '0.78rem',
          color: '#00f5c8', marginBottom: '2rem', letterSpacing: '0.05em', fontWeight: 600,
        }}>
          ⚡ AI-Powered Fitness Platform
        </div>

        <h1 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(2.8rem, 7vw, 6rem)',
          fontWeight: 800, lineHeight: 1.05,
          letterSpacing: '-0.03em', marginBottom: '1.5rem',
        }}>
          Train Smarter.<br />
          <span style={{
            background: 'linear-gradient(135deg, #00f5c8 0%, #7c3aed 55%, #f97316 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Transform Faster.
          </span>
        </h1>

        <p style={{ fontSize: '1.1rem', color: '#64748b', maxWidth: 560, lineHeight: 1.75, marginBottom: '3rem' }}>
          Advanced machine learning meets elite fitness coaching. Analyze your body,
          predict your transformation, and unlock peak performance.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '4rem' }}>
          <button onClick={onStart} style={btnPrimary}>🚀 Start Fitness Analysis</button>
          {user
            ? <button onClick={onDash} style={btnSecondary}>Go to Dashboard →</button>
            : <button onClick={onStart} style={btnSecondary}>Watch Demo</button>
          }
        </div>

        <DumbbellSVG size={280} />
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────── */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        {[['10,000+','Users Transformed'],['98%','Prediction Accuracy'],['500+','Workout Plans'],['4.9 ★','Average Rating']].map(([n, l], i) => (
          <div key={i} style={{ background: '#0f172a', padding: '2rem', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.2rem', fontWeight: 800, background: 'linear-gradient(135deg,#00f5c8,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{n}</div>
            <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 4, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{l}</div>
          </div>
        ))}
      </div>

      {/* ── Features ──────────────────────────────────────────── */}
      <div style={{ padding: '5rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Features"
          title="Everything to Transform Your Body"
          subtitle="A complete AI-powered fitness ecosystem built to help you reach your goals faster than ever."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1.5rem' }}>
          {FEATURES.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </div>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <div style={{ padding: '5rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader eyebrow="Success Stories" title="Real Results, Real People" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))', gap: '1.5rem' }}>
          {TESTIMONIALS.map((t, i) => <TestiCard key={i} {...t} />)}
        </div>
      </div>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <div style={{
          maxWidth: 700, margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(0,245,200,0.07), rgba(124,58,237,0.07))',
          border: '1px solid rgba(0,245,200,0.15)',
          borderRadius: 28, padding: '3.5rem 2rem',
          position: 'relative', overflow: 'hidden',
        }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Ready to transform your body?
          </h2>
          <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1rem' }}>
            Join thousands who've already unlocked their potential with AI-driven fitness coaching.
          </p>
          <button onClick={onStart} style={btnPrimary}>Start Free Analysis →</button>
        </div>
      </div>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer style={{ background: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '2.5rem 2rem', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 800, background: 'linear-gradient(135deg,#00f5c8,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.75rem' }}>
          ⚡ FitAI Pro
        </div>
        <div style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Built by{' '}
          <a href="https://linktr.ee/Musharib_" target="_blank" rel="noreferrer" style={{ color: '#00f5c8' }}>
            Musharib Ramzan
          </a>
          {' · '}
          <a href="mailto:musharibramzan950@gmail.com" style={{ color: '#64748b' }}>musharibramzan950@gmail.com</a>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[['GitHub','https://github.com/musharibramzan950-bit'],['LinkedIn','https://www.linkedin.com/in/musharib-ramzan-6609a739b'],['Linktree','https://linktr.ee/Musharib_']].map(([n, u]) => (
            <a key={n} href={u} target="_blank" rel="noreferrer" style={{ color: '#475569', fontSize: '0.82rem', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#00f5c8'} onMouseLeave={e => e.target.style.color = '#475569'}>{n}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#0f172a',
        border: `1px solid ${hovered ? 'rgba(0,245,200,0.28)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 16, padding: '2rem',
        transition: 'all 0.3s',
        transform: hovered ? 'translateY(-4px)' : 'none',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(0,245,200,0.09)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1.25rem' }}>{icon}</div>
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.6rem' }}>{title}</div>
      <div style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.65 }}>{desc}</div>
    </div>
  );
}

function TestiCard({ stars, text, name, result, color }) {
  return (
    <div style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.75rem' }}>
      <div style={{ color: '#f59e0b', fontSize: '0.9rem', letterSpacing: 2, marginBottom: '1rem' }}>{'★'.repeat(stars)}</div>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>"{text}"</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', color: '#000' }}>{name[0]}</div>
        <div>
          <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{name}</div>
          <div style={{ fontSize: '0.75rem', color }}>{result}</div>
        </div>
      </div>
    </div>
  );
}

const btnPrimary = {
  background: 'linear-gradient(135deg, #00f5c8, #00c4a0)',
  color: '#000', fontWeight: 700, fontSize: '0.95rem',
  padding: '0.9rem 2.2rem', borderRadius: 12, border: 'none',
  cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
  letterSpacing: '0.02em', transition: 'all 0.3s',
};

const btnSecondary = {
  background: 'rgba(255,255,255,0.04)',
  color: '#f1f5f9', fontWeight: 500, fontSize: '0.95rem',
  padding: '0.9rem 2.2rem', borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.1)',
  cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
  transition: 'all 0.3s',
};
