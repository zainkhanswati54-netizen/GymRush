/* ═══════════════════════════════════════════════
   poseSystem.js — Character Pose Director
   Two independent behaviors:

   A) IDLE POSES — if the player hasn't tapped in a
      while, the character sits down, stretches,
      drinks water, then gets sleepy. Tapping at any
      point cancels the idle pose and snaps back to
      the normal active state ("wake up!").

   B) POSE COMMANDS — while actively playing, a
      "Coach" callout randomly fires every 15-30s
      (only during active tapping windows), the
      character strikes a workout pose (squat,
      push-up, jump, flex) with a caption + sparkle
      burst, and grants a small bonus reward.
═══════════════════════════════════════════════ */

/* ── STATE ── */
let lastActivityAt = Date.now();
let idleCheckInterval = null;
let currentIdlePose = null;     // id of IDLE_POSES entry currently shown, or null
let poseCommandTimer = null;
let poseCommandActive = false;  // true while a pose-command animation is playing

/** True whenever a pose (idle or command) currently owns the character's
    appearance — tapSystem uses this to avoid fighting over animations. */
function isPoseActive() {
  return !!currentIdlePose || poseCommandActive;
}

/* ─────────────────────────────────────────────
   A) IDLE POSE DIRECTOR
───────────────────────────────────────────── */

/** Call this from anywhere the player interacts (tap, buy, switch tab) */
function registerActivity() {
  const wasIdle = !!currentIdlePose;
  lastActivityAt = Date.now();
  if (wasIdle) wakeUpFromIdle();
}

function startIdleDirector() {
  if (idleCheckInterval) clearInterval(idleCheckInterval);
  idleCheckInterval = setInterval(evaluateIdleState, 1000);
}

function evaluateIdleState() {
  // Don't show idle poses while a pose-command or rage/frenzy moment is happening
  if (poseCommandActive) return;
  const idleSec = (Date.now() - lastActivityAt) / 1000;

  // Find the most advanced idle pose whose threshold has been passed
  let target = null;
  for (let i = IDLE_POSES.length - 1; i >= 0; i--) {
    if (idleSec >= IDLE_POSES[i].afterSec) { target = IDLE_POSES[i]; break; }
  }

  if (target && currentIdlePose !== target.id) {
    enterIdlePose(target);
  } else if (!target && currentIdlePose) {
    wakeUpFromIdle();
  }
}

function enterIdlePose(pose) {
  currentIdlePose = pose.id;
  const charEl = document.getElementById('tap-char');
  const wrap = document.getElementById('tap-char-wrap');

  // Clear any other pose classes first
  clearPoseClasses(charEl);

  charEl.textContent = pose.emoji;
  charEl.classList.add(pose.cssClass);
  // After the "transition" animation plays once, switch to its looping idle variant
  setTimeout(() => {
    if (currentIdlePose === pose.id) {
      charEl.classList.remove(pose.cssClass);
      charEl.classList.add(pose.idleCssClass);
    }
  }, 550);

  showPoseCaption(pose.caption);

  if (pose.id === 'sleepy') SfxAudio.idleSnore();
}

function wakeUpFromIdle() {
  if (!currentIdlePose) return;
  const wasSleepy = currentIdlePose === 'sleepy';
  currentIdlePose = null;
  const charEl = document.getElementById('tap-char');
  clearPoseClasses(charEl);
  syncCharDisplay(); // restore the normal equipped character / level emoji
  charEl.classList.add('pose-active');
  hidePoseCaption();
  if (wasSleepy) SfxAudio.wakeUp();
}

function clearPoseClasses(el) {
  IDLE_POSES.forEach(p => { el.classList.remove(p.cssClass); el.classList.remove(p.idleCssClass); });
  POSE_COMMANDS.forEach(p => el.classList.remove(p.cssClass));
  el.classList.remove('pose-active');
}

/* ─────────────────────────────────────────────
   B) WORKOUT POSE COMMANDS
───────────────────────────────────────────── */

function schedulePoseCommand() {
  const delay = randInt(15000, 30000);
  if (poseCommandTimer) clearTimeout(poseCommandTimer);
  poseCommandTimer = setTimeout(maybeFirePoseCommand, delay);
}

/** Only fires if the player has been recently active (don't shout commands
    at someone who's idle/away — that's what the idle poses are for) */
function maybeFirePoseCommand() {
  const idleSec = (Date.now() - lastActivityAt) / 1000;
  if (idleSec > 6 || poseCommandActive || currentIdlePose) {
    schedulePoseCommand(); // try again later
    return;
  }
  firePoseCommand();
}

/** Public hook: tapSystem calls this on every tap; gives a small chance
    per-tap to also trigger a command during sustained tapping streaks,
    on top of the regular timer-based schedule. */
function maybeTriggerPoseCommand() {
  if (poseCommandActive || currentIdlePose) return;
  if (G.totalTaps > 0 && G.totalTaps % 40 === 0) {
    firePoseCommand();
  }
}

function firePoseCommand() {
  const cmd = POSE_COMMANDS[randInt(0, POSE_COMMANDS.length - 1)];
  poseCommandActive = true;
  G.poseCommandCount = (G.poseCommandCount||0) + 1;

  const charEl = document.getElementById('tap-char');
  const wrap = document.getElementById('tap-char-wrap');
  clearPoseClasses(charEl);
  charEl.classList.add(cmd.cssClass);

  showPoseCaption('COACH: ' + cmd.shout);
  SfxAudio.poseCommand();

  // Sparkle burst around the character
  for (let i=0;i<6;i++) {
    const s = document.createElement('div');
    s.className = 'pose-sparkle';
    s.textContent = ['✨','⭐','💥'][randInt(0,2)];
    s.style.left = (45 + randInt(-20,20)) + '%';
    s.style.top  = (40 + randInt(-10,10)) + '%';
    s.style.setProperty('--sx', randInt(-40,40)+'px');
    s.style.setProperty('--sy', randInt(-60,-20)+'px');
    wrap.appendChild(s);
    setTimeout(()=>s.remove(), 750);
  }

  // Grant a small instant bonus for the "follow along" moment
  const bonus = Math.max(5, Math.floor(effectivePerClick() * cmd.rewardMult));
  G.coins += bonus;
  G.totalCoins += bonus;
  const rect = wrap.getBoundingClientRect();
  const zoneRect = document.getElementById('tap-zone').getBoundingClientRect();
  spawnFloat(document.getElementById('tap-zone'), rect.left - zoneRect.left + 30, rect.top - zoneRect.top, '🎯 +' + fmt(bonus), true);
  updateHUD();
  checkLevelUp();
  checkAchievements();

  setTimeout(() => {
    poseCommandActive = false;
    clearPoseClasses(charEl);
    syncCharDisplay();
    charEl.classList.add('pose-active');
    hidePoseCaption();
    schedulePoseCommand();
  }, 850);
}

/* ─────────────────────────────────────────────
   CAPTION HELPER
───────────────────────────────────────────── */
function showPoseCaption(text) {
  const cap = document.getElementById('pose-caption');
  if (!cap) return;
  cap.textContent = text;
  cap.classList.add('show');
}
function hidePoseCaption() {
  const cap = document.getElementById('pose-caption');
  if (cap) cap.classList.remove('show');
}
