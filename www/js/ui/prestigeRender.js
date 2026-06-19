/* ═══════════════════════════════════════════════
   prestigeRender.js — REBIRTH tab (daily goals +
   prestige panel)
═══════════════════════════════════════════════ */

function renderPrestige() {
  const container = document.getElementById('panel-prestige');
  container.innerHTML = '';

  // Daily Goals
  const dLabel = document.createElement('div'); dLabel.className='section-label'; dLabel.textContent='🎯 DAILY GOALS'; container.appendChild(dLabel);
  G.dailyGoals.forEach(dg => {
    const pct = Math.min(100, (dg.progress/dg.target)*100);
    const card = document.createElement('div');
    card.className = 'daily-card';
    card.innerHTML = `
      <div class="daily-header">
        <div class="daily-title">${dg.title}</div>
        <div class="daily-badge ${dg.completed?'done':''}">${dg.completed?'✅ DONE':'🎯 ACTIVE'}</div>
      </div>
      <div class="daily-progress-bg"><div class="daily-progress-fill" style="width:${pct}%"></div></div>
      <div class="daily-meta">
        <span>${fmt(dg.progress)} / ${fmt(dg.target)}</span>
        <span>Reward: 🪙 ${fmt(dg.reward)}</span>
      </div>`;
    container.appendChild(card);
  });

  // Prestige panel
  const rLabel = document.createElement('div'); rLabel.className='section-label'; rLabel.textContent='🔥 REBIRTH'; container.appendChild(rLabel);
  const panel = document.createElement('div');
  panel.className = 'prestige-panel';
  const canPrestige = G.level >= 10;
  const nextMult = (G.prestigeMult * 1.5).toFixed(2);
  panel.innerHTML = `
    <div class="prestige-title">🔥 REBIRTH SYSTEM</div>
    <div class="prestige-desc">
      Reset your current coins and upgrades in exchange for a permanent <strong>Golden Protein</strong> multiplier that stacks on every rebirth.
      Your characters, pets, boosters, and story progress are kept forever.
    </div>
    <div class="prestige-reward">
      🏅 Rebirths completed: <strong>${G.prestigeCount}</strong><br>
      ⚡ Current multiplier: <strong>×${G.prestigeMult.toFixed(2)}</strong><br>
      🔮 Next rebirth reward: <strong>×${nextMult}</strong>
    </div>
    <button class="btn-prestige" onclick="tryPrestige()" ${canPrestige?'':'disabled'}>
      ${canPrestige ? '🔥 REBIRTH NOW' : '🔒 REACH LEVEL 10 TO REBIRTH'}
    </button>`;
  container.appendChild(panel);
}
