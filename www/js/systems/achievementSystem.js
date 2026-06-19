/* ═══════════════════════════════════════════════
   achievementSystem.js — Achievements, Story Unlocks,
   and Level-Up detection
═══════════════════════════════════════════════ */

function checkAchievements() {
  let newUnlock = false;
  ACHIEVEMENTS.forEach(a => {
    if (!G.achievements[a.id] && a.req(G)) {
      G.achievements[a.id] = true;
      newUnlock = true;
      SfxAudio.goal();
      showToast('🏆 Goal unlocked: ' + a.name + '!');
    }
  });
  if (newUnlock) renderGoals();
}

function checkStoryUnlocks() {
  STORY_CHAPTERS.forEach((ch, i) => {
    if (!G.storyUnlocked.includes(i) && G.totalCoins >= ch.req) {
      G.storyUnlocked.push(i);
      showToast('📖 New story chapter unlocked!');
      renderStory();
    }
  });
}

function checkLevelUp() {
  for (let i = LEVELS.length-1; i >= 0; i--) {
    const lv = LEVELS[i];
    if (G.totalCoins >= lv.req && G.level < lv.level) {
      G.level = lv.level;
      SfxAudio.levelUp();
      playLevelBlast();
      document.getElementById('lu-emoji').textContent = lv.char;
      document.getElementById('lu-sub').textContent = 'You reached Level ' + lv.level + ' — ' + lv.name + '!';
      document.getElementById('lu-overlay').classList.add('show');
      if (G.equippedChar === 'alex' && !isPoseActive()) {
        document.getElementById('tap-char').textContent = lv.char;
      }
      checkStoryUnlocks();
      break;
    }
  }
}

function closeLevelUp() {
  document.getElementById('lu-overlay').classList.remove('show');
}
