/* ═══════════════════════════════════════════════════════════
   main.js — Game Bootstrap
   Wires DOM events, loads save data, starts all game loops.
   All other modules must be loaded (via <script> tags in
   index.html) BEFORE this file.
═══════════════════════════════════════════════════════════ */

function startGame() {
  SfxAudio.resume();
  MusicManager.startGameplay();
  document.getElementById('splash').classList.remove('active');
  document.getElementById('game').classList.add('active');
  renderAll();
  updateSwoleMeter();
  scheduleNextShaker();
  schedulePoseCommand();
  registerActivity();
  document.getElementById('tap-char').classList.add('pose-active');
}

function init() {
  loadGame();
  initDailyGoals();

  // Splash music init (will actually start playing once a user gesture unlocks audio)
  MusicManager.initMenu();

  const splashMusicBtn = document.getElementById('splash-music-toggle');
  if (splashMusicBtn) {
    splashMusicBtn.classList.toggle('on', G.musicOn);
    splashMusicBtn.addEventListener('click', toggleMusic);
  }

  const hudMusicBtn = document.getElementById('music-toggle-hud');
  if (hudMusicBtn) hudMusicBtn.addEventListener('click', toggleMusic);

  // Splash play button — both touch and click for cross-platform reliability
  const playBtn = document.getElementById('btn-play');
  playBtn.addEventListener('touchstart', e=>{ e.preventDefault(); startGame(); }, {passive:false});
  playBtn.addEventListener('click', startGame);

  // Tap zone — touchstart + click, with touchend prevented to stop double-fire
  const tz = document.getElementById('tap-zone');
  tz.addEventListener('touchstart', onTap, {passive:false});
  tz.addEventListener('click', onTap);
  tz.addEventListener('touchend', e=>e.preventDefault(), {passive:false});

  // Idle pose director
  startIdleDirector();

  // Core game loops
  setInterval(autoTick, 100);                   // auto income + generator tick bars
  setInterval(refreshUpgradeButtons, 500);       // upgrade afford state
  setInterval(()=>{ saveGame(); }, 30000);       // autosave
  setInterval(rotateTicker, 9000);               // HUD story ticker rotation
  setInterval(checkStoryUnlocks, 5000);          // story chapter checks
  setInterval(()=>{ renderPrestige(); }, 3000);  // daily goal UI refresh

  syncCharDisplay();
}

window.addEventListener('DOMContentLoaded', init);
window.addEventListener('pagehide', saveGame);
window.addEventListener('blur', saveGame);
