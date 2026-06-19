/* ═══════════════════════════════════════════════
   dailyGoalSystem.js — Daily Goal Rotation & Tracking
═══════════════════════════════════════════════ */

function initDailyGoals() {
  const today = new Date().toDateString();
  if (G.dailyDate !== today) {
    G.dailyDate = today;
    G.dailyTaps = 0;
    G.dailyEarn = 0;
    G.dailyBuys = 0;
    const pool = [...DAILY_GOAL_POOL].sort(()=>Math.random()-.5).slice(0,3);
    G.dailyGoals = pool.map(g=>({ ...g, progress:0, completed:false }));
  }
}

function checkDailyGoals() {
  let changed = false;
  G.dailyGoals.forEach(dg => {
    if (dg.completed) return;
    let prog = 0;
    if (dg.type==='taps') prog = G.dailyTaps;
    if (dg.type==='earn') prog = G.dailyEarn;
    if (dg.type==='buys') prog = G.dailyBuys;
    const old = dg.progress;
    dg.progress = Math.min(dg.target, prog);
    if (dg.progress >= dg.target && !dg.completed) {
      dg.completed = true;
      G.coins += dg.reward;
      G.totalCoins += dg.reward;
      changed = true;
      SfxAudio.goal();
      showToast('🎯 Daily Goal done! +' + fmt(dg.reward) + ' strength!');
    }
    if (dg.progress !== old) changed = true;
  });
  if (changed) renderPrestige(); // daily goals live in the REBIRTH tab panel
}
