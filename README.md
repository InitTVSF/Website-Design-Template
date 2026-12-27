# Event site designs

A static site (plain HTML, CSS and JS, with no build step). A floating bar at the bottom centre steps through every design.

**Design types** are page layouts. **Designs** are themes (colours, fonts, name, art) rendered with one of the types.

| Type | Layout | Designs |
|---|---|---|
| Type 1 | Long-scroll fest page | Hyakki Hack, Treasure Tech Hunt, Code Escape, Hanami Hack, Oni CTF, Paper Prototype, Render Night, Hack the Archive, Robo Rōnin, Prompt Wars, Cipher Night |
| Type 2 · poster template | Character-led page: poster hero, command terminal, dossier, schedule as code, side quests | Doomsday, Ultron |
| Type 2 · manga template | Manga-volume page: book spine, panel-grid hero, radar dossier, chapter contents, roster, collage, trading-card pass | Attack on Titan, Demon Slayer |
| Type 2 · Sicko Workshop (`sicko-workshop`) | Workshop showcase in three eras (1997 beige → 2009 thermal → 2026 LED), with scroll-driven beat switches and a soundtrack | Sicko Mode |
| Type 2 · Spide Miles (`spide-miles`) | Spider-Verse comic fest page: streaming-UI hero, Leap of Faith cinema, slanted comic collage, Meet the Spiders stage, poster timeline, Spider-Pass with QR code | Aarambh 4.0 |
| Type 2 · Vision × Wanda (`vision`) | 48-hour hackathon page: images draw in as ink sketches, reveals that play each time you scroll down, and a reality warp that keeps switching the page's fonts | Vision × Wanda Hack |
| Type 3 · Paper Globe (`globe`) | The whole site is a paper dot globe: a curved wheel of pages spins the globe to each page's city, and the leaf on the right shows the page | Paper Globe Hack |

