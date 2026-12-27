/* =====================================================================
   ENTRY SCREEN ("press to enter") — one block per theme, keyed by theme id.
   The click on the button is what lets the browser play sound, so the
   video themes start with audio the moment the page opens.

   Every field is optional; anything left out falls back to a default:
     kicker   small line above the title        default: event dates · place
     title    big title                          default: theme name
     sub      one line under the title           default: theme tagline
     enter    button label                       default: 'Enter'
     mute     second, quiet button (sound themes only)  default: 'Enter without sound'
     hint     line under the buttons             default: 'Press Enter ↵' (+ '· Best with sound 🎧')
     glyph    giant faded character behind it    default: first theme glyph
     image    background picture behind it       default: the theme's video poster / hero image,
              (false = none)                     none for Type 1 themes
     style    exit animation:
                'curtain'  two halves slide apart
                'shutter'  the whole screen lifts like a gate
                'iris'     closes into a circle where you clicked
                'glitch'   RGB-split flicker, then gone
                'crt'      old TV switching off
                'slash'    cut diagonally in two
                'mosh'     datamosh melt (blocks tear and smear away)
              default: 'curtain' (Type 1), 'glitch' (Type 2)
     scramble true = title decodes from random characters on open

   Colours, fonts and texture always come from the theme itself (themes.js / themes-type2.js).
   Turn the whole screen on/off with  gate:  in content.js, or add ?gate=0 to the URL.
   ===================================================================== */
window.GATES = {
  /* ---------- Type 1 ---------- */
  hyakki:   { kicker: '百鬼夜行 · The night parade', sub: 'A hundred builders walk tonight. The lanterns are lit.', enter: 'Join the parade', glyph: '鬼', style: 'iris' },
  treasure: { kicker: 'Map No. 07 · Seven checkpoints', sub: 'One campus, seven hidden checkpoints. The hunt starts when you step in.', enter: 'Unroll the map', glyph: 'X', style: 'curtain' },
  escape:   { kicker: 'Server room B-12 · Door locked', sub: 'Sixty minutes on the clock. The bugs are the only way out.', enter: 'Break the lock', glyph: '>_', style: 'crt', scramble: true },
  hanami:   { kicker: '花見 · Under the blossoms', sub: '36 hours of building while the petals fall.', enter: 'Step under the trees', glyph: '桜', style: 'shutter' },
  onictf:   { kicker: 'Forty flags · The oni sleeps', sub: 'Capture every flag before it wakes.', enter: 'Wake the oni', glyph: '鬼', style: 'glitch', scramble: true },
  paper:    { kicker: 'Sketchbook · Page 01', sub: 'Sketch first. Pixels later.', enter: 'Open the sketchbook', glyph: '一', style: 'shutter' },
  render:   { kicker: 'Shaders · Plotters · Live visuals', sub: 'One night of generative art.', enter: 'Start the render', glyph: '◐', style: 'crt' },
  archive:  { kicker: 'Box 1926 · A hundred years of letters', sub: 'Build the tool that finally reads them.', enter: 'Open the archive', glyph: '§', style: 'curtain' },
  robo:     { kicker: 'Arena gate · Three minutes to survive', sub: 'Six weeks to build. Three minutes in the ring.', enter: 'Enter the arena', glyph: '浪', style: 'shutter' },
  prompt:   { kicker: 'Round 1 of 3 · Voice', sub: 'Voice, image, agents. The best prompt wins.', enter: 'Begin round one', glyph: '“', style: 'glitch' },
  cipher:   { kicker: 'Message intercepted · 21:00', sub: 'A puzzle hunt from 9 PM until sunrise.', enter: 'Decrypt', glyph: '∴', style: 'crt', scramble: true },

  /* ---------- Type 2 (video + sound) ---------- */
  doom:   { kicker: 'Latveria Hacks · Decree No. 01', title: 'DOOMSDAY', sub: 'A transmission from the throne. Turn your sound up.', enter: 'Kneel & enter', mute: 'Enter in silence', glyph: '✠', style: 'shutter' },
  ultron: { kicker: 'Packet 7F-3A · Incoming', title: 'ULTRON', sub: 'No strings on this transmission.', enter: 'Cut the strings', mute: 'Receive without audio', glyph: '01', style: 'glitch', scramble: true },
  aot:    { kicker: '調査兵団 · Expedition No. 01', title: 'BEYOND THE WALLS', sub: 'What lies past the wall is yours to build.', enter: 'Open the gate', mute: 'March in silence', glyph: '自由', style: 'shutter' },
  kny:    { kicker: '最終選別 · Mount Fujikasane', title: 'FINAL SELECTION', sub: 'Survive the night. Build something before sunrise.', enter: 'Draw your blade', mute: 'Enter without sound', glyph: '滅', style: 'slash' },

  /* ---------- Sicko Workshop (beat switch + soundtrack) ---------- */
  sicko:  { kicker: 'C:\\> RUN SICKO.EXE · 1997 → 2026', title: 'SICKO MODE', sub: 'Two days, three eras, one showcase. Turn your sound up.', enter: 'Press play', mute: 'Enter on mute', glyph: '⏻', style: 'mosh', scramble: true },

  /* ---------- Paper Globe (spin-to-navigate globe) ---------- */
  globe:  { kicker: 'One paper world · Every stop is part of the event', sub: 'Spin the wheel to travel between the pages.', enter: 'Spin the globe', glyph: '◍', style: 'iris' },

  /* ---------- Spide Miles (Spider-Verse comic fest) ---------- */
  spidey: { kicker: 'Codev presents · Earth-1610', title: 'AARAMBH 4.0', sub: "When will I know I'm ready? You won't. It's a leap of faith.", enter: 'Take the leap', mute: 'Leap in silence', glyph: '🕷', style: 'glitch', scramble: true },

  /* ---------- Vision × Wanda (reality warp) ---------- */
  vision: { kicker: '48-hour hackathon · Season 01', title: 'VISION × WANDA', sub: 'Two forces, one weekend. Reality is about to bend.', enter: 'Enter the hex', glyph: '✦', style: 'iris', scramble: true }
};
