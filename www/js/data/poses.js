/* ═══════════════════════════════════════════════
   poses.js — Character Animation Pose Library
   Two systems use this data:
   1. IDLE_POSES   — triggered by inactivity (no taps for N seconds)
   2. POSE_COMMANDS — "Coach" callouts triggered randomly during
      active play, the character strikes the pose for a moment
      and the player gets a small bonus reward for it
═══════════════════════════════════════════════ */

/* IDLE POSES — ordered by how long the player has been inactive.
   afterSec: seconds of inactivity before this pose kicks in
   emoji: swapped onto the character while posing
   cssClass: applied to #tap-char to run the pose animation
   caption: small text shown above the character */
const IDLE_POSES = [
  { id:'sit',     afterSec:8,  emoji:'🧘', cssClass:'pose-sit',     idleCssClass:'pose-sit-idle', caption:'Taking a breather...' },
  { id:'stretch', afterSec:20, emoji:'🙆', cssClass:'pose-stretch', idleCssClass:'pose-stretch',  caption:'Stretching it out...' },
  { id:'drink',   afterSec:35, emoji:'🥤', cssClass:'pose-drink',   idleCssClass:'pose-drink',    caption:'Hydration break!' },
  { id:'sleepy',  afterSec:60, emoji:'😴', cssClass:'pose-sleepy',  idleCssClass:'pose-sleepy',   caption:'Falling asleep... tap to wake!' },
];

/* WORKOUT POSE COMMANDS — "Coach" shouts a command while you're
   actively tapping. Striking the pose (just by it firing — no
   extra input needed, it's a celebratory burst) grants a small
   bonus and great juice. Triggered randomly every 15-30s of
   active play, OR on big combo milestones (handled by poseSystem). */
const POSE_COMMANDS = [
  { id:'squat',  emoji:'🏋️', cssClass:'pose-squat',  shout:'SQUAT!',    rewardMult:1.5 },
  { id:'pushup', emoji:'💪', cssClass:'pose-pushup', shout:'PUSH-UP!',  rewardMult:1.5 },
  { id:'jump',   emoji:'🤸', cssClass:'pose-jump',   shout:'JUMP!',     rewardMult:1.6 },
  { id:'flex',   emoji:'💪', cssClass:'pose-flex',   shout:'FLEX!',     rewardMult:2.0 },
];
