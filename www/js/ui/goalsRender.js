/* ═══════════════════════════════════════════════
   goalsRender.js — GOALS tab (achievements list)
═══════════════════════════════════════════════ */

function renderGoals() {
  const container = document.getElementById('panel-goals');
  container.innerHTML = '';
  const label = document.createElement('div'); label.className='section-label'; label.textContent='🏆 ACHIEVEMENTS'; container.appendChild(label);

  ACHIEVEMENTS.forEach(a => {
    const done = !!G.achievements[a.id];
    const card = document.createElement('div');
    card.className = 'ach-card' + (done?' unlocked':' locked-ach');
    card.innerHTML = `
      <div class="ach-icon-wrap">${a.icon}</div>
      <div>
        <div class="ach-name">${a.name}</div>
        <div class="ach-desc">${a.desc}</div>
      </div>
      ${done ? '<div class="ach-check">✅</div>' : ''}
    `;
    container.appendChild(card);
  });
}
