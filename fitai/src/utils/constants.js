export const EXERCISES = {
  CHEST: [
    'Bench Press', 'Incline Bench', 'Decline Bench', 'Dumbbell Press',
    'Pec Deck', 'Cable Fly', 'Push Ups', 'Dips', 'Machine Press', 'Dumbbell Fly'
  ],
  BACK: [
    'Pull Ups', 'Lat Pulldown', 'Deadlift', 'Barbell Row', 'Seated Row',
    'T-Bar Row', 'Cable Row', 'Face Pull', 'Rack Pull', 'Hyperextension'
  ],
  SHOULDERS: [
    'Overhead Press', 'Arnold Press', 'Lateral Raise', 'Front Raise',
    'Rear Delt Fly', 'Upright Row', 'Shrugs', 'Machine Shoulder Press'
  ],
  BICEPS: [
    'Barbell Curl', 'Dumbbell Curl', 'Hammer Curl', 'Preacher Curl',
    'Cable Curl', 'Concentration Curl', 'EZ Bar Curl'
  ],
  TRICEPS: [
    'Pushdown', 'Skull Crushers', 'Rope Pushdown',
    'Overhead Extension', 'Dips', 'Close Grip Bench'
  ],
  LEGS: [
    'Squat', 'Front Squat', 'Leg Press', 'Leg Extension', 'Hamstring Curl',
    'Romanian Deadlift', 'Lunges', 'Bulgarian Split Squat', 'Hip Thrust', 'Calf Raises'
  ],
  ABS: [
    'Crunches', 'Hanging Leg Raise', 'Cable Crunch', 'Plank',
    'Russian Twist', 'Bicycle Crunch', 'Mountain Climbers', 'Ab Wheel'
  ],
  CARDIO: [
    'Running', 'Walking', 'Cycling', 'HIIT', 'Jump Rope', 'Stairmaster', 'Rowing'
  ],
};

export const MUSCLE_COLORS = {
  CHEST: '#f97316',
  BACK: '#06b6d4',
  SHOULDERS: '#a855f7',
  BICEPS: '#ec4899',
  TRICEPS: '#14b8a6',
  LEGS: '#eab308',
  ABS: '#22c55e',
  CARDIO: '#f43f5e',
};

export const SPLITS = {
  'Bro Split': ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Rest', 'Rest'],
  'Push Pull Legs': ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'],
  'Arnold Split': ['Chest/Back', 'Shoulders/Arms', 'Legs', 'Chest/Back', 'Shoulders/Arms', 'Legs', 'Rest'],
  'Upper Lower': ['Upper', 'Lower', 'Rest', 'Upper', 'Lower', 'Rest', 'Rest'],
  'Full Body': ['Full Body', 'Rest', 'Full Body', 'Rest', 'Full Body', 'Rest', 'Rest'],
};

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const GOALS = [
  { value: 'fat_loss', label: 'Fat Loss' },
  { value: 'muscle_gain', label: 'Muscle Gain' },
  { value: 'strength', label: 'Strength' },
  { value: 'endurance', label: 'Endurance' },
  { value: 'recomp', label: 'Recomp' },
];

export const EXPERIENCE_LEVELS = ['beginner', 'intermediate', 'advanced'];

export const TESTIMONIALS = [
  {
    stars: 5,
    text: 'Lost 18kg in 4 months following the AI plan. The predictions were scarily accurate — I hit my abs goal exactly when FitAI predicted!',
    name: 'Ahmed K.',
    result: '−18kg in 4 months',
    color: '#00f5c8',
  },
  {
    stars: 5,
    text: 'Gained 8kg of lean muscle mass. The split recommendation and progressive overload tracking is next level. No other app comes close.',
    name: 'Sara M.',
    result: '+8kg muscle in 6 months',
    color: '#7c3aed',
  },
  {
    stars: 5,
    text: 'Finally understood my macros and calorie targets. The diet analysis completely changed my approach to nutrition.',
    name: 'Usman R.',
    result: 'Full body recomp achieved',
    color: '#f97316',
  },
];

export const FEATURES = [
  {
    icon: '🤖',
    title: 'AI Fitness Analysis',
    desc: 'ML models analyze your body composition, goals, and performance to create a truly personalized training plan.',
  },
  {
    icon: '📊',
    title: 'Smart Predictions',
    desc: 'Predict your body transformation timeline, muscle gain, fat loss, and risk factors with data-driven accuracy.',
  },
  {
    icon: '💪',
    title: '100+ Exercises',
    desc: 'Complete exercise database with muscle group targeting, sets, reps, and progressive overload logic built-in.',
  },
  {
    icon: '🧬',
    title: 'Body Metrics',
    desc: 'BMI, BMR, TDEE, body fat estimation, lean mass calculation, and macro optimization all in one place.',
  },
  {
    icon: '🗓️',
    title: 'Workout Planner',
    desc: 'Auto-generated weekly training schedules based on your preferred split, experience, and available gym days.',
  },
  {
    icon: '🤝',
    title: 'AI Chat Trainer',
    desc: 'Ask anything about your fitness journey and get instant, personalized AI-powered coaching answers.',
  },
];

export const CONTACT_LINKS = [
  { icon: '📧', label: 'Email', val: 'musharibramzan950@gmail.com', url: 'mailto:musharibramzan950@gmail.com' },
  { icon: '💼', label: 'LinkedIn', val: 'musharib-ramzan-6609a739b', url: 'https://www.linkedin.com/in/musharib-ramzan-6609a739b' },
  { icon: '🌳', label: 'Linktree', val: '@Musharib_', url: 'https://linktr.ee/Musharib_' },
  { icon: '💻', label: 'GitHub', val: 'musharibramzan950-bit', url: 'https://github.com/musharibramzan950-bit' },
];
