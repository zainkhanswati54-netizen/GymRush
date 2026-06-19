# Sound Effects

Drop `.mp3` files here using these exact filenames and the game will
automatically use them instead of the built-in procedural beep
placeholders. No code changes needed — `js/core/audioManager.js`
already points at these paths.

| Filename               | Used for                                          | Suggested style |
|-------------------------|---------------------------------------------------|------------------|
| `tap.mp3`               | Every tap on the character                         | Short, punchy thud or punch (under 150ms) |
| `upgrade_buy.mp3`       | Buying an upgrade in the TRAIN tab                 | Satisfying coin/cash register chime |
| `level_up.mp3`          | Leveling up                                        | Triumphant ascending fanfare (~1s) |
| `achievement.mp3`       | Unlocking an achievement / daily goal              | Bright "ding" chime |
| `prestige.mp3`          | Confirming a Rebirth                               | Dramatic rumble into a shimmering high chime |
| `buy_confirm.mp3`       | Buying a character or pet                          | Short positive blip |
| `rage_start.mp3`        | Rage Mode activating                               | Aggressive rising snarl/growl |
| `shaker_spawn.mp3`      | Golden Shaker appearing on screen                  | Subtle shimmer/sparkle to draw the eye |
| `shaker_catch.mp3`      | Catching the Golden Shaker                         | Satisfying "powerup grab" sound |
| `gacha_tick.mp3`        | Each tick while the gacha capsule is shaking        | Short mechanical tick/click (loops fast) |
| `gacha_reveal.mp3`      | The gacha result reveal                            | Fanfare that scales with rarity |
| `pose_command.mp3`      | A Coach pose-command firing (Squat! Push-up! etc.) | Short whistle-blow or "go!" cue |
| `idle_snore.mp3`        | Character falls asleep from inactivity             | Gentle, slightly comedic snore |
| `wake_up.mp3`           | Tapping wakes a sleeping/resting character          | Quick alert "huh?!" cue |

## Notes

- Keep files short (most under 1 second) — these play frequently and
  need to feel snappy, not laggy.
- `.mp3` is recommended for broad compatibility; `.ogg`/`.wav` also
  work if you update the paths in `audioManager.js`.
- If a file is missing or fails to load, the game **silently falls
  back** to its procedural beep — you'll never see a crash from a
  missing sound file, so you can add these incrementally.
- After adding files, run `npx cap sync android` to copy them into
  the native Android project.
