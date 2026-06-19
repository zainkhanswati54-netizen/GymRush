/* ═══════════════════════════════════════════════
   achievements.js — Achievement / Goal Definitions
   req(s) receives the live game state and returns bool
═══════════════════════════════════════════════ */
const ACHIEVEMENTS = [
  { id:'first',      icon:'👆', name:'First Rep',         desc:'Tap for the first time.',               req:s=>s.totalCoins>=1     },
  { id:'rookie100',  icon:'🥉', name:'Rookie Gains',      desc:'Earn 100 total strength.',              req:s=>s.totalCoins>=100   },
  { id:'lvl5',       icon:'📈', name:'Level 5 Grind',     desc:'Reach Level 5.',                        req:s=>s.level>=5          },
  { id:'buy3',       icon:'🔧', name:'Upgrader',          desc:'Buy 3 different upgrades.',             req:s=>Object.keys(s.upgradeLevels).filter(k=>s.upgradeLevels[k]>0).length>=3 },
  { id:'k1',         icon:'💰', name:'First Thousand',    desc:'Earn 1,000 total strength.',            req:s=>s.totalCoins>=1000  },
  { id:'pet1',       icon:'🐾', name:'Got a Pet!',        desc:'Adopt your first gym pet.',             req:s=>s.ownedPets.length>=1},
  { id:'lvl10',      icon:'🔥', name:'On Fire',           desc:'Reach Level 10.',                       req:s=>s.level>=10         },
  { id:'k10',        icon:'💎', name:'Big Money',         desc:'Earn 10,000 total strength.',           req:s=>s.totalCoins>=10000 },
  { id:'passive10',  icon:'⚡', name:'Passive King',      desc:'Reach 10 strength/sec.',                req:s=>s.perSec>=10        },
  { id:'char3',      icon:'🦸', name:'Character Collector',desc:'Unlock 3 characters.',                 req:s=>s.ownedChars.length>=3},
  { id:'lvl20',      icon:'👑', name:'Champion',          desc:'Reach Level 20.',                       req:s=>s.level>=20         },
  { id:'prestige1',  icon:'🔥', name:'Reborn',            desc:'Complete your first Rebirth.',          req:s=>s.prestigeCount>=1  },
  { id:'k100',       icon:'🌟', name:'Iron Millionaire',  desc:'Earn 100,000 total strength.',          req:s=>s.totalCoins>=100000},
  { id:'lvl30',      icon:'🏆', name:'Living Legend',     desc:'Reach Level 30.',                       req:s=>s.level>=30         },
  { id:'gacha1',     icon:'🎁', name:'First Recruit',     desc:'Pull your first Booster.',              req:s=>s.ownedBoosters.length>=1 },
  { id:'gachaLeg',   icon:'🌈', name:'Jackpot!',          desc:'Recruit a Legendary Booster.',          req:s=>s.ownedBoosters.some(id=>GACHA_POOL.find(g=>g.id===id)?.rarity==='legendary') },
  { id:'gacha10',    icon:'📦', name:'Booster Collector', desc:'Recruit 10 Boosters total.',            req:s=>s.ownedBoosters.length>=10 },
  { id:'rage1',      icon:'😤', name:'Anger Issues',      desc:'Trigger Rage Mode for the first time.', req:s=>s.rageTriggerCount>=1 },
  { id:'rage25',     icon:'💢', name:'Rage Machine',      desc:'Trigger Rage Mode 25 times.',           req:s=>s.rageTriggerCount>=25 },
  { id:'frenzy1',    icon:'🥤', name:'Shaker Catcher',    desc:'Catch your first Golden Shaker.',       req:s=>s.frenzyTriggerCount>=1 },
  { id:'frenzy10',   icon:'⚡', name:'Frenzy Addict',     desc:'Trigger Frenzy mode 10 times.',         req:s=>s.frenzyTriggerCount>=10 },
];
