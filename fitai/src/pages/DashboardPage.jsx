import React, { useState, useMemo } from 'react';
import { Card, MetricCard, ScoreRing, ProgressBar, BarChart, Tag } from '../components/UI';
import { mlPredict, generateWorkoutPlan } from '../utils/fitness';
import { SPLITS, WEEKDAYS } from '../utils/constants';
import ChatSection from '../components/ChatSection';
import ProgressTracker from '../components/ProgressTracker';

const TABS = [
  { id: 'overview', label: '📊 Overview' },
  { id: 'predictions', label: '🔮 Predictions' },
  { id: 'workout', label: '🏋️ Workout' },
  { id: 'chat', label: '🤖 AI Trainer' },
  { id: 'progress', label: '📈 Progress' },
];

export default function DashboardPage({ userData, onNewAnalysis }) {
  const [tab, setTab] = useState('overview');
  const ml = useMemo(() => userData ? mlPredict(userData) : null, [userData]);

  const splitDays = SPLITS[userData?.split || 'Push Pull Legs'];
  const workoutPlan = useMemo(() =>
    generateWorkoutPlan(userData?.split, splitDays, userData?.selectedExercises || [], userData?.experience),
    [userData]
  );

  const weeklyCalories = [2100, 2350, 2180, 2450, 2200, 2600, 2020];
  const weightProjection = Array.from({ length: 7 }, (_, i) => {
    const lossPerWeek = ml?.fatPerMonth / 4.3 || 0.35;
    return parseFloat((+userData?.weight - lossPerWeek * i).toFixed(1));
  });

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '5rem 2rem' }} className="page-enter">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: 4 }}>Welcome back,</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            ⚡ {userData?.name || 'Athlete'}
          </h1>
          <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
            <Tag color="accent">{userData?.goal?.replace('_', ' ') || 'Fat Loss'}</Tag>
            <Tag color="purple">{userData?.experience || 'Beginner'}</Tag>
            <Tag color="blue">{userData?.split || 'PPL'}</Tag>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: tab === t.id ? 'rgba(0,245,200,0.08)' : 'none',
              border: `1px solid ${tab === t.id ? 'rgba(0,245,200,0.35)' : 'rgba(255,255,255,0.07)'}`,
              color: tab === t.id ? '#00f5c8' : '#64748b',
              fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.83rem',
              padding: '0.45rem 0.9rem', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
            }}>{t.label}</button>
          ))}
          <button onClick={onNewAnalysis} style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.1)',
            color: '#94a3b8', fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.83rem', padding: '0.45rem 0.9rem', borderRadius: 8, cursor: 'pointer',
          }}>+ New Analysis</button>
        </div>
      </div>

      {/* ── Overview Tab ─────────────────────────────────────── */}
      {tab === 'overview' && (
        <div className="fade-in">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <MetricCard label="BMI" value={userData?.bmi || '—'} sub={userData?.bmrCat || ''} color="#00f5c8" />
            <MetricCard label="Body Fat" value={`${userData?.bf || '—'}%`} sub={`${userData?.lbm || '—'}kg lean`} color="#a855f7" />
            <MetricCard label="TDEE" value={userData?.tdee || '—'} sub="kcal/day" color="#f97316" />
            <MetricCard label="AI Score" value={ml?.overallScore || '—'} sub="Fitness quality" color="#22c55e" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <Card>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>Overall Fitness Score</div>
              <ScoreRing score={ml?.overallScore || 72} size={130} label="Score" />
              <div style={{ textAlign: 'center', fontSize: '0.82rem', color: '#64748b', marginTop: '0.75rem' }}>
                {ml?.overallScore >= 80 ? '🟢 Excellent profile' : ml?.overallScore >= 60 ? '🟡 Good — room to improve' : '🔴 Needs improvement'}
              </div>
            </Card>
            <Card>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>Weekly Calorie Trend</div>
              <BarChart data={weeklyCalories} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} height={130} />
            </Card>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <Card>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Macro Distribution</div>
              {userData?.protein ? (
                <>
                  {[
                    { name: 'Protein', g: userData.protein, kcal: userData.protein * 4, color: '#00f5c8', pct: Math.min(100, userData.protein / 250 * 100) },
                    { name: 'Carbs', g: userData.carbs || 0, kcal: (userData.carbs || 0) * 4, color: '#3b82f6', pct: Math.min(100, (userData.carbs || 0) / 300 * 100) },
                    { name: 'Fats', g: userData.fat || 0, kcal: (userData.fat || 0) * 9, color: '#f97316', pct: Math.min(100, (userData.fat || 0) / 100 * 100) },
                  ].map(m => (
                    <div key={m.name} style={{ marginBottom: '1.1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem', marginBottom: 6 }}>
                        <span style={{ color: m.color, fontWeight: 600 }}>{m.name}</span>
                        <span style={{ color: '#64748b' }}>{m.g}g · {Math.round(m.kcal)} kcal</span>
                      </div>
                      <ProgressBar value={m.pct} color={m.color} />
                    </div>
                  ))}
                </>
              ) : <p style={{ color: '#475569', fontSize: '0.875rem' }}>Complete the diet step to see macro breakdown.</p>}
            </Card>

            <Card>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Key Health Indicators</div>
              <ProgressBar label="Training Consistency" value={Math.round((userData?.gymDays || 4) / 7 * 100)} color="#00f5c8" showPct />
              <div style={{ height: 16 }} />
              <ProgressBar label="Sleep Quality" value={Math.round((userData?.sleep || 7) / 9 * 100)} color="#a855f7" showPct />
              <div style={{ height: 16 }} />
              <ProgressBar
                label="Protein Adequacy"
                value={userData?.protein ? Math.min(100, Math.round(userData.protein / ((userData?.weight || 75) * 1.8) * 100)) : 40}
                color="#f97316" showPct
              />
              <div style={{ height: 16 }} />
              <ProgressBar
                label="Recovery Score"
                value={userData?.sleep >= 8 ? 100 : userData?.sleep >= 7 ? 85 : userData?.sleep >= 6 ? 65 : 45}
                color="#22c55e" showPct
              />
            </Card>
          </div>
        </div>
      )}

      {/* ── Predictions Tab ───────────────────────────────────── */}
      {tab === 'predictions' && (
        <div className="fade-in">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
            {[
              { label: 'Time to Visible Abs', val: `${ml?.absWeeks || 16} wks`, icon: '🎯', color: '#00f5c8' },
              { label: 'Fat Loss / Month', val: `${ml?.fatPerMonth || 0.8} kg`, icon: '🔥', color: '#f97316' },
              { label: 'Muscle Gain / Month', val: `${ml?.musclePerMonth || 0.5} kg`, icon: '💪', color: '#a855f7' },
              { label: 'Calorie Target', val: ml?.calorieTarget || '—', icon: '⚡', color: '#22c55e' },
            ].map((p, i) => (
              <Card key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: 10 }}>{p.icon}</div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 800, color: p.color }}>{p.val}</div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 6 }}>{p.label}</div>
              </Card>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <Card>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Risk Assessment</div>
              {[
                { name: 'Overtraining Risk', val: ml?.overtrainRisk || 30 },
                { name: 'Injury Risk', val: ml?.injuryRisk || 25 },
                { name: 'Under-eating Risk', val: ml?.undereatRisk || 15 },
                { name: 'Muscle Loss Risk', val: ml?.muscleLossRisk || 20 },
              ].map(r => (
                <div key={r.name} style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem', marginBottom: 6 }}>
                    <span>{r.name}</span>
                    <span style={{ color: r.val > 65 ? '#ef4444' : r.val > 40 ? '#eab308' : '#22c55e', fontWeight: 700 }}>{r.val}%</span>
                  </div>
                  <ProgressBar value={r.val} color={r.val > 65 ? '#ef4444' : r.val > 40 ? '#eab308' : '#22c55e'} />
                </div>
              ))}
            </Card>

            <Card>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Abs Timeline Prediction</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.5rem', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.8rem', fontWeight: 800, color: '#00f5c8' }}>{ml?.absWeeks || 16}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>weeks — current plan</div>
                </div>
                <div style={{ background: '#1e293b', borderRadius: 14, padding: '1.5rem', textAlign: 'center', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.8rem', fontWeight: 800, color: '#22c55e' }}>{ml?.absWeeksOpt || 12}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>weeks — optimized</div>
                </div>
              </div>
              <div style={{ background: 'rgba(0,245,200,0.05)', border: '1px solid rgba(0,245,200,0.1)', borderRadius: 12, padding: '1rem', fontSize: '0.83rem', color: '#64748b', lineHeight: 1.65 }}>
                💡 <strong style={{ color: '#f1f5f9' }}>AI Tip:</strong>{' '}
                {userData?.protein && userData.protein < (userData?.weight || 75) * 1.6
                  ? `Boost protein to ${Math.round((userData?.weight || 75) * 1.8)}g/day. `
                  : 'Protein intake looks solid. '}
                {userData?.sleep < 7 ? 'Improve sleep to 7-8h for faster recovery. ' : ''}
                {userData?.gymDays >= 6 && userData?.sleep < 7
                  ? 'Reduce gym days or add a rest day to prevent overtraining.'
                  : 'Keep your current training frequency.'}
              </div>
            </Card>
          </div>

          <Card>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>Weight Projection (7 weeks)</div>
            <BarChart data={weightProjection} labels={['Now', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']} color="#a855f7" height={140} />
          </Card>
        </div>
      )}

      {/* ── Workout Tab ───────────────────────────────────────── */}
      {tab === 'workout' && (
        <div className="fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.5rem' }}>Weekly Workout Plan</h2>
              <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: 4 }}>
                Split: <span style={{ color: '#00f5c8' }}>{userData?.split}</span> · Experience: <span style={{ color: '#a855f7' }}>{userData?.experience}</span>
              </div>
            </div>
            <Tag color="accent">{userData?.selectedExercises?.length || 0} exercises selected</Tag>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: '1.1rem', marginBottom: '2rem' }}>
            {workoutPlan.map((day, i) => (
              <div key={i} style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.25rem' }}>
                <div style={{ fontSize: '0.78rem', color: '#00f5c8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>{day.day}</div>
                {day.exercises.length === 0
                  ? <div style={{ color: '#475569', fontSize: '0.82rem', textAlign: 'center', padding: '1.5rem 0' }}>🛌 Rest & Recovery</div>
                  : <>
                    <div style={{ fontSize: '0.72rem', color: '#a855f7', fontWeight: 600, marginBottom: '0.75rem' }}>{day.name}</div>
                    {day.exercises.map((ex, j) => (
                      <div key={j} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.45rem 0', borderBottom: j < day.exercises.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', fontSize: '0.82rem' }}>
                        <span style={{ color: '#94a3b8' }}>{ex.name}</span>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>{ex.sets}×{ex.reps}</span>
                      </div>
                    ))}
                    <div style={{ marginTop: 8, fontSize: '0.7rem', color: '#475569' }}>Rest: {day.exercises[0]?.rest}</div>
                  </>
                }
              </div>
            ))}
          </div>

          <Card>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Progressive Overload Protocol</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: '1rem' }}>
              {[
                { phase: 'Weeks 1–2', desc: 'Learn technique. Focus on mind-muscle connection. Light weight, high reps (12-15). Never ego lift.' },
                { phase: 'Weeks 3–4', desc: 'Increase weight by 2.5–5kg when you hit the top rep range in 2 consecutive sessions.' },
                { phase: 'Weeks 5–6', desc: 'Add one more working set per exercise. Maintain progressive load. Track every session.' },
                { phase: 'Week 7+', desc: 'Deload week — reduce volume by 40%. Full recovery before the next training block.' },
              ].map((p, i) => (
                <div key={i} style={{ background: '#1e293b', borderRadius: 12, padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: '0.78rem', color: '#00f5c8', fontWeight: 700, marginBottom: 6 }}>{p.phase}</div>
                  <div style={{ fontSize: '0.81rem', color: '#64748b', lineHeight: 1.65 }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* ── Chat Tab ──────────────────────────────────────────── */}
      {tab === 'chat' && (
        <Card accent className="fade-in">
          <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>AI Personal Trainer</div>
          <ChatSection userData={userData} />
        </Card>
      )}

      {/* ── Progress Tab ─────────────────────────────────────── */}
      {tab === 'progress' && (
        <ProgressTracker userData={userData} />
      )}
    </div>
  );
}
