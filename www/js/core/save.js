/* ═══════════════════════════════════════════════
   save.js — Save / Load (localStorage persistence)
═══════════════════════════════════════════════ */
const SAVE_KEY = 'gymrush_save_v3';
let lastSave = Date.now();

function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch(e){}
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      G = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), saved);
    }
  } catch(e){ G = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
}

function maybeAutoSave() {
  if (Date.now() - lastSave > 15000) { saveGame(); lastSave = Date.now(); }
}
