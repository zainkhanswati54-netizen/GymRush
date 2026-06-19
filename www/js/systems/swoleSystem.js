/* ═══════════════════════════════════════════════
   swoleSystem.js — Character Scale & Level-Up Blast
═══════════════════════════════════════════════ */

/** Scales the character container based on progress toward next level */
function updateSwoleMeter() {
  let curLv = LEVELS[0], nextLv = LEVELS[1];
  for (let i=LEVELS.length-1;i>=0;i--) {
    if (G.totalCoins >= LEVELS[i].req) { curLv = LEVELS[i]; nextLv = LEVELS[i+1]||null; break; }
  }
  const prevR = curLv.req, nextR = nextLv ? nextLv.req : curLv.req;
  const pct = nextLv ? Math.min(1, (G.totalCoins-prevR)/(nextR-prevR)) : 1;
  const scale = 1 + (pct * 0.22); // 1.0 → 1.22 across the level
  const wrap = document.getElementById('tap-char-wrap');
  if (wrap && !isPoseActive()) {
    wrap.style.transform = 'translateX(-50%) scale(' + scale.toFixed(3) + ')';
  }
}

/** Radial flash + particle burst played on every level-up */
function playLevelBlast() {
  const flash = document.getElementById('lvl-flash');
  flash.style.display = 'block';
  flash.style.animation = 'none';
  void flash.offsetWidth;
  flash.style.animation = 'flashFade .6s ease-out forwards';
  setTimeout(()=>{ flash.style.display='none'; }, 650);

  const wrap = document.getElementById('tap-char-wrap');
  const burst = document.createElement('div');
  burst.className = 'blast-burst';
  wrap.appendChild(burst);
  setTimeout(()=>burst.remove(), 700);

  const colors = ['var(--gold)','var(--volt)','var(--fire2)'];
  for (let i=0;i<16;i++) {
    const p = document.createElement('div');
    p.className = 'blast-particle';
    const angle = (Math.PI * 2 * i) / 16;
    const dist = 70 + Math.random()*40;
    p.style.setProperty('--px', (Math.cos(angle)*dist)+'px');
    p.style.setProperty('--py', (Math.sin(angle)*dist)+'px');
    p.style.background = colors[i % colors.length];
    wrap.appendChild(p);
    setTimeout(()=>p.remove(), 800);
  }

  setTimeout(updateSwoleMeter, 300);
}
