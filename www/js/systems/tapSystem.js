/* ═══════════════════════════════════════════════
   tapSystem.js — Core Tap Handling & Multiplier Math
═══════════════════════════════════════════════ */

/** EFFECTIVE MULTIPLIER = prestige × pet × gacha boosters */
function totalMult() {
  let m = G.prestigeMult;
  if (G.equippedPet) {
    const pet = PETS.find(p=>p.id===G.equippedPet);
    if (pet) m *= pet.mult;
  }
  G.ownedBoosters.forEach(bid => {
    const b = GACHA_POOL.find(g=>g.id===bid);
    if (b) m *= b.mult;
  });
  return m;
}

/** Tap-only multiplier layer: rage triples taps, frenzy boosts everything */
function tapMult() {
  let m = 1;
  if (typeof rageActive !== 'undefined' && rageActive) m *= RAGE_MULT;
  if (typeof frenzyActive !== 'undefined' && frenzyActive) m *= FRENZY_MULT;
  return m;
}

/** Passive-only multiplier layer */
function passiveMult() {
  return (typeof frenzyActive !== 'undefined' && frenzyActive) ? FRENZY_MULT : 1;
}

function effectivePerClick() {
  let base = G.perClick;
  const char = CHARACTERS.find(c=>c.id===G.equippedChar);
  if (char) base += char.bonusTap;
  return Math.floor(base * totalMult() * tapMult());
}

function effectivePerSec() {
  let base = G.perSec;
  const char = CHARACTERS.find(c=>c.id===G.equippedChar);
  if (char) base += char.bonusSec;
  return base * totalMult() * passiveMult();
}

/** Spawn a floating combat-text popup at exact pixel position */
function spawnFloat(parent, x, y, text, crit) {
  const el = document.createElement('div');
  el.className = 'float-txt' + (crit ? ' crit' : '');
  el.textContent = text;
  el.style.left  = (x - 20) + 'px';
  el.style.top   = (y - 10) + 'px';
  parent.appendChild(el);
  setTimeout(()=>el.remove(), 950);
}

/** Main tap handler — wired to touchstart/click on the tap zone */
function onTap(e) {
  SfxAudio.resume();
  e.preventDefault();

  // Notify idle system that the player is active (cancels idle poses)
  registerActivity();

  // Rage Mode velocity tracking
  registerRageTap();

  const gain = effectivePerClick();
  const isCrit = Math.random() < 0.08; // 8% crit chance
  const finalGain = isCrit ? gain * 3 : gain;

  G.coins += finalGain;
  G.totalCoins += finalGain;
  G.totalTaps++;
  G.dailyTaps++;
  G.dailyEarn += finalGain;

  const zone = document.getElementById('tap-zone');
  const rect = zone.getBoundingClientRect();
  const touch = e.changedTouches?.[0] || e;
  const x = (touch.clientX - rect.left);
  const y = (touch.clientY - rect.top);

  let label = '+' + fmt(finalGain);
  if (isCrit) label = '🔥 CRIT! +' + fmt(finalGain);
  if (typeof rageActive !== 'undefined' && rageActive) label = '⚡ +' + fmt(finalGain);
  spawnFloat(zone, x, y, label, isCrit || (typeof rageActive !== 'undefined' && rageActive));

  // Squash & stretch (skipped while a pose animation owns the character)
  if (!isPoseActive()) {
    const charEl = document.getElementById('tap-char');
    charEl.classList.remove('tapped');
    void charEl.offsetWidth;
    charEl.classList.add('tapped');
  }

  // Ripple
  const rip = document.createElement('div');
  rip.className = 'tap-ripple';
  rip.style.left = x + 'px'; rip.style.top = y + 'px';
  zone.appendChild(rip);
  setTimeout(()=>rip.remove(), 500);

  SfxAudio.tap();
  updateHUD();
  updateSwoleMeter();
  maybeTriggerPoseCommand();
  checkLevelUp();
  checkAchievements();
  checkDailyGoals();
  maybeAutoSave();
}

/** Auto income tick — runs every 100ms for smooth per-second accrual */
let autoAcc = 0;
function autoTick() {
  const ps = effectivePerSec();
  const delta = ps / 10;
  autoAcc += delta;

  if (autoAcc >= 1) {
    const add = Math.floor(autoAcc);
    autoAcc -= add;
    G.coins += add;
    G.totalCoins += add;
    G.dailyEarn += add;
    updateHUD();
    checkLevelUp();
    checkAchievements();
    checkDailyGoals();
  }

  // Tick generator bars
  UPGRADES.forEach(u => {
    if (u.timerSec > 0 && (G.upgradeLevels[u.id]||0) > 0) {
      generatorTimers[u.id] = (generatorTimers[u.id] || 0) + (0.1 / u.timerSec);
      if (generatorTimers[u.id] >= 1) generatorTimers[u.id] = 0;
      const bar = document.getElementById('upg-tbar-' + u.id);
      if (bar) bar.style.width = (generatorTimers[u.id]*100) + '%';
    }
  });
}

let generatorTimers = {}; // { upgradeId: progress 0..1 }
