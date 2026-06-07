import React from 'react';

// ─── Button ──────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', onClick, disabled, style, type = 'button', fullWidth }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    border: 'none', borderRadius: 12, fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 600, fontSize: '0.92rem', cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.25s', padding: '0.8rem 1.6rem', letterSpacing: '0.01em',
    opacity: disabled ? 0.55 : 1, width: fullWidth ? '100%' : undefined,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #00f5c8, #00c4a0)',
      color: '#000',
      boxShadow: '0 0 0 0 rgba(0,245,200,0)',
    },
    secondary: {
      background: 'rgba(255,255,255,0.04)',
      color: '#f1f5f9',
      border: '1px solid rgba(255,255,255,0.1)',
    },
    ghost: {
      background: 'none',
      color: '#64748b',
      border: '1px solid rgba(255,255,255,0.07)',
    },
    danger: {
      background: 'rgba(239,68,68,0.12)',
      color: '#ef4444',
      border: '1px solid rgba(239,68,68,0.2)',
    },
  };

  return (
    <button
      type={type}
      style={{ ...base, ...variants[variant], ...style }}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={e => {
        if (!disabled) {
          if (variant === 'primary') e.currentTarget.style.transform = 'translateY(-2px)';
          if (variant === 'secondary') e.currentTarget.style.borderColor = 'rgba(0,245,200,0.4)';
          if (variant === 'ghost') { e.currentTarget.style.color = '#f1f5f9'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        if (variant === 'secondary') e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
        if (variant === 'ghost') { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }
      }}
    >
      {children}
    </button>
  );
}

// ─── Toggle Button Group ──────────────────────────────────────────────────────
export function ToggleGroup({ options, value, onChange, multi = false }) {
  const isActive = (v) => multi ? (value || []).includes(v) : value === v;

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {options.map(opt => {
        const active = isActive(opt.value ?? opt);
        const label = opt.label ?? opt;
        const val = opt.value ?? opt;
        return (
          <button
            key={val}
            type="button"
            onClick={() => {
              if (multi) {
                const cur = value || [];
                onChange(cur.includes(val) ? cur.filter(v => v !== val) : [...cur, val]);
              } else {
                onChange(val);
              }
            }}
            style={{
              padding: '0.55rem 1.1rem',
              borderRadius: 8,
              border: `1px solid ${active ? 'rgba(0,245,200,0.5)' : 'rgba(255,255,255,0.07)'}`,
              background: active ? 'rgba(0,245,200,0.09)' : 'none',
              color: active ? '#00f5c8' : '#64748b',
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.87rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

// ─── Form Input ───────────────────────────────────────────────────────────────
export function FormInput({ label, type = 'text', value, onChange, placeholder, hint, style }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${focused ? 'rgba(0,245,200,0.5)' : 'rgba(255,255,255,0.07)'}`,
          borderRadius: 10,
          padding: '0.75rem 1rem',
          color: '#f1f5f9',
          fontSize: '0.92rem',
          outline: 'none',
          transition: 'border-color 0.2s',
          boxShadow: focused ? '0 0 0 3px rgba(0,245,200,0.08)' : 'none',
          ...style,
        }}
      />
      {hint && <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{hint}</span>}
    </div>
  );
}

// ─── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, style, glow, accent }) {
  return (
    <div
      style={{
        background: '#0f172a',
        border: `1px solid ${accent ? 'rgba(0,245,200,0.2)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 20,
        padding: '1.75rem',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: glow ? '0 0 32px rgba(0,245,200,0.08)' : 'none',
        ...style,
      }}
    >
      {accent && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #00f5c8, #7c3aed)' }} />
      )}
      {children}
    </div>
  );
}

// ─── Metric Card ─────────────────────────────────────────────────────────────
export function MetricCard({ label, value, sub, color = '#00f5c8', icon }) {
  return (
    <div style={{
      background: '#1e293b',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 14,
      padding: '1.25rem',
      textAlign: 'center',
    }}>
      {icon && <div style={{ fontSize: '1.4rem', marginBottom: 8 }}>{icon}</div>}
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

// ─── Progress Bar ────────────────────────────────────────────────────────────
export function ProgressBar({ value, color = 'var(--accent)', height = 6, label, showPct }) {
  return (
    <div>
      {(label || showPct) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 6 }}>
          {label && <span style={{ color: '#94a3b8' }}>{label}</span>}
          {showPct && <span style={{ color }}>{Math.round(value)}%</span>}
        </div>
      )}
      <div style={{ height, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${Math.min(100, Math.max(0, value))}%`,
          background: color, borderRadius: 100,
          transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)',
        }} />
      </div>
    </div>
  );
}

// ─── Score Ring ───────────────────────────────────────────────────────────────
export function ScoreRing({ score = 0, size = 110, color = '#00f5c8', label }) {
  const r = 40, c = 2 * Math.PI * r;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
          <circle
            cx="50" cy="50" r={r} fill="none"
            stroke={color} strokeWidth="9"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - score / 100)}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)', filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontFamily: 'Syne, sans-serif',
          fontSize: size > 100 ? '1.5rem' : '1.15rem', fontWeight: 800, color,
        }}>
          {Math.round(score)}
        </div>
      </div>
      {label && <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>}
    </div>
  );
}

// ─── Tag/Badge ────────────────────────────────────────────────────────────────
export function Tag({ children, color = 'green' }) {
  const colors = {
    green:  { bg: 'rgba(34,197,94,0.12)',   text: '#22c55e',  border: 'rgba(34,197,94,0.25)' },
    red:    { bg: 'rgba(239,68,68,0.12)',   text: '#ef4444',  border: 'rgba(239,68,68,0.25)' },
    yellow: { bg: 'rgba(234,179,8,0.12)',   text: '#eab308',  border: 'rgba(234,179,8,0.25)' },
    blue:   { bg: 'rgba(59,130,246,0.12)',  text: '#3b82f6',  border: 'rgba(59,130,246,0.25)' },
    purple: { bg: 'rgba(168,85,247,0.12)',  text: '#a855f7',  border: 'rgba(168,85,247,0.25)' },
    accent: { bg: 'rgba(0,245,200,0.1)',    text: '#00f5c8',  border: 'rgba(0,245,200,0.25)' },
  };
  const c = colors[color] || colors.green;
  return (
    <span style={{
      display: 'inline-block', padding: '0.25rem 0.65rem',
      borderRadius: 6, fontSize: '0.72rem', fontWeight: 700,
      letterSpacing: '0.05em', textTransform: 'uppercase',
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
    }}>
      {children}
    </span>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
export function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div style={{ marginBottom: '3rem' }}>
      {eyebrow && (
        <div style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00f5c8', marginBottom: '0.75rem', fontWeight: 600 }}>
          {eyebrow}
        </div>
      )}
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: subtitle ? '1rem' : 0 }}>
        {title}
      </h2>
      {subtitle && <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: 540, lineHeight: 1.7 }}>{subtitle}</p>}
    </div>
  );
}

// ─── Loader ───────────────────────────────────────────────────────────────────
export function Loader({ text = 'Loading...' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '5rem 2rem' }}>
      <div style={{ position: 'relative' }}>
        <div className="spinner" style={{ width: 48, height: 48, borderWidth: 4 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⚡</div>
      </div>
      <div style={{ color: '#64748b', fontSize: '0.92rem' }}>{text}</div>
    </div>
  );
}

// ─── Animated Dumbbell ───────────────────────────────────────────────────────
export function DumbbellSVG({ size = 220 }) {
  const [deg, setDeg] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setDeg(d => (d + 0.8) % 360), 16);
    return () => clearInterval(t);
  }, []);
  const osc = Math.sin((deg * Math.PI) / 180);
  const scale = 1 + osc * 0.04;
  const translateY = osc * 8;

  return (
    <svg width={size} height={size * 0.5} viewBox="0 0 240 90" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="db-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f5c8" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="db-grad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <filter id="db-glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g transform={`translate(120,45) scale(${scale}) translate(0,${translateY})`} filter="url(#db-glow)">
        {/* Bar */}
        <rect x="-52" y="-4.5" width="104" height="9" rx="4.5" fill="url(#db-grad1)" opacity="0.9" />
        {/* Left plate outer */}
        <rect x="-78" y="-20" width="28" height="40" rx="7" fill="url(#db-grad2)" opacity="0.88" />
        {/* Left plate inner */}
        <rect x="-68" y="-24" width="10" height="48" rx="5" fill="url(#db-grad1)" opacity="0.55" />
        {/* Right plate outer */}
        <rect x="50" y="-20" width="28" height="40" rx="7" fill="url(#db-grad2)" opacity="0.88" />
        {/* Right plate inner */}
        <rect x="58" y="-24" width="10" height="48" rx="5" fill="url(#db-grad1)" opacity="0.55" />
        {/* Glow outlines */}
        <rect x="-78" y="-20" width="28" height="40" rx="7" fill="none" stroke="#00f5c8" strokeWidth="1" opacity="0.4" />
        <rect x="50" y="-20" width="28" height="40" rx="7" fill="none" stroke="#00f5c8" strokeWidth="1" opacity="0.4" />
      </g>
    </svg>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────
export function BarChart({ data = [], labels = [], color = '#00f5c8', height = 120 }) {
  const max = Math.max(...data, 1);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height }}>
        {data.map((v, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end' }}>
            <div style={{
              width: '100%', borderRadius: '4px 4px 0 0',
              height: `${(v / max) * 100}%`,
              background: `linear-gradient(180deg, ${color}, ${color}44)`,
              minHeight: 4,
              transition: 'height 0.7s ease',
            }} />
          </div>
        ))}
      </div>
      {labels.length > 0 && (
        <div style={{ display: 'flex', gap: 5, marginTop: 8 }}>
          {labels.map((l, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: '0.65rem', color: '#64748b' }}>{l}</div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Particles ────────────────────────────────────────────────────────────────
export function Particles({ count = 28 }) {
  const particles = React.useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 3.5 + 1.5,
    left: Math.random() * 100,
    delay: Math.random() * 18,
    duration: 12 + Math.random() * 18,
    color: i % 3 === 0 ? 'rgba(0,245,200,0.45)' : i % 3 === 1 ? 'rgba(124,58,237,0.45)' : 'rgba(249,115,22,0.35)',
  })), [count]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          8%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { transform: translateY(-100vh) rotate(540deg); opacity: 0; }
        }
      `}</style>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute', borderRadius: '50%',
          width: p.size, height: p.size,
          left: `${p.left}%`, bottom: -10,
          background: p.color,
          animation: `floatUp ${p.duration}s ${p.delay}s linear infinite`,
        }} />
      ))}
    </div>
  );
}
