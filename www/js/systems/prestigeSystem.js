/* ═══════════════════════════════════════════════
   prestigeSystem.js — Rebirth System
   Resets coins/upgrades, grants a permanent
   Golden Protein multiplier (×1.5 per rebirth,
   stacking). Characters, pets, gacha boosters,
   and story progress are kept forever.
═══════════════════════════════════════════════ */

function tryPrestige() {
  if (G.level < 10) { showToast('⚠️ Reach Level 10 to Rebirth!'); return; }
  const newMult = +(G.prestigeMult * 1.5).toFixed(3);
  document.getElementById('pb-reward-text').textContent =
    '+1 Golden Protein Token → All gains ×' + newMult.toFixed(2);
  document.getElementById('prestige-overlay').classList.add('show');
}

function closePrestigeOverlay() {
  document.getElementById('prestige-overlay').classList.remove('show');
}

function confirmPrestige() {
  closePrestigeOverlay();
  G.prestigeCount++;
  G.prestigeMult = +(G.prestigeMult * 1.5).toFixed(3);

  const keep = {
    prestigeCount: G.prestigeCount,
    prestigeMult: G.prestigeMult,
    achievements: G.achievements,
    storyUnlocked: G.storyUnlocked,
    ownedChars: G.ownedChars,
    equippedChar: G.equippedChar,
    ownedPets: G.ownedPets,
    equippedPet: G.equippedPet,
    dailyGoals: G.dailyGoals,
    dailyDate: G.dailyDate,
    totalTaps: G.totalTaps,
    ownedBoosters: G.ownedBoosters,
    gachaPulls: G.gachaPulls,
    rageTriggerCount: G.rageTriggerCount,
    frenzyTriggerCount: G.frenzyTriggerCount,
    poseCommandCount: G.poseCommandCount,
    musicOn: G.musicOn,
    sfxOn: G.sfxOn,
  };
  G = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), keep);

  SfxAudio.prestige();
  saveGame();
  renderAll();
  showToast('🔥 REBORN! ×' + G.prestigeMult.toFixed(2) + ' Golden Protein active!');
  updateHUD();
}
