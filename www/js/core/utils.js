/* ═══════════════════════════════════════════════
   utils.js — Shared Helpers
═══════════════════════════════════════════════ */

/** Number formatter — short form (1.2K, 3.4M, etc.) */
function fmt(n) {
  n = Math.floor(n);
  if (n >= 1e15) return (n/1e15).toFixed(2)+'Qa';
  if (n >= 1e12) return (n/1e12).toFixed(2)+'T';
  if (n >= 1e9)  return (n/1e9).toFixed(2)+'B';
  if (n >= 1e6)  return (n/1e6).toFixed(2)+'M';
  if (n >= 1e3)  return (n/1e3).toFixed(1)+'K';
  return n.toString();
}

/** Tab switching for the bottom nav bar */
function switchTab(name) {
  document.querySelectorAll('.tb-btn').forEach(b => b.classList.toggle('active', b.dataset.tab===name));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id==='panel-'+name));
}

/** Toast notification queue */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove('show'), 2800);
}

/** Random integer between min (inclusive) and max (inclusive) */
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

/** Random float between min and max */
function randFloat(min, max) { return Math.random() * (max - min) + min; }
