# GymRush — Idle Fitness Empire

A mobile-first idle/incremental clicker game built as a Capacitor app,
ready to package into an Android APK.

## What's in this version

**Core loop**: tap to earn Strength, buy upgrades, level up, unlock
characters & pets, prestige for permanent multipliers.

**Retention mechanics**:
- 🔥 **Rage Mode** — rapid tapping (5+ taps in 1.5s) triples your tap
  power and lights up the screen with a fire glow until you slow down.
- 💪 **Swole Meter** — your character visibly grows larger as you
  approach the next level, then a particle-burst "blast" plays on
  level-up.
- 🥤 **Golden Shaker** — a glowing collectible randomly floats across
  the screen every 1-2 minutes; catching it grants 30 seconds of
  +500% income (Frenzy Mode).
- 🎁 **Gacha Recruiting** — spend Strength in the CREW tab to recruit
  random Booster companions (Common/Rare/Legendary) that stack
  permanent multipliers.
- 🧘 **Idle Rest Poses** — if you stop tapping, your character sits
  down, stretches, drinks water, and eventually dozes off. Tapping
  again wakes them up instantly.
- 🏋️ **Workout Pose Commands** — during active play, a "Coach" randomly
  calls out a move (Squat! Push-up! Jump! Flex!) and your character
  strikes the pose with a sparkle burst and a small bonus reward.
- 🎵 **Dynamic music** — a calm background loop that layers in a more
  intense second track during Rage Mode / Frenzy, then fades back out.
- 🏆 Achievements, 📖 an 8-chapter story, and 🎯 rotating daily goals.

## Quick start

**No installs needed (recommended):** push this folder to a GitHub
repo and let GitHub Actions build the APK for you in the cloud — see
**GITHUB_SETUP.md** for a click-by-click guide with zero local setup.

**Local development (optional):**
```bash
npm install
npm start
```

Then open `http://localhost:8080` in a browser (use mobile device
emulation in DevTools for an accurate preview).

To build the actual Android APK, see **BUILD_INSTRUCTIONS.md**.

## Adding your own audio

The game runs out of the box using procedurally generated placeholder
sounds (Web Audio API beeps) — nothing is missing or broken without
real audio files. When you're ready to add real sound:

- `www/assets/sfx/README.md` — exact filenames + what each sound is for
- `www/assets/music/README.md` — same, for background music loops

Drop matching files in and the game automatically prefers them over
the placeholder beeps.

## Tuning game balance

All numeric balance lives in `www/js/data/*.js` — upgrade costs,
character bonuses, gacha odds, level thresholds, rage/frenzy
multipliers, etc. Nothing needs to be touched in `systems/` or `ui/`
to retune the game's economy.
