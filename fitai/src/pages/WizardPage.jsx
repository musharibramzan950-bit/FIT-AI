import React, { useState, useMemo } from 'react';
import { FormInput, ToggleGroup, MetricCard, Card, Button, DumbbellSVG, Tag } from '../components/UI';
import { EXERCISES, MUSCLE_COLORS, SPLITS, WEEKDAYS, GOALS, EXPERIENCE_LEVELS } from '../utils/constants';
import { calcBMI, calcBMR, calcTDEE, calcBodyFat, calcLeanMass, bmiCategory } from '../utils/fitness';

const STEP_LABELS = ['Personal', 'Diet', 'Fitness', 'Split', 'Exercises'];

export default function WizardPage({ onComplete, user }) {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [exTab, setExTab] = useState('CHEST');

  const [data, setData] = useState({
    name: user?.name || '', age: '', gender: 'male', height: '', weight: '', goal: 'fat_loss',
    followsDiet: null, calories: '', protein: '', carbs: '', fat: '', mealsPerDay: '', water: '', cheatMeals: '', supplements: '',
    pushups: '', pullups: '', squats: '', bench: '', deadlift: '', canRun1km: true,
    experience: 'beginner', gymDays: 4, sleep: 7, injuries: [],
    split: 'Push Pull Legs', selectedExercises: [],
  });

  const set = k => v => setData(d => ({ ...d, [k]: v }));
  const setE = k => e => setData(d => ({ ...d, [k]: e.target.value }));

  const metrics = useMemo(() => {
    if (!data.weight || !data.height || !data.age) return null;
    const bmi = calcBMI(+data.weight, +data.height);
    const cat = bmiCategory(bmi);
    const bmr = calcBMR(+data.weight, +data.height, +data.age, data.gender);
    const tdee = calcTDEE(bmr, +data.gymDays);
    const bf = calcBodyFat(bmi, +data.age, data.gender);
    const lbm = calcLeanMass(+data.weight, bf);
    return { bmi, bmrCat: cat.label, bmrColor: cat.color, bmr, tdee, bf, lbm };
  }, [data.weight, data.height, data.age, data.gender, data.gymDays]);

  const toggleEx = ex => set('selectedExercises')(
    data.selectedExercises.includes(ex)
      ? data.selectedExercises.filter(e => e !== ex)
      : [...data.selectedExercises, ex]
  );

  const finish = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    onComplete({ ...data, ...metrics, weight: +data.weight, height: +data.height, age: +data.age, gymDays: +data.gymDays, sleep: +data.sleep, protein: +data.protein || 0, calories: +data.calories || 0 });
  };

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '2rem' }}>
      <DumbbellSVG size={200} />
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.5rem' }}>Analyzing Your Data</div>
        <p style={{ color: '#64748b' }}>Running ML models on your fitness profile…</p>
      </div>
      <div className="spinner" style={{ width: 44, height: 44, borderWidth: 4 }} />
    </div>
  );

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '5rem 1.5rem' }} className="page-enter">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00f5c8', marginBottom: '0.75rem', fontWeight: 600 }}>AI Analysis</div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 800 }}>Build Your AI Fitness Plan</h1>
        <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Complete all steps for your personalized AI-powered blueprint.</p>
      </div>

      {/* Step indicators */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {STEP_LABELS.map((label, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '0.82rem', fontWeight: 700,
                border: `2px solid ${step === i ? '#00f5c8' : step > i ? '#00f5c8' : 'rgba(255,255,255,0.1)'}`,
                background: step > i ? '#00f5c8' : step === i ? 'rgba(0,245,200,0.1)' : 'transparent',
                color: step > i ? '#000' : step === i ? '#00f5c8' : '#64748b',
                boxShadow: step === i ? '0 0 16px rgba(0,245,200,0.3)' : 'none',
                transition: 'all 0.3s',
              }}>
                {step > i ? '✓' : i + 1}
              </div>
              <div style={{ fontSize: '0.68rem', color: step >= i ? '#94a3b8' : '#475569', letterSpacing: '0.04em' }}>{label}</div>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div style={{ width: 40, height: 2, background: step > i ? '#00f5c8' : 'rgba(255,255,255,0.08)', borderRadius: 100, marginBottom: 20, transition: 'background 0.3s' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Card */}
      <Card accent>
        <div className="fade-in" key={step}>
          {step === 0 && <Step1 data={data} set={set} setE={setE} metrics={metrics} />}
          {step === 1 && <Step2 data={data} set={set} setE={setE} metrics={metrics} />}
          {step === 2 && <Step3 data={data} set={set} setE={setE} />}
          {step === 3 && <Step4 data={data} set={set} />}
          {step === 4 && <Step5 data={data} exTab={exTab} setExTab={setExTab} toggleEx={toggleEx} />}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            style={{
              background: 'none', border: '1px solid rgba(255,255,255,0.07)',
              color: step === 0 ? 'transparent' : '#64748b',
              fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.9rem',
              padding: '0.75rem 1.5rem', borderRadius: 10,
              cursor: step === 0 ? 'default' : 'pointer', transition: 'all 0.2s',
              pointerEvents: step === 0 ? 'none' : 'auto',
            }}
          >
            ← Back
          </button>
          {step < 4
            ? <button onClick={() => setStep(s => s + 1)} style={nextBtn}>Continue →</button>
            : <button onClick={finish} style={nextBtn}>🚀 Generate My AI Plan</button>
          }
        </div>
      </Card>
    </div>
  );
}

// ─── Step 1: Personal Info ─────────────────────────────────────────────────
function Step1({ data, set, setE, metrics }) {
  return (
    <div>
      <StepHeader title="Personal Information" desc="Tell us about yourself to get personalized metrics and predictions." />
      <div style={grid2}>
        <FormInput label="Name" value={data.name} onChange={setE('name')} placeholder="Your name" />
        <FormInput label="Age" type="number" value={data.age} onChange={setE('age')} placeholder="25" />
      </div>
      <div style={{ ...grid2, marginTop: '1.25rem' }}>
        <FormInput label="Height (cm)" type="number" value={data.height} onChange={setE('height')} placeholder="175" />
        <FormInput label="Weight (kg)" type="number" value={data.weight} onChange={setE('weight')} placeholder="75" />
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <FieldLabel>Gender</FieldLabel>
        <ToggleGroup options={[{value:'male',label:'Male'},{value:'female',label:'Female'}]} value={data.gender} onChange={set('gender')} />
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <FieldLabel>Primary Goal</FieldLabel>
        <ToggleGroup options={[{value:'fat_loss',label:'Fat Loss'},{value:'muscle_gain',label:'Muscle Gain'},{value:'strength',label:'Strength'},{value:'endurance',label:'Endurance'},{value:'recomp',label:'Recomp'}]} value={data.goal} onChange={set('goal')} />
      </div>
      {metrics && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '0.9rem', marginTop: '2rem' }}>
          <MetricCard label="BMI" value={metrics.bmi} sub={metrics.bmrCat} color={metrics.bmrColor} />
          <MetricCard label="BMR" value={metrics.bmr} sub="kcal/day" color="#a855f7" />
          <MetricCard label="TDEE" value={metrics.tdee} sub="kcal/day" color="#f97316" />
          <MetricCard label="Body Fat" value={`${metrics.bf}%`} sub={`${metrics.lbm}kg lean`} color="#22c55e" />
        </div>
      )}
    </div>
  );
}

