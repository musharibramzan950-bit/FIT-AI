// ─── Body Calculations ────────────────────────────────────────────────────────

export function calcBMI(weightKg, heightCm) {
  const h = heightCm / 100;
  return parseFloat((weightKg / (h * h)).toFixed(1));
}

export function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#3b82f6' };
  if (bmi < 25)   return { label: 'Normal',      color: '#22c55e' };
  if (bmi < 30)   return { label: 'Overweight',  color: '#eab308' };
  return                 { label: 'Obese',        color: '#ef4444' };
}

export function calcBMR(weightKg, heightCm, age, gender) {
  if (gender === 'male') {
    return Math.round(88.36 + 13.4 * weightKg + 4.8 * heightCm - 5.7 * age);
  }
  return Math.round(447.6 + 9.25 * weightKg + 3.1 * heightCm - 4.3 * age);
}

export function calcTDEE(bmr, gymDaysPerWeek) {
  const multipliers = [1.2, 1.375, 1.55, 1.55, 1.725, 1.725, 1.9];
  const idx = Math.min(Math.max(gymDaysPerWeek, 0), 6);
  return Math.round(bmr * multipliers[idx]);
}

export function calcBodyFat(bmi, age, gender) {
  if (gender === 'male') return parseFloat((1.2 * bmi + 0.23 * age - 16.2).toFixed(1));
  return parseFloat((1.2 * bmi + 0.23 * age - 5.4).toFixed(1));
}

export function calcLeanMass(weightKg, bodyFatPct) {
  return parseFloat((weightKg * (1 - bodyFatPct / 100)).toFixed(1));
}

export function calcMacroScore(protein, carbs, fat, weight) {
  const proteinScore  = Math.min(100, (protein / (weight * 1.8)) * 100);
  const carbScore     = carbs > 100 ? 100 : carbs;
  const fatScore      = fat >= 40 && fat <= 100 ? 100 : 60;
  return Math.round((proteinScore + carbScore + fatScore) / 3);
}

// ─── ML Predictions ───────────────────────────────────────────────────────────

export function mlPredict(data) {
  const {
    weight = 75, height = 175, age = 25, gender = 'male',
    calories, protein = 0, gymDays = 4, sleep = 7,
    experience = 'beginner', goal = 'fat_loss',
    bodyFat, injuries = [],
  } = data;

  const bmi     = calcBMI(weight, height);
  const bmr     = calcBMR(weight, height, age, gender);
  const tdee    = calcTDEE(bmr, gymDays);
  const bf      = bodyFat || calcBodyFat(bmi, age, gender);
  const deficit = calories ? tdee - calories : 0;

  // Multipliers
  const expMult     = experience === 'beginner' ? 1.2 : experience === 'intermediate' ? 0.8 : 0.5;
  const sleepScore  = sleep >= 8 ? 1 : sleep >= 7 ? 0.9 : sleep >= 6 ? 0.7 : 0.5;
  const proteinAdq  = protein >= weight * 1.8 ? 1 : protein >= weight * 1.2 ? 0.75 : 0.5;
  const trainScore  = Math.min(gymDays / 5, 1);
  const dietScore   = calories ? 1 : 0.7;

  const overallScore = Math.round(
    sleepScore * 20 + proteinAdq * 25 + trainScore * 25 + dietScore * 15 + (injuries.length === 0 ? 15 : 5)
  );

  // Abs timeline (weeks to ~10-12% BF for men, ~18-20% for women)
  const targetBF  = gender === 'male' ? 11 : 19;
  const bfToLose  = Math.max(0, bf - targetBF);
  const weeklyLoss = deficit > 0 ? (deficit * 7 / 7700) : 0.3;
  const absWeeks  = weeklyLoss > 0
    ? Math.round(bfToLose * weight / 100 / weeklyLoss * expMult)
    : Math.round(bfToLose * 5 * expMult);

  const musclePerMonth = experience === 'beginner' ? 0.9 : experience === 'intermediate' ? 0.5 : 0.25;
  const fatPerMonth    = deficit > 0 ? parseFloat((deficit * 30 / 7700).toFixed(1)) : 0;

  // Risk scores
  const overtrainRisk = gymDays >= 6 && sleep < 7 ? 85 : gymDays >= 5 && sleep < 6 ? 72 : gymDays >= 6 ? 55 : 28;
  const injuryRisk    = injuries.length > 0 ? 65 : experience === 'beginner' ? 38 : 18;
  const undereatRisk  = calories && calories < tdee * 0.7 ? 82 : calories && calories < tdee * 0.85 ? 50 : 15;
  const muscleLossRisk = calories && protein < weight * 1.0 ? 65 : 20;

  return {
    overallScore: Math.min(overallScore, 100),
    absWeeks:     Math.max(4, Math.min(absWeeks, 52)),
    absWeeksOpt:  Math.max(3, Math.round(Math.max(4, Math.min(absWeeks, 52)) * 0.72)),
    musclePerMonth,
    fatPerMonth,
    tdee,
    deficit,
    overtrainRisk,
    injuryRisk,
    undereatRisk,
    muscleLossRisk,
    proteinTarget: Math.round(weight * 1.8),
    calorieTarget: goal === 'fat_loss' ? tdee - 400 : goal === 'muscle_gain' ? tdee + 250 : tdee,
  };
}

export function generateWorkoutPlan(split, splitDays, selectedExercises, experience) {
  const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return splitDays.map((day, i) => {
    if (day === 'Rest') return { day: WEEKDAYS[i], name: 'Rest', exercises: [] };

    const d = day.toLowerCase();
    const relevantMuscles = [];
    if (d.includes('push') || d.includes('chest')) relevantMuscles.push('CHEST', 'SHOULDERS', 'TRICEPS');
    if (d.includes('pull') || d.includes('back'))  relevantMuscles.push('BACK', 'BICEPS');
    if (d.includes('leg'))                          relevantMuscles.push('LEGS', 'ABS');
    if (d.includes('upper'))                        relevantMuscles.push('CHEST', 'BACK', 'SHOULDERS', 'BICEPS', 'TRICEPS');
    if (d.includes('lower'))                        relevantMuscles.push('LEGS', 'ABS');
    if (d.includes('arm'))                          relevantMuscles.push('BICEPS', 'TRICEPS');
    if (d.includes('shoulder'))                     relevantMuscles.push('SHOULDERS');
    if (d.includes('full') || relevantMuscles.length === 0) {
      relevantMuscles.push('CHEST', 'BACK', 'SHOULDERS', 'BICEPS', 'TRICEPS', 'LEGS', 'ABS');
    }

    const { EXERCISES } = require('./constants');
    const pool = [...new Set(relevantMuscles)].flatMap(m => (EXERCISES[m] || []).slice(0, 3));

    const picked = selectedExercises.length > 0
      ? selectedExercises.filter(e => pool.includes(e)).slice(0, 6)
      : pool.slice(0, 5);

    const sets = experience === 'beginner' ? 3 : experience === 'intermediate' ? 4 : 5;
    const reps = experience === 'advanced' ? '4-8' : '8-12';

    return {
      day: WEEKDAYS[i],
      name: day,
      exercises: picked.map(name => ({ name, sets, reps, rest: '90s' })),
    };
  });
}
