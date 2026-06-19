/* ═══════════════════════════════════════════════
   state.js — Game State Shape & Live State Object
═══════════════════════════════════════════════ */
const DEFAULT_STATE = {
  coins: 0,
  totalCoins: 0,
  level: 1,
  perClick: 1,
  perSec: 0,
  upgradeLevels: {},      // { upgradeId: levelCount }
  ownedChars: ['alex'],
  equippedChar: 'alex',
  ownedPets: [],
  equippedPet: null,
  achievements: {},       // { achId: true }
  storyUnlocked: [0],
  prestigeCount: 0,
  prestigeMult: 1.0,      // Golden Protein multiplier
  // Daily goals
  dailyGoals: [],
  dailyDate: '',
  dailyTaps: 0,
  dailyEarn: 0,
  dailyBuys: 0,
  // Session
  totalTaps: 0,
  // Gacha
  ownedBoosters: [],
  gachaPulls: 0,
  // Stat tracking for achievements
  rageTriggerCount: 0,
  frenzyTriggerCount: 0,
  poseCommandCount: 0,
  // Preferences
  musicOn: true,
  sfxOn: true,
};

/** G — the live, mutable game state. Other modules read/write this directly. */
let G = JSON.parse(JSON.stringify(DEFAULT_STATE));