// ─── Step 2: Diet ──────────────────────────────────────────────────────────
function Step2({ data, set, setE, metrics }) {
  return (
    <div>
      <StepHeader title="Diet & Nutrition" desc="Nutrition is responsible for 70-80% of body transformation results." />
      <div style={{ marginBottom: '1.75rem' }}>
        <FieldLabel>Do you follow a diet plan?</FieldLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: 8 }}>
          {[{ v: true, label: '✅ Yes — I track my nutrition', desc: 'Calorie & macro tracking' }, { v: false, label: '❌ No — I eat intuitively', desc: 'Unstructured eating' }].map(({ v, label, desc }) => (
            <div key={String(v)} onClick={() => set('followsDiet')(v)} style={{
              padding: '1.25rem', borderRadius: 12, cursor: 'pointer', transition: 'all 0.25s',
              border: `1px solid ${data.followsDiet === v ? 'rgba(0,245,200,0.45)' : 'rgba(255,255,255,0.07)'}`,
              background: data.followsDiet === v ? 'rgba(0,245,200,0.06)' : 'rgba(255,255,255,0.02)',
            }}>
              <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: 4, color: data.followsDiet === v ? '#00f5c8' : '#94a3b8' }}>{label}</div>
              <div style={{ fontSize: '0.78rem', color: '#475569' }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {data.followsDiet === false && (
        <div style={{ background: 'rgba(0,245,200,0.05)', border: '1px solid rgba(0,245,200,0.12)', borderRadius: 14, padding: '1.25rem' }}>
          <div style={{ fontWeight: 600, color: '#00f5c8', marginBottom: 6 }}>💡 Nutrition Still Matters</div>
          <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.65 }}>
            Diet drives 70–80% of fat loss and muscle gain results. Even basic awareness helps. You can still continue and get predictions — results will improve dramatically if you add tracking later.
          </p>
        </div>
      )}

      {data.followsDiet === true && (
        <>
          <div style={grid2}>
            <FormInput label="Daily Calories" type="number" value={data.calories} onChange={setE('calories')} placeholder={metrics?.tdee || 2000} hint={metrics ? `Maintenance: ${metrics.tdee} kcal` : ''} />
            <FormInput label="Protein (g)" type="number" value={data.protein} onChange={setE('protein')} placeholder="150" hint={metrics ? `Target: ${Math.round((metrics.lbm || 75) * 1.8 * 0.6)}g min` : ''} />
          </div>
          <div style={{ ...grid2, marginTop: '1.25rem' }}>
            <FormInput label="Carbs (g)" type="number" value={data.carbs} onChange={setE('carbs')} placeholder="200" />
            <FormInput label="Fats (g)" type="number" value={data.fat} onChange={setE('fat')} placeholder="60" />
          </div>
          <div style={{ ...grid2, marginTop: '1.25rem' }}>
            <FormInput label="Meals per Day" type="number" value={data.mealsPerDay} onChange={setE('mealsPerDay')} placeholder="4" />
            <FormInput label="Water (L/day)" type="number" value={data.water} onChange={setE('water')} placeholder="3" />
          </div>
          <div style={{ ...grid2, marginTop: '1.25rem' }}>
            <FormInput label="Cheat Meals/Week" type="number" value={data.cheatMeals} onChange={setE('cheatMeals')} placeholder="1" />
            <FormInput label="Supplements" value={data.supplements} onChange={setE('supplements')} placeholder="Creatine, Whey, etc." />
          </div>
          {data.calories && metrics && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '0.9rem', marginTop: '1.5rem' }}>
              <MetricCard
                label={+data.calories < metrics.tdee ? 'Calorie Deficit' : 'Calorie Surplus'}
                value={`${+data.calories < metrics.tdee ? '-' : '+'}${Math.abs(+data.calories - metrics.tdee)}`}
                color={+data.calories < metrics.tdee ? '#22c55e' : '#f97316'}
              />
              {data.protein && (
                <MetricCard
                  label="Protein Status"
                  value={+data.protein >= (metrics.lbm || 70) * 1.8 * 0.6 ? '✓ Good' : '⚠ Low'}
                  sub={`${data.protein}g / ${Math.round((metrics.lbm || 70) * 1.8 * 0.6)}g target`}
                  color={+data.protein >= (metrics.lbm || 70) * 1.8 * 0.6 ? '#22c55e' : '#eab308'}
                />
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── Step 3: Fitness ───────────────────────────────────────────────────────
function Step3({ data, set, setE }) {
  return (
    <div>
      <StepHeader title="Fitness Assessment" desc="Your current levels help calibrate predictions and recommendations." />
      <div style={grid2}>
        <FormInput label="Max Push-ups" type="number" value={data.pushups} onChange={setE('pushups')} placeholder="20" />
        <FormInput label="Max Pull-ups" type="number" value={data.pullups} onChange={setE('pullups')} placeholder="8" />
      </div>
      <div style={{ ...grid2, marginTop: '1.25rem' }}>
        <FormInput label="Bench Press (kg)" type="number" value={data.bench} onChange={setE('bench')} placeholder="60" />
        <FormInput label="Deadlift (kg)" type="number" value={data.deadlift} onChange={setE('deadlift')} placeholder="80" />
      </div>
      <div style={{ ...grid2, marginTop: '1.25rem' }}>
        <FormInput label="Gym Days / Week" type="number" value={data.gymDays} onChange={setE('gymDays')} placeholder="4" />
        <FormInput label="Sleep Hours / Night" type="number" value={data.sleep} onChange={setE('sleep')} placeholder="7" />
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <FieldLabel>Experience Level</FieldLabel>
        <ToggleGroup options={EXPERIENCE_LEVELS.map(e => ({ value: e, label: e.charAt(0).toUpperCase() + e.slice(1) }))} value={data.experience} onChange={set('experience')} />
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <FieldLabel>Can you run 1km without stopping?</FieldLabel>
        <ToggleGroup options={[{value:true,label:'Yes'},{value:false,label:'No'}]} value={data.canRun1km} onChange={set('canRun1km')} />
      </div>
      <div style={{ marginTop: '1.25rem' }}>
        <FormInput label="Current Injuries (comma-separated)" value={data.injuries.join(', ')} onChange={e => set('injuries')(e.target.value.split(',').map(s => s.trim()).filter(Boolean))} placeholder="Knee pain, lower back, shoulder…" />
      </div>
    </div>
  );
}

// ─── Step 4: Split ─────────────────────────────────────────────────────────
function Step4({ data, set }) {
  return (
    <div>
      <StepHeader title="Training Split" desc="Choose your preferred weekly workout structure." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '1rem' }}>
        {Object.entries(SPLITS).map(([name, days]) => (
          <div
            key={name}
            onClick={() => set('split')(name)}
            style={{
              background: data.split === name ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${data.split === name ? 'rgba(124,58,237,0.55)' : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 14, padding: '1.4rem', cursor: 'pointer',
              transition: 'all 0.25s', textAlign: 'center',
              boxShadow: data.split === name ? '0 0 20px rgba(124,58,237,0.2)' : 'none',
            }}
          >
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: 6, color: data.split === name ? '#a855f7' : '#f1f5f9' }}>{name}</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.9rem' }}>{days.filter(d => d !== 'Rest').length} training days</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {days.map((d, i) => (
                <div key={i} style={{ fontSize: '0.7rem', color: d === 'Rest' ? '#475569' : '#00f5c8', letterSpacing: '0.03em' }}>
                  {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}: {d}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Step 5: Exercises ─────────────────────────────────────────────────────
function Step5({ data, exTab, setExTab, toggleEx }) {
  const totalSelected = data.selectedExercises.length;
  return (
    <div>
      <StepHeader title="Exercise Library" desc={`Select exercises to include in your plan. ${totalSelected} selected so far.`} />
      {/* Muscle tabs */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {Object.keys(EXERCISES).map(m => {
          const cnt = EXERCISES[m].filter(e => data.selectedExercises.includes(e)).length;
          return (
            <button
              key={m}
              onClick={() => setExTab(m)}
              style={{
                padding: '0.4rem 0.9rem', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s',
                border: `1px solid ${exTab === m ? 'rgba(0,245,200,0.5)' : 'rgba(255,255,255,0.07)'}`,
                background: exTab === m ? 'rgba(0,245,200,0.08)' : 'none',
                color: exTab === m ? '#00f5c8' : '#64748b',
                fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.8rem', fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: 6,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: MUSCLE_COLORS[m], flexShrink: 0 }} />
              {m} {cnt > 0 && <span style={{ background: 'rgba(0,245,200,0.15)', color: '#00f5c8', borderRadius: 100, padding: '0 5px', fontSize: '0.68rem', fontWeight: 700 }}>{cnt}</span>}
            </button>
          );
        })}
      </div>
      {/* Exercises grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px,1fr))', gap: '0.65rem' }}>
        {EXERCISES[exTab].map(ex => {
          const sel = data.selectedExercises.includes(ex);
          return (
            <div
              key={ex}
              onClick={() => toggleEx(ex)}
              style={{
                padding: '0.7rem 0.9rem', borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s',
                border: `1px solid ${sel ? 'rgba(0,245,200,0.45)' : 'rgba(255,255,255,0.07)'}`,
                background: sel ? 'rgba(0,245,200,0.08)' : '#1e293b',
                color: sel ? '#00f5c8' : '#94a3b8',
                fontSize: '0.87rem', display: 'flex', alignItems: 'center', gap: '0.6rem',
              }}
            >
              <span style={{
                width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                border: `1px solid ${sel ? '#00f5c8' : 'rgba(255,255,255,0.12)'}`,
                background: sel ? '#00f5c8' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', color: '#000', fontWeight: 800,
              }}>
                {sel ? '✓' : ''}
              </span>
              {ex}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Shared sub-components ──────────────────────────────────────────────────
function StepHeader({ title, desc }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.55rem', fontWeight: 800, marginBottom: '0.5rem' }}>{title}</h2>
      <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{desc}</p>
    </div>
  );
}
function FieldLabel({ children }) {
  return <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 8 }}>{children}</div>;
}
const grid2 = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' };
const nextBtn = {
  background: 'linear-gradient(135deg, #00f5c8, #00c4a0)', color: '#000',
  fontWeight: 700, fontSize: '0.92rem', padding: '0.8rem 2rem',
  borderRadius: 12, border: 'none', cursor: 'pointer',
  fontFamily: "'Space Grotesk', sans-serif",
};
