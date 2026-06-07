import React, { useState } from 'react';
import { Card, BarChart, MetricCard } from './UI';

const METRICS = [
  { key: 'weight', label: 'Weight', unit: 'kg', icon: '⚖️' },
  { key: 'bench', label: 'Bench Press', unit: 'kg', icon: '🏋️' },
  { key: 'deadlift', label: 'Deadlift', unit: 'kg', icon: '💀' },
  { key: 'squat', label: 'Squat', unit: 'kg', icon: '🦵' },
  { key: 'waist', label: 'Waist', unit: 'cm', icon: '📏' },
  { key: 'bf', label: 'Body Fat', unit: '%', icon: '🔬' },
];

export default function ProgressTracker({ userData }) {
  const [vals, setVals] = useState({
    weight: userData?.weight || '',
    bench: userData?.bench || '',
    deadlift: userData?.deadlift || '',
    squat: '',
    waist: '',
    bf: userData?.bf || '',
  });
  const [saved, setSaved] = useState(false);
  const [logs, setLogs] = useState([
    { date: '2025-01-01', weight: userData?.weight ? +userData.weight + 2.5 : 77, bench: userData?.bench ? +userData.bench - 10 : 50 },
    { date: '2025-02-01', weight: userData?.weight ? +userData.weight + 1.5 : 76, bench: userData?.bench ? +userData.bench - 5 : 55 },
    { date: '2025-03-01', weight: userData?.weight || 75, bench: userData?.bench || 60 },
  ]);

  const handleSave = () => {
    const entry = { date: new Date().toISOString().split('T')[0], ...vals };
    setLogs(l => [...l, entry]);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const weightData = logs.map(l => +l.weight || 0);
  const benchData = logs.map(l => +l.bench || 0);
  const dateLabels = logs.map(l => l.date.slice(5));

  return (
    <div className="fade-in">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <Card>
          <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>Weight Trend</div>
          <BarChart data={weightData} labels={dateLabels} color="#00f5c8" height={120} />
        </Card>
        <Card>
          <div style={{ fontSize: '0.72px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', fontSize: '0.72rem' }}>Bench Press Trend</div>
          <BarChart data={benchData} labels={dateLabels} color="#a855f7" height={120} />
        </Card>
      </div>

      <Card accent>
        <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Log Today's Progress</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {METRICS.map(m => (
            <div key={m.key} style={{ background: '#1e293b', borderRadius: 12, padding: '1.1rem', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{m.icon}</span> {m.label} ({m.unit})
              </div>
              <input
                type="number"
                value={vals[m.key]}
                onChange={e => setVals(v => ({ ...v, [m.key]: e.target.value }))}
                placeholder={`Enter ${m.label.toLowerCase()}`}
                style={{
                  width: '100%', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8,
                  padding: '0.6rem 0.8rem', color: '#f1f5f9', fontSize: '0.9rem',
                  fontFamily: "'Space Grotesk', sans-serif", outline: 'none',
                }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={handleSave}
            style={{
              background: 'linear-gradient(135deg, #00f5c8, #00c4a0)', color: '#000',
              border: 'none', borderRadius: 12, padding: '0.8rem 2rem',
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
              fontSize: '0.9rem', cursor: 'pointer',
            }}
          >
            💾 Save Progress
          </button>
          {saved && <span style={{ color: '#22c55e', fontSize: '0.85rem', fontWeight: 600 }}>✓ Saved successfully!</span>}
        </div>
      </Card>

      {logs.length > 0 && (
        <Card style={{ marginTop: '1.5rem' }}>
          <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Progress Log</div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr>
                  {['Date', 'Weight', 'Bench', 'Deadlift', 'Squat', 'Waist', 'Body Fat'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '0.6rem 0.75rem', color: '#64748b', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...logs].reverse().map((l, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: '0.6rem 0.75rem', color: '#00f5c8' }}>{l.date}</td>
                    {['weight', 'bench', 'deadlift', 'squat', 'waist', 'bf'].map(k => (
                      <td key={k} style={{ padding: '0.6rem 0.75rem', color: '#94a3b8' }}>{l[k] || '—'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
