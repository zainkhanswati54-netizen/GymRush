/* ═══════════════════════════════════════════════
   gachaSystem.js — "Recruit Random Booster" Gacha
═══════════════════════════════════════════════ */
let gachaRolling = false;

function gachaCost() {
  return Math.floor(GACHA_COST * Math.pow(1.25, G.gachaPulls));
}

function rollGacha() {
  const totalWeight = GACHA_POOL.reduce((s,g)=>s+g.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const g of GACHA_POOL) {
    if (roll < g.weight) return g;
    roll -= g.weight;
  }
  return GACHA_POOL[0];
}

function startGachaPull() {
  if (gachaRolling) return;
  const cost = gachaCost();
  if (G.coins < cost) { showToast('❌ Not enough strength to recruit!'); return; }

  G.coins -= cost;
  G.gachaPulls++;
  gachaRolling = true;
  updateHUD();
  renderChars();

  const result = rollGacha();

  const overlay  = document.getElementById('gacha-overlay');
  const capsule  = document.getElementById('gacha-capsule');
  const tag      = document.getElementById('gacha-rarity-tag');
  const nameEl   = document.getElementById('gacha-result-name');
  const bonusEl  = document.getElementById('gacha-result-bonus');
  const closeBtn = document.getElementById('btn-gacha-close');

  capsule.textContent = '🎁';
  capsule.className = 'gacha-capsule';
  tag.className = 'gacha-rarity-tag';
  nameEl.className = 'gacha-result-name';
  bonusEl.className = 'gacha-result-bonus';
  closeBtn.className = 'btn-gacha-close';

  overlay.classList.add('show');

  let tickInterval = setInterval(() => SfxAudio.gachaRoll(), 120);

  setTimeout(() => {
    clearInterval(tickInterval);
    capsule.textContent = result.emoji;
    capsule.classList.add('reveal');

    tag.textContent = result.rarity.toUpperCase();
    tag.classList.add('show', 'rarity-' + result.rarity);

    nameEl.textContent = result.name;
    nameEl.classList.add('show');

    bonusEl.textContent = '×' + result.mult.toFixed(2) + ' all gains (stacks!)';
    bonusEl.classList.add('show');

    closeBtn.classList.add('show');

    SfxAudio.gachaReveal(result.rarity==='legendary'?3:result.rarity==='rare'?2:1);

    G.ownedBoosters.push(result.id);
    gachaRolling = false;
    saveGame();
    renderChars();
    checkAchievements();
  }, 1400);
}

function closeGachaOverlay() {
  document.getElementById('gacha-overlay').classList.remove('show');
}
