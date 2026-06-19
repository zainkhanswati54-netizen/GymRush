# Background Music

Drop `.mp3` loop files here using these exact filenames.
`js/core/musicManager.js` already points at these paths — no code
changes needed.

| Filename              | Used for                                                  |
|------------------------|-------------------------------------------------------------|
| `menu_loop.mp3`        | Plays on the splash/start screen, before tapping START      |
| `main_loop.mp3`        | The main in-game background loop (plays continuously)       |
| `intense_layer.mp3`    | An extra layer that fades IN on top of `main_loop.mp3` during Rage Mode / Frenzy, and fades back OUT when they end |

## Important: `main_loop.mp3` and `intense_layer.mp3` should be the same length and tempo

The intensity layer is designed to play **simultaneously** with the
main loop and just fade its volume up/down — like a music production
"stem". For this to sound good (not just like two unrelated songs
overlapping), both files should:

- Be the same length (so they loop in sync)
- Share the same tempo/BPM and key
- `intense_layer.mp3` should add extra energy (more drums, a lead
  synth line, etc.) over the same chord progression as `main_loop.mp3`

If you only have one music track and don't want to produce a second
intensity layer, that's fine — just leave `intense_layer.mp3` out.
The game will simply play `main_loop.mp3` at a constant volume with no
crash or error.

## Style suggestion

Upbeat, energetic, motivational gym/workout music — think modern
electronic/EDM gym-playlist energy. The goal is music that makes
tapping feel exciting and rewarding, not music that's emotionally
suggestive or slow — fast tempo (120-140 BPM) with a steady beat works
best for a tap-heavy clicker game.

## Notes

- Keep files reasonably compressed (128-192kbps mp3) to keep APK size
  down — this matters a lot for Play Store install conversion.
- After adding files, run `npx cap sync android` to copy them into
  the native Android project.
