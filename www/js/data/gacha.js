/* ═══════════════════════════════════════════════
   gacha.js — "Recruit Random Booster" pool
   Each has a rarity weight (higher = more common)
   and a stacking multiplier.
═══════════════════════════════════════════════ */
const GACHA_POOL = [
  // COMMON (weight 60 total)
  { id:'g_swolecat',   emoji:'🐈', name:'Swole Cat',      rarity:'common',    weight:20, mult:1.05 },
  { id:'g_pup',        emoji:'🐕', name:'Gym Pup',        rarity:'common',    weight:20, mult:1.06 },
  { id:'g_bunny',      emoji:'🐰', name:'Cardio Bunny',   rarity:'common',    weight:20, mult:1.07 },
  // RARE (weight 30 total)
  { id:'g_ironcoach',  emoji:'🦉', name:'Iron Coach',     rarity:'rare',      weight:12, mult:1.18 },
  { id:'g_falcon',     emoji:'🦅', name:'Spotter Falcon', rarity:'rare',      weight:10, mult:1.20 },
  { id:'g_bear',       emoji:'🐻', name:'Bulk Bear',      rarity:'rare',      weight:8,  mult:1.22 },
  // LEGENDARY (weight 10 total)
  { id:'g_deity',      emoji:'🦄', name:'Gym Deity',      rarity:'legendary', weight:4,  mult:1.50 },
  { id:'g_phoenix',    emoji:'🐲', name:'Iron Phoenix',   rarity:'legendary', weight:3,  mult:1.55 },
  { id:'g_titan',      emoji:'🦁', name:'Titan Lion',     rarity:'legendary', weight:3,  mult:1.60 },
];
const GACHA_COST = 5000; // base strength cost per pull (scales 1.25x per pull)
const RARITY_COLOR = { common:'#9bb0c9', rare:'#5cc8ff', legendary:'#ffd700' };
