/* ═══════════════════════════════════════════════
   upgrades.js — Tap & Auto-Generator Upgrades
   id, icon, name, desc, baseCost, costMult,
   clickBonus, secBonus, maxLevel (0=unlimited),
   timerSec (for passive generators, shows tick bar)
═══════════════════════════════════════════════ */
const UPGRADES = [
  { id:'dumbbells',  icon:'🏋️', name:'Buy Dumbbells',       desc:'+1 per tap — starter weights.',      baseCost:50,    costMult:1.35, clickBonus:1,  secBonus:0,  maxLevel:0,  timerSec:0   },
  { id:'treadmill',  icon:'🏃', name:'Treadmill Sessions',  desc:'Auto-trains while you rest. +1/s',   baseCost:120,   costMult:1.40, clickBonus:0,  secBonus:1,  maxLevel:0,  timerSec:6   },
  { id:'protein',    icon:'🥤', name:'Protein Shakes',      desc:'+2 per tap. Gains compound.',        baseCost:300,   costMult:1.38, clickBonus:2,  secBonus:0,  maxLevel:0,  timerSec:0   },
  { id:'trainer',    icon:'👟', name:'Personal Trainer',    desc:'Expert coaching. +3/s passive.',     baseCost:800,   costMult:1.45, clickBonus:0,  secBonus:3,  maxLevel:0,  timerSec:8   },
  { id:'gloves',     icon:'🥊', name:'Boxing Gloves',       desc:'+5 per tap. Punch harder.',          baseCost:1500,  costMult:1.40, clickBonus:5,  secBonus:0,  maxLevel:0,  timerSec:0   },
  { id:'sauna',      icon:'🧖', name:'Recovery Sauna',      desc:'Boosts recovery. +5/s.',             baseCost:3200,  costMult:1.45, clickBonus:0,  secBonus:5,  maxLevel:0,  timerSec:10  },
  { id:'creatine',   icon:'💊', name:'Creatine Stack',      desc:'+10 per tap. Science-backed.',       baseCost:6000,  costMult:1.42, clickBonus:10, secBonus:0,  maxLevel:0,  timerSec:0   },
  { id:'spinclass',  icon:'🚴', name:'Spin Class Studio',   desc:'Group energy. +8/s.',                baseCost:10000, costMult:1.48, clickBonus:0,  secBonus:8,  maxLevel:0,  timerSec:12  },
  { id:'hgh',        icon:'⚗️', name:'Sports Science Lab',  desc:'+25 per tap. Next-level gains.',     baseCost:22000, costMult:1.45, clickBonus:25, secBonus:0,  maxLevel:0,  timerSec:0   },
  { id:'robo',       icon:'🤖', name:'AI Workout Bot',      desc:'Trains 24/7. +20/s.',                baseCost:40000, costMult:1.50, clickBonus:0,  secBonus:20, maxLevel:0,  timerSec:15  },
  { id:'stadium',    icon:'🏟️', name:'Build a Stadium',     desc:'City-wide inspiration. +50/s.',      baseCost:100000,costMult:1.55, clickBonus:0,  secBonus:50, maxLevel:0,  timerSec:20  },
  { id:'legend',     icon:'⭐', name:'Become a Legend',     desc:'+100 per tap. Unlimited power.',     baseCost:250000,costMult:1.60, clickBonus:100,secBonus:0,  maxLevel:0,  timerSec:0   },
];
