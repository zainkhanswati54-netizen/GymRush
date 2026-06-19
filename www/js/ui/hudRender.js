/* ═══════════════════════════════════════════════
   hudRender.js — Top HUD, Stats Row, Character Sync
═══════════════════════════════════════════════ */

function updateHUD() {
  document.getElementById('hud-coins').textContent = fmt(G.coins);
  document.getElementById('st-str').textContent = fmt(G.totalCoins);
  document.getElementById('st-tap').textContent  = fmt(effectivePerClick());
  document.getElementById('st-sec').textContent  = fmt(effectivePerSec());

  let curLv = LEVELS[0], nextLv = LEVELS[1];
  for (let i=LEVELS.length-1;i>=0;i--) {
    if (G.totalCoins >= LEVELS[i].req) { curLv = LEVELS[i]; nextLv = LEVELS[i+1]||null; break; }
  }
  document.getElementById('hud-lvl').textContent = curLv.level;
  document.getElementById('hud-lvl-name').textContent = curLv.name.toUpperCase();
  document.getElementById('lp-left').textContent = 'Level ' + curLv.level + ' — ' + curLv.name;

  const prevR = curLv.req, nextR = nextLv ? nextLv.req : curLv.req;
  const pct = nextLv ? Math.min(100, ((G.totalCoins-prevR)/(nextR-prevR))*100) : 100;
  document.getElementById('lp-fill').style.width = pct + '%';
  document.getElementById('lp-right').textContent = nextLv
    ? fmt(G.totalCoins-prevR) + ' / ' + fmt(nextR-prevR)
    : 'MAX';

  if (G.prestigeCount > 0) {
    document.getElementById('prestige-pill').style.display = 'flex';
    document.getElementById('prestige-count').textContent = G.prestigeMult.toFixed(2);
  }

  const musicBtn = document.getElementById('music-toggle-hud');
  if (musicBtn) musicBtn.textContent = G.musicOn ? '🔊' : '🔇';
}

/** Restores the character/pet emoji from saved state (used after load/prestige) */
function syncCharDisplay() {
  if (isPoseActive()) return; // don't fight an in-progress pose animation
  const ch = CHARACTERS.find(c=>c.id===G.equippedChar);
  if (ch) {
    if (ch.id === 'alex') {
      for (let i=LEVELS.length-1;i>=0;i--) {
        if (G.level >= LEVELS[i].level) {
          document.getElementById('tap-char').textContent = LEVELS[i].char;
          break;
        }
      }
    } else {
      document.getElementById('tap-char').textContent = ch.emoji;
    }
  }
  if (G.equippedPet) {
    const pet = PETS.find(p=>p.id===G.equippedPet);
    if (pet) {
      document.getElementById('tap-pet').textContent = pet.emoji;
      document.getElementById('tap-pet').style.display = 'block';
    }
  }
}

function rotateTicker() {
  tickerIdx = (tickerIdx+1) % TICKERS.length;
  document.getElementById('story-tick').textContent = TICKERS[tickerIdx];
}
let tickerIdx = 0;
