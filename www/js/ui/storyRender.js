/* ═══════════════════════════════════════════════
   storyRender.js — STORY tab (Alex's journey chapters)
═══════════════════════════════════════════════ */

function renderStory() {
  const container = document.getElementById('panel-story');
  container.innerHTML = '';
  const label = document.createElement('div'); label.className='section-label'; label.textContent="📖 ALEX'S JOURNEY"; container.appendChild(label);

  STORY_CHAPTERS.forEach((ch, i) => {
    const unlocked = G.storyUnlocked.includes(i);
    const entry = document.createElement('div');
    entry.className = 'story-entry' + (unlocked ? '' : ' locked-st');
    entry.innerHTML = unlocked
      ? `<div class="se-ch">${ch.title}</div><div class="se-txt">${ch.text}</div>`
      : `<div class="se-ch">🔒 Locked — Earn ${fmt(ch.req)} total strength</div>`;
    container.appendChild(entry);
  });
}
