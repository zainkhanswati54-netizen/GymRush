/* ═══════════════════════════════════════════════
   dailyGoals.js — Daily Goal Pool (resets every 24h)
   + HUD scrolling story tickers
═══════════════════════════════════════════════ */
const DAILY_GOAL_POOL = [
  { id:'tap50',   title:'Tap 50 Times',        type:'taps',    target:50,   reward:200  },
  { id:'tap200',  title:'Tap 200 Times',       type:'taps',    target:200,  reward:800  },
  { id:'earn500', title:'Earn 500 Strength',   type:'earn',    target:500,  reward:300  },
  { id:'earn5k',  title:'Earn 5K Strength',    type:'earn',    target:5000, reward:2000 },
  { id:'buy2',    title:'Buy 2 Upgrades',      type:'buys',    target:2,    reward:500  },
  { id:'buy5',    title:'Buy 5 Upgrades',      type:'buys',    target:5,    reward:1500 },
];

const TICKERS = [
  'Coach Marco watches from the corner... impressed.',
  'Alex hits a new personal best! 💪',
  'Iron Paradise smells like sweat and ambition.',
  'Jordan glares from across the gym floor.',
  'The city is starting to hear about Iron Paradise.',
  'New equipment just arrived. Gains incoming!',
  'Someone just asked Alex for coaching advice.',
  'The treadmill squeaks — but Alex doesn\'t stop.',
  'A news crew filmed the gym. Going viral? 📱',
  'Coach Marco: "Not bad. Not bad at all."',
  'Three new members signed up today!',
  'Regional spotlight: Iron Paradise named #1 gym. 🏆',
];
