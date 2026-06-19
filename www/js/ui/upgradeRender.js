/* ═══════════════════════════════════════════════
   upgradeRender.js — TRAIN tab (upgrade cards)
═══════════════════════════════════════════════ */

function renderUpgrades() {
  const container = document.getElementById('panel-upgrades');
  container.innerHTML = '';

  const tapLabel = document.createElement('div'); tapLabel.className='section-label'; tapLabel.textContent='⚡ TAP UPGRADES'; container.appendChild(tapLabel);
  const autoLabel = document.createElement('div'); autoLabel.className='section-label'; autoLabel.style.display='none'; autoLabel.textContent='🔄 AUTO GENERATORS'; container.appendChild(autoLabel);

  let firstAuto = true;
  UPGRADES.forEach(u => {
    if (u.timerSec > 0 && firstAuto) {
      firstAuto = false;
      autoLabel.style.display = 'block';
    }

    const lvl  = G.upgradeLevels[u.id] || 0;
    const cost = upgradeCost(u);
    const can  = G.coins >= cost;

    const card = document.createElement('div');
    card.className = 'upg-card' + (can?' affordable':'');

    const timerBarHtml = u.timerSec > 0 && lvl > 0
      ? `<div class="upg-timer-bar visible"><div class="upg-timer-fill" id="upg-tbar-${u.id}" style="width:0%"></div></div>`
      : `<div class="upg-timer-bar" id="upg-tbar-${u.id}"><div class="upg-timer-fill"></div></div>`;

    card.innerHTML = `
      <div class="upg-icon">
        ${u.icon}
        ${lvl>0 ? `<span class="upg-lvl-badge">L${lvl}</span>` : ''}
      </div>
      <div class="upg-info">
        <div class="upg-name">${u.name}</div>
        <div class="upg-desc">${u.desc}</div>
        ${timerBarHtml}
      </div>
      <button class="upg-btn buy-btn" id="upg-btn-${u.id}"
        ${can?'':'disabled'}
        onclick="buyUpgrade('${u.id}')">
        🪙 ${fmt(cost)}
      </button>`;
    container.appendChild(card);
  });
}

function refreshUpgradeButtons() {
  UPGRADES.forEach(u => {
    const btn = document.getElementById('upg-btn-'+u.id);
    if (!btn) return;
    const cost = upgradeCost(u);
    const can = G.coins >= cost;
    btn.disabled = !can;
    btn.textContent = '🪙 ' + fmt(cost);
    const card = btn.closest('.upg-card');
    if (card) card.classList.toggle('affordable', can);
  });
}
