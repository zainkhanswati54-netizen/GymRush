/* ═══════════════════════════════════════════════
   audioManager.js — Sound Effects Manager
   Uses procedural Web Audio API beeps as a working
   default. Drop real files into /assets/sfx/ and
   they'll automatically be used instead — see
   SFX_FILES map below.
═══════════════════════════════════════════════ */
const SfxAudio = (() => {
  let ctx = null;
  const fileCache = {}; // id -> HTMLAudioElement (preloaded)

  /* ── DROP YOUR OWN SOUND FILES HERE ──
     Place files at the paths below (any of mp3/ogg/wav).
     If a file fails to load, the procedural beep is used
     automatically as a fallback — nothing breaks. */
  const SFX_FILES = {
    tap:          'assets/sfx/tap.mp3',
    upgrade:      'assets/sfx/upgrade_buy.mp3',
    levelUp:      'assets/sfx/level_up.mp3',
    goal:         'assets/sfx/achievement.mp3',
    prestige:     'assets/sfx/prestige.mp3',
    buy:          'assets/sfx/buy_confirm.mp3',
    rageStart:    'assets/sfx/rage_start.mp3',
    shakerSpawn:  'assets/sfx/shaker_spawn.mp3',
    shakerCatch:  'assets/sfx/shaker_catch.mp3',
    gachaRoll:    'assets/sfx/gacha_tick.mp3',
    gachaReveal:  'assets/sfx/gacha_reveal.mp3',
    poseCommand:  'assets/sfx/pose_command.mp3',
    idleSnore:    'assets/sfx/idle_snore.mp3',
    wakeUp:       'assets/sfx/wake_up.mp3',
  };

  function getCtx() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){}
    }
    return ctx;
  }

  /** Procedural beep fallback — always works, no assets required */
  function beep(freq, dur, vol, type='sine') {
    const c = getCtx(); if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    o.connect(g); g.connect(c.destination);
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.start(c.currentTime); o.stop(c.currentTime + dur);
  }

  /** Try to play a real file; returns true if it attempted playback */
  function tryPlayFile(id) {
    if (!G.sfxOn) return true; // sfx muted — swallow silently, don't fall back to beep either
    const path = SFX_FILES[id];
    if (!path) return false;
    try {
      if (!fileCache[id]) {
        fileCache[id] = new Audio(path);
        fileCache[id].volume = 0.6;
      }
      const node = fileCache[id].cloneNode();
      node.volume = fileCache[id].volume;
      const p = node.play();
      if (p && p.catch) p.catch(() => { /* file missing/blocked — silently ignore, beep fallback handles it elsewhere if needed */ });
      return true;
    } catch(e) { return false; }
  }

  function play(id, beepFn) {
    if (!G.sfxOn) return;
    const playedFile = tryPlayFile(id);
    if (!playedFile) beepFn();
  }

  return {
    tap:          () => play('tap',         () => beep(220, 0.06, 0.15, 'sawtooth')),
    upgrade:      () => play('upgrade',      () => { beep(440,0.08,0.15); setTimeout(()=>beep(660,0.12,0.12),80); }),
    levelUp:      () => play('levelUp',      () => { [440,550,660,880].forEach((f,i)=>setTimeout(()=>beep(f,0.18,0.12),i*90)); }),
    goal:         () => play('goal',         () => { [660,880,1100].forEach((f,i)=>setTimeout(()=>beep(f,0.2,0.1),i*70)); }),
    prestige:     () => play('prestige',     () => { beep(80,0.5,0.2,'sawtooth'); setTimeout(()=>beep(1760,0.4,0.1),300); }),
    buy:          () => play('buy',          () => beep(330, 0.07, 0.12)),
    rageStart:    () => play('rageStart',    () => { beep(150,0.1,0.18,'sawtooth'); setTimeout(()=>beep(300,0.15,0.16,'sawtooth'),90); }),
    shakerSpawn:  () => play('shakerSpawn',  () => beep(1200,0.08,0.05)),
    shakerCatch:  () => play('shakerCatch',  () => { [880,1100,1320].forEach((f,i)=>setTimeout(()=>beep(f,0.15,0.13),i*60)); }),
    gachaRoll:    () => play('gachaRoll',    () => beep(200, 0.04, 0.08, 'square')),
    gachaReveal:  (rarity) => {
      if (G.sfxOn && tryPlayFile('gachaReveal')) return;
      const base = [440,550,660];
      if (rarity===2) base.push(880);
      if (rarity===3) base.push(880,1100,1320);
      base.forEach((f,i)=>setTimeout(()=>beep(f,0.22,0.14),i*100));
    },
    poseCommand:  () => play('poseCommand',  () => { beep(523,0.1,0.14); setTimeout(()=>beep(659,0.12,0.13),70); }),
    idleSnore:    () => play('idleSnore',    () => beep(120,0.3,0.05,'sine')),
    wakeUp:       () => play('wakeUp',       () => { beep(660,0.08,0.12); setTimeout(()=>beep(880,0.1,0.12),60); }),

    resume: () => { try { getCtx()?.resume(); } catch(e){} },
  };
})();
