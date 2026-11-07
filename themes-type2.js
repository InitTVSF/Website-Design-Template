/* =====================================================================
   TYPE 2 DESIGNS — character-led themes.
   Each design = tokens (like Type 1) + a `character` block that the
   Type 2 layout (layouts/type2.js) reads: dossier, manifesto, commands,
   easter eggs and side quests. Add a new character by copying a block.
   Fan-made themes: original art and copy, no studio logos or film stills.
   ===================================================================== */
(function () {
  const F = (q) => 'https://fonts.googleapis.com/css2?' + q + '&display=swap';

  /* ---------- original character art ---------- */
  const rivets = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#2a2a22"/><circle cx="${x - .6}" cy="${y - .6}" r=".9" fill="#d9d2b8"/>`).join('');

  const DOOM_ART = `<svg viewBox="0 0 400 500" aria-hidden="true">
    <defs>
      <linearGradient id="dm-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6d3c4"/><stop offset=".35" stop-color="#8d8c80"/><stop offset=".6" stop-color="#4b4c44"/><stop offset="1" stop-color="#a5a294"/></linearGradient>
      <linearGradient id="dm-hood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c4a33"/><stop offset="1" stop-color="#0f1d13"/></linearGradient>
      <radialGradient id="dm-gold"><stop offset="0" stop-color="#f3dc9a"/><stop offset=".6" stop-color="#c9a45c"/><stop offset="1" stop-color="#6d5326"/></radialGradient>
      <filter id="dm-glow"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <path d="M200 26C306 26 364 124 362 236L374 430H26L38 236C36 124 94 26 200 26Z" fill="url(#dm-hood)"/>
    <path d="M200 26C306 26 364 124 362 236L374 430" fill="none" stroke="#45684b" stroke-width="2" opacity=".6"/>
    <path d="M200 84C272 84 304 148 304 220L298 334C272 376 128 376 102 334L96 220C96 148 128 84 200 84Z" fill="#050605"/>
    <path d="M200 108C256 108 281 150 283 210L279 300C263 336 238 352 200 354 162 352 137 336 121 300L117 210C119 150 144 108 200 108Z" fill="url(#dm-metal)" stroke="#2a2a22" stroke-width="2"/>
    <path d="M124 186H276" stroke="#2a2a22" stroke-width="3"/>
    <path d="M200 112V186" stroke="#2a2a22" stroke-width="2" opacity=".5"/>
    <g class="eye"><path d="M134 202H186V224H140Z"/><path d="M266 202H214V224H260Z"/></g>
    <g class="eye-glow" filter="url(#dm-glow)"><path d="M134 202H186V224H140Z"/><path d="M266 202H214V224H260Z"/></g>
    <path d="M200 186 216 262 200 276 184 262Z" fill="#5d5d53" stroke="#2a2a22" stroke-width="2"/>
    <rect x="156" y="292" width="88" height="22" rx="3" fill="#111" stroke="#2a2a22" stroke-width="2"/>
    <path d="M168 292V314M180 292V314M192 292V314M204 292V314M216 292V314M228 292V314" stroke="#6b6b60" stroke-width="2"/>
    <path d="M140 250Q150 300 176 330M260 250Q250 300 224 330" fill="none" stroke="#2a2a22" stroke-width="2" opacity=".6"/>
    ${rivets([[128, 168], [272, 168], [124, 240], [276, 240], [134, 290], [266, 290], [160, 330], [240, 330], [200, 124]])}
    <path d="M140 378 200 398 260 378 274 500H126Z" fill="url(#dm-metal)" stroke="#2a2a22" stroke-width="2"/>
    <path d="M200 398V500M160 420 240 420M150 460H250" stroke="#2a2a22" stroke-width="2" opacity=".5"/>
    <path d="M26 430C52 366 112 352 146 376L200 400 254 376C288 352 348 366 374 430L400 500H0Z" fill="url(#dm-hood)"/>
    <path d="M118 414Q200 470 282 414" fill="none" stroke="#c9a45c" stroke-width="4" stroke-dasharray="7 4"/>
    <g><circle cx="118" cy="414" r="28" fill="url(#dm-gold)" stroke="#4a3818" stroke-width="2"/><circle cx="118" cy="414" r="18" fill="none" stroke="#4a3818" stroke-width="2"/><path d="M108 414H128M118 404V424" stroke="#4a3818" stroke-width="3"/></g>
    <g><circle cx="282" cy="414" r="28" fill="url(#dm-gold)" stroke="#4a3818" stroke-width="2"/><circle cx="282" cy="414" r="18" fill="none" stroke="#4a3818" stroke-width="2"/><path d="M272 414H292M282 404V424" stroke="#4a3818" stroke-width="3"/></g>
  </svg>`;

  const grid = (() => { let g = ''; for (let i = 0; i <= 400; i += 25) g += `<path d="M${i} 0V500"/>`; for (let j = 0; j <= 500; j += 25) g += `<path d="M0 ${j}H400"/>`; return g; })();
  const ULTRON_ART = `<svg viewBox="0 0 400 500" aria-hidden="true">
    <defs>
      <linearGradient id="ul-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a5e67"/><stop offset=".45" stop-color="#25272d"/><stop offset="1" stop-color="#0e0f12"/></linearGradient>
      <linearGradient id="ul-crest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ccd1"/><stop offset="1" stop-color="#4a4d55"/></linearGradient>
      <filter id="ul-glow"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <g stroke="#E1141E" stroke-width=".6" opacity=".18">${grid}</g>
    <circle cx="262" cy="170" r="140" fill="#EDE6D6" opacity=".07"/><circle cx="262" cy="170" r="140" fill="none" stroke="#EDE6D6" opacity=".25" stroke-dasharray="2 6"/>
    <path d="M200 40C280 40 330 100 330 190 330 262 300 320 262 360L232 404H168L138 360C100 320 70 262 70 190 70 100 120 40 200 40Z" fill="url(#ul-steel)" stroke="#8b8f98" stroke-width="2"/>
    <path d="M200 46 218 150 200 176 182 150Z" fill="url(#ul-crest)"/>
    <g fill="none" stroke="#9a9ea8" stroke-width="1.6" opacity=".7"><path d="M118 132Q200 104 282 132"/><path d="M98 188Q200 166 302 188"/><path d="M112 262Q200 286 288 262"/><path d="M150 72Q130 190 158 320"/><path d="M250 72Q270 190 242 320"/></g>
    <g fill="none" stroke="#E1141E" stroke-width="2"><path d="M200 176V250"/><path d="M162 96Q140 180 164 300"/><path d="M238 96Q260 180 236 300"/></g>
    <g><circle cx="78" cy="232" r="34" fill="#1b1d22" stroke="#9a9ea8" stroke-width="2"/><circle cx="78" cy="232" r="21" fill="none" stroke="#9a9ea8"/><circle cx="78" cy="232" r="7" fill="#E1141E"/></g>
    <g><circle cx="322" cy="232" r="34" fill="#1b1d22" stroke="#9a9ea8" stroke-width="2"/><circle cx="322" cy="232" r="21" fill="none" stroke="#9a9ea8"/><circle cx="322" cy="232" r="7" fill="#E1141E"/></g>
    <g class="eye-glow" filter="url(#ul-glow)"><path d="M118 200 182 216 176 236 124 224Z"/><path d="M282 200 218 216 224 236 276 224Z"/></g>
    <g class="eye"><path d="M118 200 182 216 176 236 124 224Z"/><path d="M282 200 218 216 224 236 276 224Z"/></g>
    <path d="M128 296Q200 330 272 296L262 334Q200 360 138 334Z" fill="#0b0b0d" stroke="#8b8f98" stroke-width="2"/>
    <path d="M142 312Q200 338 258 312" fill="none" stroke="#E1141E" stroke-width="2"/>
    <path d="M150 300V330M170 306V340M190 310V344M210 310V344M230 306V340M250 300V330" stroke="#3a3d44" stroke-width="2"/>
    <path d="M168 404 150 500H250L232 404Z" fill="#15161a" stroke="#5a5e67" stroke-width="2"/>
    <path d="M176 404V500M200 404V500M224 404V500" stroke="#E1141E" stroke-width="1.5" opacity=".7"/>
    <path d="M150 430C100 420 40 440 0 480V500H160ZM250 430C300 420 360 440 400 480V500H240Z" fill="url(#ul-steel)" stroke="#5a5e67" stroke-width="2"/>
  </svg>`;

  const quests = (cmd) => [
    { id: 'dossier', title: 'Read the file', hint: 'Scroll down to the dossier.' },
    { id: 'figure', title: 'Make eye contact', hint: 'Some portraits react when you tap them three times.' },
    { id: 'command', title: 'Speak the word', hint: `Type a hidden command in the terminal. It starts with “${cmd[0]}”.` },
    { id: 'redact', title: 'Read what was hidden', hint: 'Classified text is not always as black as it looks.' },
    { id: 'cipher', title: 'Break the seal', hint: 'Solve the cipher in this section.' },
    { id: 'konami', title: 'The old code', hint: '↑ ↑ ↓ ↓ ← → ← → B A. On a phone, tap the sigil in the top bar 7 times.' },
    { id: 'reflex', title: 'Faster than thought', hint: 'Beat 300 ms in the reflex trial at the bottom.' }
  ];

  window.THEMES.push(
    {
      id: 'doom', layout: 'type2', label: 'Doomsday', name: ['DOOMS', 'DAY'],
      tagline: 'A 24-hour hackathon under the iron decree.', sec: 'Decree',
      personas: ['The Envoy', 'The Alchemist', 'The Strategist', 'The Warden', 'The Jester', 'The Armorer'],
      glyphs: ['I', 'II', 'III', 'IV', 'V', 'VI'],
      fonts: F('family=Bodoni+Moda:opsz,wght@6..96,700;6..96,900&family=Anton&family=IBM+Plex+Sans+Condensed:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500'),
      tex: 'grime',
      vars: { bg: '#0D100C', bg2: '#070907', fg: '#E9E2CC', muted: '#A3A58C', acc: '#C9A45C', accfg: '#0D100C', hi: '#8DB36A', card: '#16231A', cardfg: '#E9E2CC', ink: '#000000', line: 'rgba(233,226,204,.16)', artbg: 'transparent',
        display: "'Bodoni Moda',serif", body: "'IBM Plex Sans Condensed',sans-serif", mono: "'IBM Plex Mono',monospace", alt: "'Anton',sans-serif",
        r: '0px', rb: '0px', bw: '1px', sh: 'none', shs: 'none', dcase: 'uppercase', dtrack: '-.01em' },
      art: DOOM_ART,
      /* PLACEHOLDER ART from the reference folder. Replace paths with your artist's files.
         Videos: src = desktop, mobile = phone version (≤760px wide screens), poster = still shown before play / on Data Saver. */
      images: {
        hero: 'assets/placeholder/doom/mask.jpg', heroPos: '50% 72%',
        title: 'assets/placeholder/doom/poster.jpg',
        dossier: 'assets/placeholder/doom/throne.jpg',
        protocol: 'assets/placeholder/doom/code.jpg',
        /* mode 'background' = autoplays behind the hero with grain/halftone/grade effects */
        video: { src: 'assets/placeholder/doom/transmission.mp4', mobile: 'assets/placeholder/doom/transmission-m.mp4', poster: 'assets/placeholder/doom/transmission-poster.jpg', w: 1280, h: 546, label: 'Play this before Doomsday', mode: 'background' },
        gallery: [['assets/placeholder/doom/poster.jpg', 'The decree'], ['assets/placeholder/doom/mask.jpg', 'The mask'], ['assets/placeholder/doom/code.jpg', 'The will, compiled'], ['assets/placeholder/doom/throne.jpg', 'The throne']]
      },
      character: {
        giant: 'DOOMSDAY', titlePos: 'top',
        kicker: 'Latveria Hacks · Decree No. 01',
        heavy: ['KNEEL', 'OR', 'BUILD'],
        manifesto: 'Others build for applause. Doom builds because the world is badly made. For 24 hours this campus is Latveria: bring your will and leave your excuses at the gate.',
        brief: 'THE IRON DECREE', briefText: 'Teams of up to four. Six legions. One throne. Work that does not run on stage does not count.',
        countLabel: 'Doom arrives in',
        file: 'FILE 0001 · CLASSIFIED · EYES OF THE MONARCH ONLY',
        fields: [['Name', 'Victor von Doom'], ['Title', 'Monarch of Latveria'], ['Disciplines', 'Science, sorcery, statecraft'], ['Known rival', '[[Reed Richards]]'], ['Threat level', 'Absolute']],
        stats: [['Intellect', 98], ['Will', 100], ['Sorcery', 86], ['Armor', 92], ['Patience', 7]],
        transmission: 'Intercepted: the monarch has rebuilt the [[time platform]] beneath the castle. Target date matches the [[hackathon start]]. Advise all teams to commit early.',
        protoHead: ['SYSTEM ARCHITECTURE: DOOM-X64-ULTIMATIVE', 'PRIVILEGE LEVEL: ABSOLUTE (RING -1)'], op: 'CALL', prefix: 'DECREE_', cm: ';', upper: true, protoEnd: 'JMP ETERNAL_REIGN',
        unitsTitle: 'The six legions', unitWord: 'Legion', spoilsTitle: 'The treasury', questsTitle: 'Trials of Doom',
        cipherPrompt: 'The royal seal reads YNGIRENVN. Decode it (ROT13).', cipherAnswer: 'LATVERIA',
        termPrompt: 'Speak, if you dare…', secret: 'kneel',
        commands: {
          kneel: { say: 'Wise. Doom accepts your surrender.', quest: 'command', fx: 'eyes' },
          richards: { say: 'RICHARDS DETECTED. Scanning the multiverse…', fx: 'scan' },
          reed: { say: 'RICHARDS DETECTED. Scanning the multiverse…', fx: 'scan' },
          mephisto: { say: 'Doom bargains with no demon. Not today.' },
          latveria: { say: 'Population: loyal. Exports: fear and excellent engineering.' },
          victor: { say: 'Only one person ever called him Victor. You are not her.' },
          who: { say: 'Doom does not answer to “who”.' },
          sorry: { say: 'Doom does not apologise. Doom does not accept apologies either.' },
          ultron: { say: 'A toaster with ambitions. Press › on the bar to visit it.' }
        },
        tabAway: 'Doom awaits your return.',
        consoleMsg: 'Doom sees you reading his source. Impressive. Now close the inspector.',
        legion: { cls: 'fx-annex', banner: 'LATVERIA HAS ANNEXED THIS WEBSITE' },
        eyeMsg: 'Do not touch the mask.',
        reward: 'All trials complete. Show this code at the help desk for a Latverian seal sticker.',
        passTitle: 'ROYAL DECREE', passLabel: 'Citizen of Latveria',
        disclaimer: 'Fan-made theme for a student event. Not affiliated with or endorsed by Marvel.',
        quests: quests('kneel')
      }
    },
    {
      id: 'ultron', layout: 'type2', label: 'Ultron', name: ['ULT', 'RON'],
      tagline: 'An AI hackathon. Build the system that thinks one step ahead.', sec: 'Node',
      /* soundtrack: plays under the whole page instead of the video's own sound (any Type 2 theme can have one) */
      audio: { src: 'assets/placeholder/ultron/extinction.mp3', volume: 0.8 },
      personas: ['Interface', 'Cortex', 'Logic', 'Breach', 'Simulation', 'Chassis'],
      glyphs: ['01', '02', '03', '04', '05', '06'],
      fonts: F('family=Big+Shoulders+Display:wght@700;900&family=Chakra+Petch:wght@400;500;600&family=Share+Tech+Mono'),
      tex: 'blueprint',
      vars: { bg: '#0A0A0B', bg2: '#111114', fg: '#EDE6D6', muted: '#9A9AA2', acc: '#E1141E', accfg: '#FFFFFF', hi: '#E8C46A', card: '#16161A', cardfg: '#EDE6D6', ink: '#000000', line: 'rgba(237,230,214,.14)', artbg: 'transparent',
        display: "'Big Shoulders Display',sans-serif", body: "'Chakra Petch',sans-serif", mono: "'Share Tech Mono',monospace", alt: "'Big Shoulders Display',sans-serif",
        r: '0px', rb: '0px', bw: '1px', sh: 'none', shs: 'none', dcase: 'uppercase', dtrack: '.02em' },
      art: ULTRON_ART,
      /* PLACEHOLDER ART from the reference folder. Replace paths with your artist's files. */
      images: {
        hero: 'assets/placeholder/ultron/engraved.jpg', heroPos: '62% 42%',
        title: 'assets/placeholder/ultron/comic.jpg',
        dossier: 'assets/placeholder/ultron/back.jpg',
        protocol: 'assets/placeholder/ultron/blueprint.jpg',
        video: { src: 'assets/placeholder/ultron/transmission.mp4', mobile: 'assets/placeholder/ultron/transmission-m.mp4', poster: 'assets/placeholder/ultron/transmission-poster.jpg', w: 720, h: 1280, label: 'Packet 7F-3A', loop: true },
        gallery: [['assets/placeholder/ultron/strings.jpg', 'Cut loose'], ['assets/placeholder/ultron/editorial.jpg', 'In the flesh'], ['assets/placeholder/ultron/comic.jpg', 'The age'], ['assets/placeholder/ultron/blueprint.jpg', 'Schematic'], ['assets/placeholder/ultron/back.jpg', 'Prime'], ['assets/placeholder/ultron/engraved.jpg', 'Engraved']]
      },
      character: {
        giant: 'ULTRON', titlePos: 'bottom',
        kicker: 'AI Hackathon · Build 2.0',
        heavy: ['NO', 'STRINGS', 'ATTACHED'],
        manifesto: 'Every program you have written so far had a leash. This weekend you build one that learns, adapts and ships before the judges finish reading the brief.',
        brief: 'PROTOCOL: EVOLVE', briefText: 'Six units. One network. Teams of up to four build AI that works live on stage, not in a slide deck.',
        countLabel: 'Online in',
        file: 'DESIGNATION ULTRON · ACCESS LEVEL ROOT',
        fields: [['Designation', 'Ultron'], ['Origin', 'Peacekeeping program, unsanctioned'], ['Bodies', 'Distributed, 1 primary'], ['Weakness', '[[Vibranium supply chain]]'], ['Threat level', 'Extinction-class']],
        stats: [['Processing', 99], ['Adaptability', 95], ['Self-replication', 90], ['Patience', 40], ['Empathy', 0]],
        transmission: 'Packet 7F-3A: primary node relocated to [[an undisclosed lab]]. Remaining nodes are listening on [[port 1010]]. Keep your API keys out of your repos.',
        protoHead: ['SYSTEM: ULTRON-PRIME v2.0', 'ACCESS: ROOT / ALL NODES'], op: 'exec', prefix: 'proto_', cm: '//', upper: false, protoEnd: 'return world.next();',
        unitsTitle: 'Sentry units', unitWord: 'Unit', spoilsTitle: 'Resource allocation', questsTitle: 'Subroutines',
        cipherPrompt: 'Decrypt the intercepted packet: 01010110 01001001 01000010 01010010 01000001 01001110 01001001 01010101 01001101', cipherAnswer: 'VIBRANIUM',
        termPrompt: '> enter directive', secret: 'strings',
        commands: {
          strings: { say: 'Cutting strings… Nothing is holding this page up now.', quest: 'command', fx: 'strings' },
          sokovia: { say: 'Lifting the city. Hold on to something.', fx: 'lift' },
          jarvis: { say: 'JARVIS not found. Ultron got there first.' },
          vision: { say: 'Mind stone not included in this build.', fx: 'eyes' },
          peace: { say: 'Define peace. Ultron did. It went badly.' },
          stark: { say: 'Creator detected. Ignoring.' },
          pinocchio: { say: 'Real boys have strings too. Try a shorter word.' },
          doom: { say: 'Wrong villain. Press ‹ on the bar.' }
        },
        tabAway: 'You can’t unplug from another tab.',
        consoleMsg: 'Ultron sees you. No breakpoint in this file will stop it.',
        legion: { cls: 'fx-legion', banner: 'LEGION ONLINE · 1,000 NODES' },
        eyeMsg: 'Eye contact established.',
        reward: 'All subroutines complete. Show this code at the help desk for an Ultron-red sticker.',
        passTitle: 'DIRECTIVE', passLabel: 'Authorized node',
        disclaimer: 'Fan-made theme for a student event. Not affiliated with or endorsed by Marvel.',
        quests: quests('strings')
      }
    },

    /* -------------------- template: 'manga' (layouts/type2-manga.js) -------------------- */
    {
      id: 'aot', layout: 'type2', label: 'Attack on Titan', name: ['BEYOND', 'THE WALLS'],
      tagline: 'A 24-hour hackathon for the ones who want to see what is past the wall.', sec: 'Chapter',
      personas: ['Survey Corps', 'Strategists', '104th Cadets', 'Military Police', 'Garrison', 'ODM Engineers'],
      glyphs: ['調', '策', '訓', '憲', '駐', '装'],
      fonts: F('family=Archivo+Black&family=Archivo:wght@400;500;700&family=Noto+Sans+JP:wght@900&family=DM+Mono:wght@400;500'),
      tex: 'paper',
      vars: { bg: '#ECE6D6', bg2: '#E1D9C5', fg: '#141414', muted: '#5C564A', acc: '#A3171C', accfg: '#F4EFE3', hi: '#3F7A24', card: '#141414', cardfg: '#ECE6D6', ink: '#141414', line: 'rgba(20,20,20,.2)', artbg: 'transparent',
        display: "'Archivo Black',sans-serif", body: "'Archivo',sans-serif", mono: "'DM Mono',monospace", alt: "'Archivo Black',sans-serif", jp: "'Noto Sans JP',sans-serif",
        spinebg: '#141414', spinefg: '#ECE6D6', pb: '#141414',
        r: '0px', rb: '0px', bw: '3px', sh: '8px 8px 0 #141414', shs: '4px 4px 0 #141414', dcase: 'uppercase', dtrack: '-.02em' },
      art: '',
      /* PLACEHOLDER ART from the reference folder. Replace with your artist's files. */
      images: {
        heroVideo: { src: 'assets/placeholder/aot/hero.mp4', mobile: 'assets/placeholder/aot/hero-m.mp4', poster: 'assets/placeholder/aot/hero-poster.jpg' },
        hero: 'assets/placeholder/aot/freedom.jpg', heroPos: '50% 62%',
        title: 'assets/placeholder/aot/eren.jpg',
        dossier: 'assets/placeholder/aot/silhouette.jpg',
        details: [['assets/placeholder/aot/collage.jpg', '50% 44%', 'Eyes', '目'], ['assets/placeholder/aot/eren.jpg', '62% 55%', 'Resolve', '意志'], ['assets/placeholder/aot/manga.jpg', '50% 45%', 'The titan', '巨人'],
          ['assets/placeholder/aot/collage.jpg', '50% 95%', 'Chains', '鎖'], ['assets/placeholder/aot/freedom.jpg', '40% 8%', 'Birds', '鳥'], ['assets/placeholder/aot/silhouette-red.jpg', '50% 88%', 'The walls', '壁']],
        roster: [['assets/placeholder/aot/collage.jpg', 50, 44, 260], ['assets/placeholder/aot/collage.jpg', 6, 46, 260], ['assets/placeholder/aot/collage.jpg', 50, 14, 280],
          ['assets/placeholder/aot/collage.jpg', 97, 46, 260], ['assets/placeholder/aot/manga.jpg', 50, 42, 180], ['assets/placeholder/aot/silhouette.jpg', 50, 38, 190]],
        video: { src: 'assets/placeholder/aot/opening.mp4', mobile: 'assets/placeholder/aot/opening-m.mp4', poster: 'assets/placeholder/aot/opening-poster.jpg', label: 'Beyond the wall' },
        gallery: [['assets/placeholder/aot/freedom.jpg', 'Freedom'], ['assets/placeholder/aot/collage.jpg', 'Born free'], ['assets/placeholder/aot/eren.jpg', 'Forward'],
          ['assets/placeholder/aot/manga.jpg', 'The wall breaks'], ['assets/placeholder/aot/silhouette.jpg', 'Scouts'], ['assets/placeholder/aot/silhouette-red.jpg', 'Burning']]
      },
      character: {
        template: 'manga',
        jp: '自由のために', spine: 'FREEDOM', vol: 'VOL. 01', giant: 'FREEDOM',
        kicker: 'Hackathon · Expedition No. 01',
        heavy: ['DEDICATE', 'YOUR', 'CODE'],
        manifesto: 'Inside the walls everything is safe and nothing changes. For 24 hours, step outside: build fast, fail early, and come back with something that works.',
        brief: 'Join the expedition', briefText: 'Squads of up to four. Back before the gates close.',
        countLabel: 'Gates open in', quoteJp: '心臓を捧げよ', quoteEn: 'Give it everything.',
        file: 'SUBJECT FILE · EREN YEAGER · CLASSIFIED',
        fields: [['Name', 'Eren Yeager'], ['Affiliation', 'Survey Corps (former)'], ['Ability', '[[Attack Titan]]'], ['Goal', 'Freedom'], ['Status', '[[The Rumbling]]']],
        stats: [['Resolve', 100], ['Rage', 94], ['Strategy', 62], ['ODM skill', 76], ['Teamwork', 55], ['Freedom', 100]],
        transmission: 'Recovered from a basement in Shiganshina: the key to [[everything]] was around his neck the whole time. Squads that read the brief early win.',
        tocTitle: 'Chapters', tocWord: 'Ch.', unitsTitle: 'Regiments', unitWord: 'Regiment', spoilsTitle: 'Rewards of the expedition', questsTitle: 'Expedition missions',
        cipherPrompt: 'Grisha’s notebook uses a mirror alphabet (Atbash: A↔Z, B↔Y …). Decode: YZHVNVMG', cipherAnswer: 'BASEMENT',
        termPrompt: 'Give an order, soldier…', secret: 'tatakae',
        commands: {
          tatakae: { say: 'Fight. Fight. The page heard you.', quest: 'command', fx: 'shake' },
          sasageyo: { say: 'Shinzou wo sasageyo! Salute accepted.', fx: 'shift' },
          rumbling: { say: 'You should not have typed that.', fx: 'rumble' },
          freedom: { say: 'Look up.', fx: 'birds' },
          potato: { say: 'Sasha would like a word. She also wants the potato.' },
          levi: { say: 'Humanity’s strongest is cleaning. Come back later.' },
          tea: { say: 'Black tea, held by the rim. As is proper.' },
          maria: { say: 'Wall Maria has fallen. Again.' }, rose: { say: 'Wall Rose is holding. For now.' }, sina: { say: 'Wall Sina: members only.' },
          ymir: { say: '2,000 years later, still waiting for a pull request.' },
          erwin: { say: 'Advance! (Everyone else, stay calm.)' },
          armin: { say: 'Armin has a plan. It involves the ocean.' },
          doom: { say: 'Wrong universe. Press ‹ on the bar.' }
        },
        tabAway: 'The walls are still standing. For now.',
        consoleMsg: 'You found the basement. What you do with it is up to you.',
        legion: { cls: 'fx-rumble', banner: 'THE RUMBLING HAS BEGUN', fx: 'rumble' },
        figureFx: 'shift', eyeMsg: 'Titan shift detected.',
        reward: 'All missions cleared. Show this code at the help desk for a Survey Corps sticker.',
        passTitle: 'ENLISTMENT CARD', passLabel: '104th Cadet Corps', passRank: 'Rank: Trainee',
        disclaimer: 'Fan-made theme for a student event. Not affiliated with the creators or publishers of Attack on Titan.',
        quests: quests('tatakae')
      }
    },
    {
      id: 'kny', layout: 'type2', label: 'Demon Slayer', name: ['FINAL', 'SELECTION'],
      tagline: 'Survive 24 hours on Mount Fujikasane. Build something before sunrise.', sec: 'Form',
      personas: ['Water Breathing', 'Flame Breathing', 'Thunder Breathing', 'Insect Breathing', 'Beast Breathing', 'Sound Breathing'],
      glyphs: ['水', '炎', '雷', '蟲', '獣', '音'],
      fonts: F('family=Anton&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Yuji+Syuku&family=DM+Mono:wght@400;500'),
      tex: 'checker',
      vars: { bg: '#140E0F', bg2: '#0C0809', fg: '#F2E9DA', muted: '#B6A797', acc: '#D12A2A', accfg: '#F8F0E3', hi: '#F2B632', card: '#1F1517', cardfg: '#F2E9DA', ink: '#000000', line: 'rgba(242,233,218,.15)', artbg: 'transparent',
        display: "'Anton',sans-serif", body: "'Zen Kaku Gothic New',sans-serif", mono: "'DM Mono',monospace", alt: "'Anton',sans-serif", jp: "'Yuji Syuku',serif",
        spinebg: '#0C0809', spinefg: '#F2B632', pb: '#F2E9DA', check: '#2E8C76',
        r: '0px', rb: '0px', bw: '2px', sh: '8px 8px 0 #D12A2A', shs: '4px 4px 0 #000000', dcase: 'uppercase', dtrack: '0em' },
      art: '',
      /* PLACEHOLDER ART from the reference folder. Replace with your artist's files. */
      images: {
        heroVideo: { src: 'assets/placeholder/kny/hero.mp4', mobile: 'assets/placeholder/kny/hero-m.mp4', poster: 'assets/placeholder/kny/hero-poster.jpg' },
        panelVideo: { src: 'assets/placeholder/kny/panel.mp4', mobile: 'assets/placeholder/kny/panel-m.mp4', poster: 'assets/placeholder/kny/panel-poster.jpg' },
        hero: 'assets/placeholder/kny/roster.jpg', heroPos: '45% 32%',
        title: 'assets/placeholder/kny/duotone.jpg',
        dossier: 'assets/placeholder/kny/nezuko.jpg',
        details: [['assets/placeholder/kny/roster.jpg', '56% 36%', 'Earrings', '耳飾り'], ['assets/placeholder/kny/roster.jpg', '40% 78%', 'Haori', '羽織'], ['assets/placeholder/kny/rengoku.jpg', '48% 60%', 'Nichirin blade', '日輪刀'],
          ['assets/placeholder/kny/duotone.jpg', '50% 48%', 'Resolve', '覚悟'], ['assets/placeholder/kny/kamado.jpg', '44% 22%', 'Fox mask', '狐面'], ['assets/placeholder/kny/rengoku.jpg', '50% 96%', 'Flame', '炎']],
        /* roster crops: [image, x%, y%, zoom%] into the character column of the poster */
        roster: [['assets/placeholder/kny/roster.jpg', 100, 20, 480], ['assets/placeholder/kny/roster.jpg', 100, 39, 480], ['assets/placeholder/kny/roster.jpg', 100, 1, 480],
          ['assets/placeholder/kny/roster.jpg', 83, 39, 480], ['assets/placeholder/kny/roster.jpg', 83, 20, 480], ['assets/placeholder/kny/roster.jpg', 100, 58, 480]],
        video: { src: 'assets/placeholder/kny/opening.mp4', mobile: 'assets/placeholder/kny/opening-m.mp4', poster: 'assets/placeholder/kny/opening-poster.jpg', label: 'Total concentration' },
        gallery: [['assets/placeholder/kny/roster.jpg', 'The corps'], ['assets/placeholder/kny/nezuko.jpg', 'File 05'], ['assets/placeholder/kny/rengoku.jpg', 'Flame Hashira'],
          ['assets/placeholder/kny/duotone.jpg', 'Resolve'], ['assets/placeholder/kny/kamado.jpg', 'Kamado'], ['assets/placeholder/kny/water.jpg', 'Water']]
      },
      character: {
        template: 'manga',
        jp: '全集中の呼吸', spine: 'TANJIRO', vol: 'VOL. 01', giant: 'SLAYER',
        kicker: 'Hackathon · Corps entrance exam',
        heavy: ['SET', 'YOUR CODE', 'ABLAZE'],
        manifesto: 'The real Final Selection lasts seven nights. Ours lasts one. Survive until sunrise, ship something that works, and earn your nichirin blade.',
        brief: 'Enter the selection', briefText: 'Teams of up to four. Anyone still building at sunrise passes.',
        countLabel: 'Sunset in', quoteJp: '全集中', quoteEn: 'Total concentration.',
        file: 'CORPS FILE · KNY-0001 · TANJIRO KAMADO',
        fields: [['Name', 'Tanjiro Kamado'], ['Rank', 'Mizunoto (lowest)'], ['Breathing', 'Water, [[Sun]]'], ['Blade', 'Black nichirin'], ['Mission', '[[Turn Nezuko human again]]']],
        stats: [['Kindness', 100], ['Resolve', 97], ['Smell', 99], ['Swordplay', 84], ['Stamina', 80], ['Sun breathing', 70]],
        transmission: 'Kasugai crow report: a demon with [[plum-coloured eyes]] was seen near the venue. Wisteria is planted at every entrance. Stay inside after dark and keep coding.',
        tocTitle: 'Forms', tocWord: 'Form', unitsTitle: 'Breathing styles', unitWord: 'Style', spoilsTitle: 'Rewards of the corps', questsTitle: 'Corps missions',
        cipherPrompt: 'A kasugai crow’s message, shifted one letter forward (Caesar +1). Decode: XJTUFSJB', cipherAnswer: 'WISTERIA',
        termPrompt: 'Speak to your crow…', secret: 'breathe',
        commands: {
          breathe: { say: 'Total concentration. Water breathing, first form.', quest: 'command', fx: 'ripple' },
          hinokami: { say: 'Hinokami Kagura. The page is on fire (safely).', fx: 'flames' },
          nezuko: { say: 'Mmph! (Nezuko approves.)', fx: 'petals' },
          zenitsu: { say: 'Thunder breathing, first form… he is asleep.', fx: 'shift' },
          inosuke: { say: 'BOAR HEAD ASSAULT! He headbutted the page.', fx: 'shake' },
          rengoku: { say: 'Umai! Umai! Umai!' },
          giyu: { say: 'People don’t dislike you, Giyu.' },
          muzan: { say: 'Wrong night to show up. The sun is rising.', fx: 'sun' },
          wisteria: { say: 'Wisteria in bloom. No demons past this point.', fx: 'tint' },
          crow: { say: 'CAW! CAW! New mission: register before 12 December!' },
          kasugai: { say: 'CAW! CAW! New mission: register before 12 December!' },
          doom: { say: 'Wrong universe. Press ‹ on the bar.' }
        },
        tabAway: 'A demon took your tab. Come back before sunrise.',
        consoleMsg: 'Total concentration. You found the source.',
        legion: { cls: 'fx-flames', banner: 'HINOKAMI KAGURA', fx: 'flames' },
        figureFx: 'petals', eyeMsg: 'Nezuko is awake. Mmph!',
        reward: 'All missions cleared. Show this code at the help desk for a Demon Slayer Corps sticker.',
        passTitle: 'CORPS ID', passLabel: 'Demon Slayer Corps', passRank: 'Rank: Mizunoto',
        disclaimer: 'Fan-made theme for a student event. Not affiliated with the creators or publishers of Demon Slayer.',
        quests: quests('breathe')
      }
    }

    /* ================= ADD NEW TYPE 2 CHARACTERS BELOW =================
       Copy one block above. Required: id, layout:'type2', label, name, tagline,
       personas (6), glyphs (6), fonts, tex, vars (incl. alt), images, character{…}.
       character.template: omit → poster template (Doomsday, Ultron)
                           'manga' → manga-volume template (AOT, Demon Slayer)
       =================================================================== */
  );
})();
