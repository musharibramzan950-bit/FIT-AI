import React, { useState, useMemo } from 'react';
import { Card, MetricCard, ProgressBar } from '../components/UI';
import { calcBMI, calcBMR, calcTDEE, calcBodyFat, calcLeanMass, bmiCategory } from '../utils/fitness';

export default function BMIPage() {
  const [form, setForm] = useState({ height: '', weight: '', age: '', gender: 'male' });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const results = useMemo(() => {
    if (!form.height || !form.weight) return null;
    const bmi = calcBMI(+form.weight, +form.height);
    const cat = bmiCategory(bmi);
    const bmr = form.age ? calcBMR(+form.weight, +form.height, +form.age, form.gender) : null;
    const tdee = bmr ? calcTDEE(bmr, 4) : null;
    const bf = (bmr && form.age) ? calcBodyFat(bmi, +form.age, form.gender) : null;
    const lbm = bf ? calcLeanMass(+form.weight, bf) : null;
    const bmiPct = Math.min(100, Math.max(0, (bmi - 15) / 25 * 100));
    return { bmi, cat, bmr, tdee, bf, lbm, bmiPct };
  }, [form]);

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '5rem 1.5rem' }} className="page-enter">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00f5c8', marginBottom: '0.75rem', fontWeight: 600 }}>Tools</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 800 }}>Body Metrics Calculator</h1>
        <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Calculate BMI, BMR, TDEE, body fat, and lean mass instantly.</p>
      </div>

      <Card accent style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          {[
            { label: 'Height (cm)', key: 'height', ph: '175' },
            { label: 'Weight (kg)', key: 'weight', ph: '75' },
            { label: 'Age (optional)', key: 'age', ph: '25' },
          ].map(f => (
            <div key={f.key} style={{ gridColumn: f.key === 'age' ? 'span 1' : 'span 1' }}>
              <label style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>{f.label}</label>
              <input
                type="number"
                value={form[f.key]}
                onChange={set(f.key)}
                placeholder={f.ph}
                style={{
                  width: '100%', background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)', borderRadius: 10,
                  padding: '0.75rem 1rem', color: '#f1f5f9', fontSize: '0.92rem',
                  fontFamily: "'Space Grotesk', sans-serif", outline: 'none',
                }}
              />
            </div>
          ))}
          <div>
            <label style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Gender</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {['male', 'female'].map(g => (
                <button key={g} onClick={() => setForm(f => ({ ...f, gender: g }))} style={{
                  flex: 1, padding: '0.75rem', borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s',
                  border: `1px solid ${form.gender === g ? 'rgba(0,245,200,0.5)' : 'rgba(255,255,255,0.07)'}`,
                  background: form.gender === g ? 'rgba(0,245,200,0.08)' : 'none',
                  color: form.gender === g ? '#00f5c8' : '#64748b',
                  fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.88rem', fontWeight: 500,
                }}>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {results && (
        <div className="fade-in">
          {/* BMI Gauge */}
          <Card style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Body Mass Index</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '5rem', fontWeight: 800, color: results.cat.color, lineHeight: 1 }}>{results.bmi}</div>
            <div style={{ fontSize: '1.1rem', color: results.cat.color, fontWeight: 700, marginTop: 8, marginBottom: '2rem' }}>{results.cat.label}</div>

            {/* Gradient bar */}
            <div style={{ position: 'relative', maxWidth: 500, margin: '0 auto' }}>
              <div style={{ height: 14, borderRadius: 100, background: 'linear-gradient(90deg, #3b82f6 0%, #22c55e 30%, #eab308 60%, #ef4444 100%)', marginBottom: 8 }} />
              <div style={{
                position: 'absolute', top: -3,
                left: `${results.bmiPct}%`,
                transform: 'translateX(-50%)',
                width: 20, height: 20, borderRadius: '50%',
                background: '#fff', border: '3px solid #0f172a',
                boxShadow: '0 0 12px rgba(0,0,0,0.5)',
                transition: 'left 0.6s ease',
              }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#64748b', marginTop: 12 }}>
                <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginTop: '2rem', maxWidth: 500, margin: '2rem auto 0' }}>
              {[['< 18.5','Underweight','#3b82f6'],['18.5–24.9','Normal','#22c55e'],['25–29.9','Overweight','#eab308'],['≥ 30','Obese','#ef4444']].map(([r,l,c])=>(
                <div key={l} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '0.75rem 0.5rem', border: `1px solid ${results.cat.label===l?c+'55':'rgba(255,255,255,0.06)'}` }}>
                  <div style={{ fontSize: '0.7rem', color: c, fontWeight: 700 }}>{r}</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Metrics grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px,1fr))', gap: '1rem' }}>
            {results.bmr && <MetricCard label="BMR" value={results.bmr} sub="kcal at rest" color="#a855f7" icon="🔥" />}
            {results.tdee && <MetricCard label="TDEE" value={results.tdee} sub="kcal to maintain" color="#f97316" icon="⚡" />}
            {results.bf !== null && <MetricCard label="Est. Body Fat" value={`${results.bf}%`} sub="estimated" color="#22c55e" icon="🧬" />}
            {results.lbm && <MetricCard label="Lean Mass" value={`${results.lbm}kg`} sub="muscle + bone" color="#00f5c8" icon="💪" />}
            {results.tdee && <MetricCard label="Fat Loss Target" value={results.tdee - 400} sub="kcal/day (−400)" color="#ef4444" icon="📉" />}
            {results.tdee && <MetricCard label="Muscle Gain" value={results.tdee + 250} sub="kcal/day (+250)" color="#3b82f6" icon="📈" />}
          </div>

          {/* Tips */}
          <Card style={{ marginTop: '1.5rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>What Your Numbers Mean</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: '1rem' }}>
              {[
                { icon: '🔥', title: 'BMR', desc: 'Calories your body burns at complete rest. Never eat below this number — it risks muscle loss and metabolic slowdown.' },
                { icon: '⚡', title: 'TDEE', desc: 'Your true daily calorie burn including activity. Eat at this level to maintain weight.' },
                { icon: '📉', title: 'Fat Loss', desc: 'Eat 300-500 calories below TDEE for sustainable fat loss of 0.3-0.5kg per week.' },
                { icon: '💪', title: 'Muscle Gain', desc: 'Eat 200-300 calories above TDEE with high protein (1.8g/kg) to maximize muscle growth.' },
              ].map((t, i) => (
                <div key={i} style={{ background: '#1e293b', borderRadius: 12, padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ marginBottom: 6, fontSize: '1.1rem' }}>{t.icon} <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.92rem' }}>{t.title}</span></div>
                  <div style={{ fontSize: '0.81rem', color: '#64748b', lineHeight: 1.65 }}>{t.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
