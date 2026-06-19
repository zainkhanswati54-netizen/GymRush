/* ═══════════════════════════════════════════════
   crewRender.js — CREW tab (gacha, boosters,
   characters, pets)
═══════════════════════════════════════════════ */

function renderChars() {
  const container = document.getElementById('panel-chars');
  container.innerHTML = '';

  // ── GACHA BANNER ──
  const gLabel = document.createElement('div'); gLabel.className='section-label'; gLabel.textContent='🎁 RECRUIT A BOOSTER'; container.appendChild(gLabel);
  const gPanel = document.createElement('div');
  gPanel.className = 'gacha-banner';
  const cost = gachaCost();
  const canPull = G.coins >= cost;
  gPanel.innerHTML = `
    <div class="gacha-title">🎰 MYSTERY RECRUIT</div>
    <div class="gacha-desc">Spend Strength to recruit a random Booster companion. Every booster grants a permanent stacking multiplier to ALL your gains!</div>
    <div class="gacha-odds">
      <span class="odds-common">COMMON 60%</span> &nbsp;·&nbsp;
      <span class="odds-rare">RARE 30%</span> &nbsp;·&nbsp;
      <span class="odds-legendary">LEGENDARY 10%</span>
    </div>
    <button class="btn-gacha" onclick="startGachaPull()" ${canPull?'':'disabled'}>
      🎁 RECRUIT — 🪙 ${fmt(cost)}
    </button>`;
  container.appendChild(gPanel);

  // ── OWNED BOOSTERS ──
  if (G.ownedBoosters.length > 0) {
    const bLabel = document.createElement('div'); bLabel.className='section-label'; bLabel.textContent=`📦 YOUR BOOSTERS (${G.ownedBoosters.length})`; container.appendChild(bLabel);
    const counts = {};
    G.ownedBoosters.forEach(id => counts[id] = (counts[id]||0)+1);
    Object.keys(counts).forEach(id => {
      const b = GACHA_POOL.find(g=>g.id===id);
      if (!b) return;
      const card = document.createElement('div');
      card.className = 'booster-card equipped';
      card.innerHTML = `
        <div class="booster-emoji">${b.emoji}</div>
        <div class="booster-info">
          <div class="booster-name">${b.name} ${counts[id]>1 ? '×'+counts[id] : ''}</div>
          <div class="booster-rarity" style="color:${RARITY_COLOR[b.rarity]}">${b.rarity.toUpperCase()}</div>
        </div>
        <div class="booster-bonus-txt">×${Math.pow(b.mult,counts[id]).toFixed(2)}</div>`;
      container.appendChild(card);
    });
  }

  // ── CHARACTERS ──
  const cLabel = document.createElement('div'); cLabel.className='section-label'; cLabel.textContent='🦸 CHARACTERS'; container.appendChild(cLabel);
  const cGrid  = document.createElement('div'); cGrid.className='char-grid'; container.appendChild(cGrid);

  CHARACTERS.forEach(ch => {
    const owned    = G.ownedChars.includes(ch.id);
    const equipped = G.equippedChar === ch.id;
    const canBuy   = G.coins >= ch.cost;

    const card = document.createElement('div');
    card.className = 'char-card' + (equipped?' equipped': owned?' owned':' locked');
    card.innerHTML = `
      <div class="char-emoji">${ch.emoji}</div>
      <div class="char-name">${ch.name}</div>
      <div class="char-bonus">${ch.bonus}</div>
      ${ch.cost > 0 && !owned ? `<div style="font-size:10px;color:var(--gray);margin-bottom:4px">🪙 ${fmt(ch.cost)}</div>` : ''}
      ${equipped
        ? `<button class="char-btn equipped-lbl">✅ ACTIVE</button>`
        : owned
          ? `<button class="char-btn equip" onclick="equipChar('${ch.id}')">EQUIP</button>`
          : `<button class="char-btn buy" onclick="buyChar('${ch.id}')" ${canBuy?'':'disabled'}>${ch.cost===0?'DEFAULT':'🪙 '+fmt(ch.cost)}</button>`}
    `;
    cGrid.appendChild(card);
  });

  // ── GYM PETS ──
  const pLabel = document.createElement('div'); pLabel.className='section-label'; pLabel.textContent='🐾 GYM PETS'; container.appendChild(pLabel);
  const pGrid  = document.createElement('div'); pGrid.className='char-grid'; container.appendChild(pGrid);

  PETS.forEach(pet => {
    const owned    = G.ownedPets.includes(pet.id);
    const equipped = G.equippedPet === pet.id;
    const canBuy   = G.coins >= pet.cost;

    const card = document.createElement('div');
    card.className = 'char-card' + (equipped?' equipped': owned?' owned':' locked');
    card.innerHTML = `
      <div class="char-emoji">${pet.emoji}</div>
      <div class="char-name">${pet.name}</div>
      <div class="char-bonus">${pet.bonus}</div>
      <div style="font-size:10px;color:var(--gray);margin-bottom:4px">${owned?'Owned':'🪙 '+fmt(pet.cost)}</div>
      ${equipped
        ? `<button class="char-btn equipped-lbl">✅ ACTIVE</button>`
        : owned
          ? `<button class="char-btn equip" onclick="equipPet('${pet.id}')">EQUIP</button>`
          : `<button class="char-btn buy" onclick="buyPet('${pet.id}')" ${canBuy?'':'disabled'}>🪙 ${fmt(pet.cost)}</button>`}
    `;
    pGrid.appendChild(card);
  });
}
