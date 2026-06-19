/* ═══════════════════════════════════════════════
   rageSystem.js — Rage Mode Combo System
   5+ taps within 1.5s triggers Rage Mode: screen
   glows, character pulses, taps are tripled.
   A meter depletes when tapping slows down.
═══════════════════════════════════════════════ */
let tapTimestamps = [];
let rageActive = false;
let rageMeter = 0;
let rageDecayInterval = null;
const RAGE_WINDOW_MS = 1500;
const RAGE_TAP_THRESHOLD = 5;
const RAGE_MULT = 3;

/** Called from onTap() every time the player taps */
function registerRageTap() {
  const now = Date.now();
  tapTimestamps.push(now);
  tapTimestamps = tapTimestamps.filter(t => now - t <= RAGE_WINDOW_MS);

  if (!rageActive && tapTimestamps.length >= RAGE_TAP_THRESHOLD) {
    activateRage();
  }
  if (rageActive) {
    rageMeter = 1; // refill while still combo-tapping
  }
}

function activateRage() {
  rageActive = true;
  rageMeter = 1;
  G.rageTriggerCount = (G.rageTriggerCount||0) + 1;
  SfxAudio.rageStart();
  MusicManager.riseIntensity();

  document.getElementById('rage-overlay').classList.add('active');
  document.getElementById('rage-meter-wrap').classList.add('show');
  document.getElementById('tap-char').classList.add('rage-pulse');

  const banner = document.getElementById('rage-banner');
  banner.textContent = '🔥 RAGE MODE! ×' + RAGE_MULT + ' STRENGTH';
  banner.classList.add('show');
  setTimeout(()=>banner.classList.remove('show'), 1400);

  if (rageDecayInterval) clearInterval(rageDecayInterval);
  rageDecayInterval = setInterval(() => {
    rageMeter -= 0.025; // ~4s to fully drain once tapping stops
    if (rageMeter <= 0) {
      rageMeter = 0;
      deactivateRage();
      return;
    }
    const fillEl = document.getElementById('rage-meter-fill');
    if (fillEl) fillEl.style.width = (rageMeter*100) + '%';
  }, 100);

  checkAchievements();
}

function deactivateRage() {
  rageActive = false;
  tapTimestamps = [];
  clearInterval(rageDecayInterval);
  rageDecayInterval = null;
  document.getElementById('rage-overlay').classList.remove('active');
  document.getElementById('rage-meter-wrap').classList.remove('show');
  document.getElementById('tap-char').classList.remove('rage-pulse');
  if (!(typeof frenzyActive !== 'undefined' && frenzyActive)) {
    MusicManager.lowerIntensity();
  }
  updateHUD();
}
