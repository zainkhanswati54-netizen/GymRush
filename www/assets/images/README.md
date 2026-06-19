# Images

Currently GymRush uses emoji for all characters, pets, and icons —
this keeps the game lightweight and avoids needing any art pipeline
to test gameplay.

If you want to upgrade to real character art later:

1. Export your character/pet/icon art as PNG (transparent background)
   or SVG.
2. Place files here, e.g. `alex_rookie.png`, `pet_hamster.png`.
3. In the relevant data file (`js/data/characters.js`, `js/data/pets.js`,
   `js/data/levels.js`, `js/data/gacha.js`), swap the `emoji:` field
   for an `img:` field pointing at `assets/images/yourfile.png`.
4. Update the render functions in `js/ui/` (`crewRender.js`,
   `hudRender.js`) and the character display in `index.html` /
   `tapSystem.js` to render `<img>` tags instead of emoji text when an
   `img` field is present.

This is intentionally NOT pre-wired in this version, since asset
pipelines vary a lot by team — but the data-driven structure (every
character/pet/pose is a plain JS object) makes the swap straightforward
whenever you're ready.

## App icon & splash screen

These are NOT placed here — Android app icons and splash screens are
generated directly into the native `android/` project. See
`BUILD_INSTRUCTIONS.md` step 6 for details.
