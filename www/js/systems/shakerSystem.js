/* ═══════════════════════════════════════════════
   shakerSystem.js — Golden Shaker Random Event
   Spawns every 60-120s. Catching it before it
   floats away (4.5s) grants 30s of Frenzy mode
   (×6 total multiplier on tap + passive income).
═══════════════════════════════════════════════ */
let frenzyActive = false;
let frenzyEndsAt = 0;
const FRENZY_MULT = 6;
let shakerSpawnTimer = null;
let activeShakerEl = null;

function scheduleNextShaker() {
  const delay = randInt(60000, 120000);
  if (shakerSpawnTimer) clearTimeout(shakerSpawnTimer);
  shakerSpawnTimer = setTimeout(spawnGoldenShaker, delay);
}

function spawnGoldenShaker() {
  if (activeShakerEl || !document.getElementById('game').classList.contains('active')) {
    scheduleNextShaker();
    return;
  }
  const zone = document.getElementById('tap-zone');
  const rect = zone.getBoundingClientRect();
  const startX = 20 + Math.random() * (rect.width - 60);
  const startY = rect.height - 40;

  const shaker = document.createElement('div');
  shaker.className = 'shaker';
  shaker.textContent = '🥤';
  shaker.style.left = startX + 'px';
  shaker.style.top  = startY + 'px';
  shaker.addEventListener('touchstart', catchShaker, {passive:false});
  shaker.addEventListener('click', catchShaker);
  zone.appendChild(shaker);
  activeShakerEl = shaker;
  SfxAudio.shakerSpawn();

  const lifeTimer = setTimeout(() => {
    if (activeShakerEl === shaker) {
      shaker.remove();
      activeShakerEl = null;
    }
    scheduleNextShaker();
  }, 4500);
  shaker._lifeTimer = lifeTimer;
}

function catchShaker(e) {
  e.preventDefault();
  e.stopPropagation();
  const shaker = e.currentTarget;
  if (shaker._lifeTimer) clearTimeout(shaker._lifeTimer);
  shaker.remove();
  activeShakerEl = null;

  SfxAudio.shakerCatch();
  activateFrenzy();
  scheduleNextShaker();
}

function activateFrenzy() {
  frenzyActive = true;
  frenzyEndsAt = Date.now() + 30000;
  G.frenzyTriggerCount = (G.frenzyTriggerCount||0) + 1;
  MusicManager.riseIntensity();

  const banner = document.getElementById('frenzy-banner');
  banner.textContent = '⚡ FRENZY ACTIVATED! +500% INCOME (30s)';
  banner.classList.add('show');
  setTimeout(()=>banner.classList.remove('show'), 1800);

  showToast('🥤 Golden Shaker caught! Frenzy mode for 30s!');
  updateHUD();
  checkAchievements();

  setTimeout(() => {
    if (Date.now() >= frenzyEndsAt) {
      frenzyActive = false;
      if (!(typeof rageActive !== 'undefined' && rageActive)) {
        MusicManager.lowerIntensity();
      }
      updateHUD();
      showToast('Frenzy mode ended.');
    }
  }, 30000);
}
