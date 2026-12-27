# MILEY — Scroll in

An experiential website about Miley Cyrus's life — the albums are what was born from it.
Student project, Digital Products course, 2026. Non-commercial. Photos belong to their owners.

**Ten albums. One life.** You know the songs; this is what happened in between.

## The journey

1. **Opening** — tap to enter (sound on). Paparazzi: flashes and camera shutters; the ten covers flash like cuts in a music video, then MILEY builds itself letter by letter, each letter in another album's typeface. The edge of the album arc peeks in from below.
2. **The arc** — scroll down and the arc rises; it turns as you scroll. Pick a cover to start. Scroll up to go back to the top.
3. **The journey** — inside an album you keep scrolling, and at its end the next cover rises and pulls you deeper. Every transition is different. You travel through all ten without coming back out.
4. **Recap** — after the tenth album you fly through every photo and quote from her life.
5. **What's next?** — a wall where fans write what they want from her and heart each other's wishes. Always one click away, top right.

## Two languages

- **Language A — the frame.** The opening and *What's next?* talk to each other: black ground, MILEY / WHAT'S NEXT? in letters that keep switching between the ten album typefaces.
- **Language B — ten languages.** Every album is its own world, taken from its cover: Meet Miley Cyrus is her 2007 website, Younger Now is a white album you page through, Flowers turns on a reel, and so on.

Fixed anchors everywhere: logo top-left, *What's next?* top-right, date bottom-left, album dots bottom-centre (inside albums only).

## Files

```
index.html            markup only
system.html           the design system: tokens, atoms, molecules, states, era kits

css/
  base.css            tokens (colour, type, motion) and page base
  hud.css             fixed anchors: logo, dates, hint, play sticker
  opening.css         opening layer
  opening-strobe.css  cover strobe, MILEY letters, What's next button, transition door
  wheel.css           the album arc
  hud-states.css      which anchors show in which part of the site
  dive.css            shared rules for inside an album
  site-meet-miley.css / site-dead-petz.css / site-plastic-hearts.css   albums built as websites
  book.css / book-clean.css   Younger Now — the album you page through
  eras.css            per-album looks for the depth albums
  nav.css             album dots
  recap.css           recap flight
  forum.css           What's next? wall
  backdrop.css        the arc's background in the colours of the album you're on
  sound.css           entry gate (tap to enter, sound on) and the sound switch
  lite.css            phones: heavy effects off

js/
  eras.js             data: the ten eras — dates, moments, photos, quotes, cover palettes
  core.js             shared helpers and state
  wheel.js            builds the arc
  opening.js          strobe, letters, scroll from opening into the arc
  hud.js              updates the anchors
  wheel-render.js     draws the arc as it turns
  albums.js           builds and draws each album
  sound.js            all sound and music, made in the browser (Web Audio): camera shutters, page turns, and a small sequencer with one original loop per album
  era-sound.js        decides which album's sound plays (soft on hover in the arc, full inside the album)
  backdrop.js         cross-fades the arc's background to the current album
  store.js            browser-only storage for the wall when it runs outside Claude
  forum.js            What's next? wall
  journey.js          recap, album-to-album transitions, input, navigation
  loop.js             animation loop

audio/announce.mp3    optional: a recorded announcement played as the name builds (not in the repo yet)
img/                  covers (01–10) and photos per era (e1–e10)
```

No build step, no framework: open `index.html` or deploy the folder as a static site (e.g. Vercel).

## Truth

Every moment has a date and a source. Rumours are labelled as rumours.
