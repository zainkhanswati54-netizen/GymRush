/* ═══════════════════════════════════════════════
   musicManager.js — Background Music System
   Plays a looping background track and dynamically
   layers in extra intensity during Rage Mode/Frenzy
   to make tapping feel more exciting and rewarding.

   DROP YOUR OWN MUSIC FILES:
   - assets/music/main_loop.mp3      (calm/normal gameplay loop)
   - assets/music/intense_layer.mp3  (extra layer that fades in
                                       during Rage Mode / Frenzy —
                                       should be same length/tempo
                                       as main_loop.mp3 so they sync)
   - assets/music/menu_loop.mp3      (splash screen music)

   If files are missing, the manager fails silently —
   the game works perfectly with no music at all.
═══════════════════════════════════════════════ */
const MusicManager = (() => {
  let menuTrack = null;
  let mainTrack = null;
  let intenseTrack = null;
  let started = false;
  let intensityTarget = 0; // 0 = calm, 1 = full intensity layer volume
  let intensityCurrent = 0;
  let fadeInterval = null;

  const PATHS = {
    menu:    'assets/music/menu_loop.mp3',
    main:    'assets/music/main_loop.mp3',
    intense: 'assets/music/intense_layer.mp3',
  };
  const BASE_VOL = 0.35;
  const INTENSE_VOL = 0.45;

  function makeLoop(path) {
    try {
      const a = new Audio(path);
      a.loop = true;
      a.volume = 0;
      return a;
    } catch(e) { return null; }
  }

  function safePlay(track) {
    if (!track) return;
    const p = track.play();
    if (p && p.catch) p.catch(()=>{ /* blocked until user gesture, or file missing — ignore */ });
  }

  function startFader() {
    if (fadeInterval) return;
    fadeInterval = setInterval(() => {
      if (Math.abs(intensityCurrent - intensityTarget) < 0.01) {
        intensityCurrent = intensityTarget;
      } else {
        intensityCurrent += (intensityTarget - intensityCurrent) * 0.08;
      }
      if (intenseTrack) intenseTrack.volume = G.musicOn ? INTENSE_VOL * intensityCurrent : 0;
    }, 80);
  }

  return {
    /** Call once after the player's first interaction (audio unlock) */
    initMenu() {
      if (menuTrack) return;
      menuTrack = makeLoop(PATHS.menu);
      if (G.musicOn && menuTrack) { menuTrack.volume = BASE_VOL; safePlay(menuTrack); }
    },

    /** Switch from menu music to in-game music when the player starts */
    startGameplay() {
      if (menuTrack) { menuTrack.pause(); }
      if (!mainTrack)    mainTrack    = makeLoop(PATHS.main);
      if (!intenseTrack) intenseTrack = makeLoop(PATHS.intense);
      started = true;
      if (G.musicOn) {
        if (mainTrack)    { mainTrack.volume = BASE_VOL; safePlay(mainTrack); }
        if (intenseTrack) { intenseTrack.volume = 0; safePlay(intenseTrack); }
      }
      startFader();
    },

    /** Raise the intensity layer — call when Rage Mode / Frenzy activates */
    riseIntensity() { intensityTarget = 1; },
    /** Lower the intensity layer — call when Rage Mode / Frenzy ends */
    lowerIntensity() { intensityTarget = 0; },

    /** Toggle music on/off (persists via G.musicOn) */
    toggle() {
      G.musicOn = !G.musicOn;
      if (G.musicOn) {
        if (started) {
          if (mainTrack)    { mainTrack.volume = BASE_VOL; safePlay(mainTrack); }
          if (intenseTrack) safePlay(intenseTrack);
        } else if (menuTrack) {
          menuTrack.volume = BASE_VOL; safePlay(menuTrack);
        }
      } else {
        if (menuTrack)    menuTrack.volume = 0;
        if (mainTrack)    mainTrack.volume = 0;
        if (intenseTrack) intenseTrack.volume = 0;
      }
      return G.musicOn;
    },

    isOn() { return G.musicOn; },
  };
})();