### Spide Miles (`?theme=spidey`)
A port of the Aarambh 4.0 Spider-Verse fest page ([Mk-D-01/Spide-Miles](https://github.com/Mk-D-01/Spide-Miles)). Each section is built to match a reference board in `inspo/Spide-Miles/assets`:
- **Hero:** one screen, two columns: the figure with an outlined wordmark behind it (55%), and the copy, countdown and CTAs on a dark scrim (45%). It uses one crimson accent (`#E11D48`) for CTAs, the active-nav underline and the glow, and cyan only for the live dot.
- **Intro:** the entry screen (*Take the leap*) comes first. Its click is what lets the browser play sound, so the Leap of Faith then plays with audio. If it ever has to start muted (for example with `?gate=0`), a pulsing *Tap for sound* pill appears; tapping it or the video turns sound on.
- **Now playing** (`spiderverse-hero.jpg`): opens the Leap of Faith cinema (HUD, progress bar, THWIIIP flash at the climax). Esc or *Enter festival* closes it.
- **Scroll motion:** as you scroll, images zoom and come back from greyscale, borders draw themselves, headings skew in, and numbers and stickers pop. It all runs in reverse on the way back up. Driven by CSS scroll timelines (`animation-timeline: view()`), with an IntersectionObserver fallback for older browsers; lighter on phones and `lite` mode, and off for reduced motion.
- **The verse** (`collage-fit.jpg`): slanted comic panels on a red sheet. The upside-down skyline is drawn in code.
- **Meet the spiders** (`meet-spiders.jpg`): six personas paired with `SITE.tracks` by position, each with its own palette (Spider-Noir is greyscale). Arrow keys move between tabs. *Join this track* preselects the track in the form.
- **Timeline** (`poster-spiderman.jpg`) and **Bounty** (`poster-arms-crossed.jpg`): editorial poster and giant-word layouts.
- **Spider-Pass:** live preview with a QR code (qrcodejs from cdnjs, with a drawn stand-in offline), PNG download and print (html2canvas, loaded on first use). It posts the same JSON as the other designs, plus `persona`.
- **Media:** `leap-of-faith.mp4` (720p, about 3.7 MB) and `theme.mp3` (96 kbps, about 1.9 MB) are committed in `assets/spidey/`, compressed from 15.6 MB in total (settings in `assets/spidey/README.md`). Without them the cinema shows the leap quote and the theme bar has no sound button.
- **Edit:** personas, copy and image crops live in `themes-spide-miles.js`, markup and behaviour in `layouts/spide-miles.js`, and styles in `styles-spide-miles.css` (all under `.l-spide-miles`). Images in `assets/placeholder/spidey` are third-party art for internal review only. They were upscaled 4× with Real-ESRGAN (`realesrgan-x4plus-anime` for the animated art, `realesrgan-x4plus` for the renders) and capped at 2400 px. `hero-figure.jpg` is `poster-arms-crossed.jpg` with its baked-in dark-red lettering pushed to black.

### Vision × Wanda (`?theme=vision`)
A 48-hour hackathon page built around Vision (logic) and Wanda (chaos magic), ported from the `inspo/vision` prototype (#17). Sections: hero, ticker, About the Hack, The Tracks, How it works.
- **Images draw in:** a glowing scan line reveals each image as a black-and-white ink sketch, which then colours in. Images also breathe, move with parallax, and the hero tilts toward the mouse.
- **Text and borders:** headings rise letter by letter, paragraphs word by word, labels decode from scrambled characters, and stat numbers count up. Outlines draw themselves around facts, cards and images.
- **Reveals on the way down only:** elements animate in as you scroll down. Scrolling back up finds everything above already in place, with nothing replaying; anything you scroll back below the screen resets and plays again next time you come down. The ticker follows your scroll speed and runs backwards when you scroll up.
- **Reality warp:** hovering a heading flickers its letters through other fonts. After every 4–5 movements (a mouse sweep or a touch), or when you click empty space or press R, a rift opening from the pointer switches the page into one of five font realities (Unbounded, Orbitron, Rubik Glitch, Monoton, Bungee …), each paired at random with one of eleven colourways borrowed from the site's other themes, then restores Earth-616. Headline sizes are refitted per font so the layout holds. It waits while you scroll and pauses in background tabs.
- **How it fits:** the page renders inside a shadow root, so its CSS (`styles-vision.css`) and the shared styles never touch. The core's generic scroll reveals leave it alone. The entry screen text is in `gates.js`, and the page's own intro waits until the entry screen lifts. Switching designs tears down every listener, timer and loop it started.
- **Edit:** copy and markup in `layouts/vision.js`, styles in `styles-vision.css`, fonts and chrome colours in `themes-vision.js`. Event details on this page are placeholder copy, not yet read from `content.js`, and it has no registration form.
- **Art:** `assets/placeholder/vision` is third-party Marvel fan art for internal review only. `scarlet-orbit.jpg` was upscaled 2× with Real-ESRGAN (`realesrgan-x4plus-anime`). Replace the art before a public deploy.

### Paper Globe (`?theme=globe`)
The site is one paper dot globe. A curved wheel beside it lists every page: About, Info, each track, Schedule, Prizes, FAQ, Other designs and Register. Turn the wheel (drag, mouse wheel, arrow keys or the top nav), or grab the globe and spin it by hand. The globe flies to the page's city, that country turns red and lifts off like a paper cut-out, a pin drops on the city, and the leaf on the right shows the page.
- **Cities:** each page sits in a city that fits it (Info in Greenwich, AI & ML in Montreal, Schedule in Bern …). Change them, and the home campus city, in `themes-globe.js`. Track entries pair with `SITE.tracks` by position.
- **Content:** everything in the leaf comes from `content.js`. Register posts to `formEndpoint`, or runs in demo mode when it is empty.
- **Links:** each page has its own address, e.g. `?theme=globe#schedule` or `#track-ai-ml`.
- **Map:** `assets/globe/countries-110m.json` (Natural Earth, public domain, via world-atlas). d3-geo and topojson-client load from jsDelivr the first time the design opens. Serve over http (`npx serve .`): the map does not load from `file://`.

### Sicko Workshop (`?theme=sicko`)
A workshop page that moves from old tech to new as you scroll. It has three eras, and every transition is tied to the scroll position:
- **Section wipes:** every section boundary sweeps the new colour in behind a red/blue split line. CSS scroll timelines drive it where supported, with a light JS fallback elsewhere. Section titles datamosh from a pixel font into the display font.
- **Beat switch 01 (datamosh):** the beige CRT melts into its thermal-camera version, block by block, as you scroll.
- **Beat switch 02 (match cut):** the thermal and LED versions of the title share the same framing and one continuous zoom, with a single hard cut in the middle.
- **Monitor (pinned):** an original code-drawn face morphs 1997 pixel → 2009 thermal → 2026 LED as you scroll and lip-syncs to the kick. The signal screen datamoshes on every beat, using your clip if `media.video` is set.
- **Soundtrack:** put a song you have the rights to at `assets/sicko/track.mp3`. It is git-ignored, so never commit or deploy a commercial recording. Each era loops its own segment (`media.cues` in `themes-sicko-workshop.js`), and crossing a beat switch tape-stops into the next one. The track is the only music: without it the page is silent and the visuals pulse on their own clock. The dock at the bottom left shows the playback time, so you can set the cues by ear. Serve over http (`npx serve .`) so the visuals can follow the song's kicks; from `file://` the track still plays, but the browser blocks the audio analyser.
- **Phones:** only transform and opacity animate while you scroll. Touch devices get no backdrop blur, no animated grain, a 30 fps face, an idle visualizer and smaller datamosh buffers. Reduced motion turns every effect into a plain cut.

### Type 2 side quests (7 per character, saved per browser)
Read the dossier · tap the portrait 3 times · type the secret command · reveal a redacted line · solve the cipher · Konami code (↑↑↓↓←→←→BA, or tap the sigil 7 times on a phone) · beat 300 ms in the reflex trial. Completing all seven shows a reward code.

### Type 2 easter eggs (spoilers)
- **Doomsday:** `kneel` (secret), `richards` / `reed` (multiverse scan), `mephisto`, `latveria`, `victor`, `who`, `sorry`, `ultron`. The Konami code annexes the page. Leave the tab and the title changes. There is a message in the browser console.
- **Ultron:** `strings` (secret, cuts the strings), `sokovia` (lifts the hero), `jarvis`, `vision` (eyes change colour), `peace`, `stark`, `pinocchio`, `doom`. The Konami code brings the Legion online.
- **Attack on Titan:** `tatakae` (secret), `sasageyo` (Titan-shift lightning), `rumbling` (screen shake), `freedom` (birds), `potato`, `levi`, `tea`, `maria` / `rose` / `sina`, `ymir`, `erwin`, `armin`. The Konami code starts the Rumbling. Tapping the portrait 3 times triggers a Titan shift.
- **Demon Slayer:** `breathe` (secret, water ripples), `hinokami` (flames), `nezuko` (petals), `zenitsu` (lightning), `inosuke` (headbutt shake), `rengoku`, `giyu`, `muzan` (sunrise), `wisteria` (purple tint), `crow` / `kasugai`. The Konami code triggers Hinokami Kagura. Tapping the portrait 3 times brings petals.
- **All four:** `sudo`, `ls`, `help`. The cipher answers are in `themes-type2.js`.

### Placeholder art (Type 2)
Key art currently comes from the reference folder, copied to `assets/placeholder/doom` and `assets/placeholder/ultron`. When your artist delivers, put the new files anywhere under `assets/` and update the `images` block of each character in `themes-type2.js` (hero, title fill, dossier, protocol, video, gallery). Remove a key to fall back to the code-drawn art or hide that section.

Do not deploy publicly with the placeholder images. They are third-party artwork and film material, used here only for internal design review.

Character data (copy, commands, quests, cipher) lives in `themes-type2.js`, and the behaviour lives in `layouts/type2.js`. The manga markup lives in `layouts/type2-manga.js`, which shares the same quest and easter-egg engine. Pick a template per character with `character.template`. A new character needs only a new block in `themes-type2.js`.

These are fan-made themes with original art and copy. Marvel characters are trademarked, so check your college's rules before using them on a public, sponsored event.

```
event-site/
  index.html          page shell (script slots for new types are marked)
  content.js          event details: dates, tracks, prizes, FAQ, form endpoint
  themes.js           all designs. Add new ones in the marked slot at the bottom
  layouts/type1.js    Design Type 1 layout
  layouts/sicko-workshop.js  Sicko Workshop layout (beat switches, datamosh, face morph, soundtrack)
  themes-sicko-workshop.js   Sicko Workshop theme data, workshop copy and media cues
  layouts/_template.js  starting point for Type 2, 3 … (not loaded)
  styles.css          shared styles + a marked section for type-specific CSS
  app.js              core: applies the theme, renders its type, draws the bar
  vercel.json         caching + security headers
```

## Adding designs

**A new design on an existing type:** copy a theme block in `themes.js`, give it a new `id`, and keep `layout: 'type1'`.

**A new design type:**
1. Copy `layouts/_template.js` to `layouts/type2.js` and set `KEY = 'type2'`.
2. Uncomment the `type2` script tag in `index.html`.
3. Give themes `layout: 'type2'` in `themes.js`.
4. Put its CSS under `.l-type2` in the marked section of `styles.css`.

The bar orders designs by type. Its type chip jumps to the next type once there is more than one. A layout file can join an existing type instead of starting its own: add `type: 'Type 2'` to its `window.LAYOUTS` entry (Sicko Workshop does this; Paper Globe is `Type 3`).

## Deploy on Vercel

**Option A, drag and drop:** go to vercel.com/new, choose to deploy without Git, and drop the `event-site` folder in.

**Option B, CLI:**
```bash
npm i -g vercel
cd event-site
vercel          # preview deployment
vercel --prod   # production
```

**Option C, GitHub:** push `event-site` to a repo, import it at vercel.com/new and set *Framework preset* to **Other**. Leave the build command empty and set the output directory to `.`.

## Switching themes

- Use the bar at the bottom: ‹ › steps through every design. The chip shows its type.
- On a keyboard, `[` and `]` cycle through the themes.
- Link straight to a theme with `?theme=` plus its id, for example `?theme=escape`.
  Ids: `hyakki treasure escape hanami onictf paper render archive robo prompt cipher doom ultron aot kny sicko spidey globe`
- Add `?bar=0` to a link to hide the bar, which is useful when sharing a single design.

## Going live with one theme

In `content.js`:
```js
defaultTheme: 'escape',
showThemeBar: false,
```

**Several events, one repo:** create one Vercel project per event from the same repo and give each its own `defaultTheme` (or link to `?theme=…&bar=0`).

## Collecting registrations

The form runs in **demo mode** until you set `formEndpoint` in `content.js`. It sends a JSON POST with
`passId, name, email, phone, college, track, team, mode, theme, submittedAt`.

- **Formspree** (quickest): create a form and paste its URL, e.g. `https://formspree.io/f/abcdwxyz`.
- **Google Sheets:** deploy a Google Apps Script web app with a `doPost(e)` that appends `JSON.parse(e.postData.contents)` to a sheet, then paste the `/exec` URL. You may need to send the request as `text/plain` to avoid CORS preflight. If so, change the `Content-Type` in `app.js`.

Do not put API keys or secrets in these files. Everything here is public once deployed.

## Before launch checklist
- [ ] Real dates, venue, prize split and FAQ in `content.js` (the current ones are placeholders)
- [ ] `event.start` set to the real start time, with the `+05:30` offset
- [ ] `formEndpoint` set, and a test registration received
- [ ] Code of conduct written and linked
- [ ] Tested on a real phone over mobile data
- [ ] Hero art replaced with your own or licensed artwork if you want more than the code-drawn placeholders
