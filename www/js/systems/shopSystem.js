/* ═══════════════════════════════════════════════
   shopSystem.js — Upgrade / Character / Pet purchases
═══════════════════════════════════════════════ */

function upgradeCost(u) {
  const lvl = G.upgradeLevels[u.id] || 0;
  return Math.floor(u.baseCost * Math.pow(u.costMult, lvl));
}

function buyUpgrade(id) {
  const u = UPGRADES.find(x=>x.id===id);
  if (!u) return;
  const cost = upgradeCost(u);
  if (G.coins < cost) return;

  G.coins -= cost;
  G.upgradeLevels[id] = (G.upgradeLevels[id]||0) + 1;
  G.perClick += u.clickBonus;
  G.perSec   += u.secBonus;
  G.dailyBuys++;

  SfxAudio.upgrade();
  updateHUD();
  renderUpgrades();
  checkAchievements();
  checkDailyGoals();
  showToast('✅ ' + u.name + ' purchased!');
  maybeAutoSave();
}

function buyChar(id) {
  const ch = CHARACTERS.find(c=>c.id===id);
  if (!ch || G.ownedChars.includes(id)) return;
  if (G.coins < ch.cost) { showToast('❌ Not enough strength!'); return; }
  G.coins -= ch.cost;
  G.ownedChars.push(id);
  SfxAudio.buy();
  showToast('🦸 ' + ch.name + ' unlocked!');
  renderChars();
  updateHUD();
  checkAchievements();
}

function equipChar(id) {
  if (!G.ownedChars.includes(id)) return;
  G.equippedChar = id;
  syncCharDisplay();
  renderChars();
  const ch = CHARACTERS.find(c=>c.id===id);
  showToast('✅ Equipped ' + ch.name);
  updateHUD();
}

function buyPet(id) {
  const pet = PETS.find(p=>p.id===id);
  if (!pet || G.ownedPets.includes(id)) return;
  if (G.coins < pet.cost) { showToast('❌ Not enough strength!'); return; }
  G.coins -= pet.cost;
  G.ownedPets.push(id);
  SfxAudio.buy();
  showToast('🐾 ' + pet.name + ' adopted!');
  renderChars();
  updateHUD();
  checkAchievements();
}

function equipPet(id) {
  if (!G.ownedPets.includes(id)) return;
  G.equippedPet = id;
  const pet = PETS.find(p=>p.id===id);
  const petEl = document.getElementById('tap-pet');
  petEl.textContent = pet.emoji;
  petEl.style.display = 'block';
  renderChars();
  showToast('✅ ' + pet.name + ' is your companion!');
  updateHUD();
}
