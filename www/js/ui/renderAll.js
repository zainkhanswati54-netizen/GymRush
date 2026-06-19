/* ═══════════════════════════════════════════════
   renderAll.js — Aggregate full-UI render + toggles
═══════════════════════════════════════════════ */

function renderAll() {
  renderUpgrades();
  renderChars();
  renderGoals();
  renderStory();
  renderPrestige();
  updateHUD();
  syncCharDisplay();
}

function toggleMusic() {
  const isOn = MusicManager.toggle();
  const hudBtn = document.getElementById('music-toggle-hud');
  if (hudBtn) hudBtn.textContent = isOn ? '🔊' : '🔇';
  const splashBtn = document.getElementById('splash-music-toggle');
  if (splashBtn) {
    splashBtn.classList.toggle('on', isOn);
    splashBtn.querySelector('.label').textContent = isOn ? 'Music: ON' : 'Music: OFF';
  }
  saveGame();
}
