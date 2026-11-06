/* =====================================================================
   THEMES — each theme = colours + fonts + shape + event name + hero art.
   vars map to CSS custom properties used by styles.css.
   Art uses classes: .a accent  .h highlight  .k ink  .c card  .f text  .m muted  .b background
   (prefix s = stroke, e.g. .sk = ink stroke). Colours follow the theme automatically.
   ===================================================================== */
(function () {
  const F = (q) => 'https://fonts.googleapis.com/css2?' + q + '&display=swap';

  /* ---------- hero art ---------- */
  const oni = `<path class="c" d="M30 150C10 90 60 40 100 52 140 40 190 90 170 150 190 190 170 230 150 250H50C30 230 10 190 30 150Z"/>
    <path class="k" d="M38 250C48 222 75 214 100 218 125 214 152 222 162 250Z"/>
    <path class="h sk" stroke-width="3" d="M62 102C50 72 52 52 40 35 70 50 80 75 80 98ZM138 102C150 72 148 52 160 35 130 50 120 75 120 98Z"/>
    <path class="a sk" stroke-width="3" d="M55 105C60 85 140 85 145 105 158 140 150 190 100 216 50 190 42 140 55 105Z"/>
    <path class="k" d="M62 122 95 130 92 138 60 130ZM138 122 105 130 108 138 140 130Z"/>
    <path class="h sk" stroke-width="2" d="M68 140Q80 131 92 143 80 149 68 140ZM132 140Q120 131 108 143 120 149 132 140Z"/>
    <path class="k" d="M92 162Q100 151 108 162 100 168 92 162ZM70 178Q100 195 130 178 125 202 100 204 75 202 70 178Z"/>
    <path class="c" d="M78 181 84 198 89 184ZM122 181 116 198 111 184Z"/>`;

  const ART = {
    hyakki: `<svg viewBox="0 0 200 250" aria-hidden="true">
      <circle class="h" cx="140" cy="70" r="44" opacity=".9"/>
      <path class="n sc" stroke-width="1.5" d="M-5 70Q100 125 205 60"/>
      ${[[24,86,'百'],[62,100,'鬼'],[100,104,'夜'],[138,96,'行'],[176,80,'灯']].map(([x,y,g])=>`<line class="sc" x1="${x}" y1="${y-14}" x2="${x}" y2="${y-4}" stroke-width="1.5"/><rect class="k" x="${x-11}" y="${y-5}" width="22" height="5"/><ellipse class="a" cx="${x}" cy="${y+16}" rx="14" ry="19"/><rect class="k" x="${x-11}" y="${y+33}" width="22" height="5"/><text class="c" x="${x}" y="${y+22}" text-anchor="middle" font-size="15" style="font-family:var(--display)">${g}</text>`).join('')}
      <path class="k" d="M0 250V200Q30 186 60 196T120 190 200 186V250Z"/>
      <g class="m" opacity=".7">${[20,48,80,112,150,178].map((x,i)=>`<path d="M${x} ${206-(i%2)*6}l6-14 6 14z"/>`).join('')}</g>
    </svg>`,

    treasure: `<svg viewBox="0 0 200 250" aria-hidden="true" style="font-family:var(--mono)">
      <path class="n sk" opacity=".2" d="M66 0V250M133 0V250M0 125H200"/>
      <g class="n sk" opacity=".35"><rect x="14" y="40" width="40" height="20"/><rect x="128" y="30" width="56" height="22"/><rect x="120" y="212" width="50" height="16"/></g>
      <g class="k" font-size="7" letter-spacing="1" opacity=".6"><text x="14" y="34">LIBRARY</text><text x="128" y="24">ROBOTICS LAB</text><text x="120" y="242">CANTEEN</text><text x="10" y="242">GATE 2</text></g>
      <path class="n sa" stroke-width="2.4" stroke-dasharray="5 5" d="M28 214C48 190 64 170 62 150S30 110 44 92 92 64 108 76 150 112 140 134 104 186 120 196 172 190 178 160 190 80 170 58"/>
      ${[[28,214],[62,150],[44,92],[108,76],[140,134],[120,196],[178,160]].map(([x,y],i)=>`<circle class="k" cx="${x}" cy="${y}" r="10"/><text class="c" x="${x}" y="${y+3.5}" text-anchor="middle" font-size="9" font-weight="700">0${i+1}</text>`).join('')}
      <path class="n sa" stroke-width="5" stroke-linecap="round" d="M162 42l18 18M180 42l-18 18"/>
    </svg>`,

    escape: `<svg viewBox="0 0 200 250" aria-hidden="true">
      <defs><radialGradient id="fog"><stop offset="0" style="stop-color:var(--fg);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--fg);stop-opacity:0"/></radialGradient></defs>
      <rect width="200" height="250" fill="url(#fog)"/>
      <g class="k" opacity=".6">${[12,40,58,96,150,170,188].map((x,i)=>`<rect x="${x}" y="0" width="${3+i%3*2}" height="250"/>`).join('')}</g>
      <path class="n sc" stroke-width="12" d="M62 120V88a38 38 0 0 1 76 0v32"/>
      <rect class="h" x="44" y="116" width="112" height="90" rx="6"/>
      <circle class="k" cx="100" cy="150" r="10"/><path class="k" d="M95 154h10l4 30H91z"/>
      <text class="c" x="100" y="238" text-anchor="middle" font-size="26" style="font-family:var(--display)" letter-spacing="2">59:59</text>
    </svg>`,

    hanami: `<svg viewBox="0 0 200 250" aria-hidden="true">
      <circle class="c" cx="62" cy="80" r="30" opacity=".6"/>
      <path class="m" opacity=".75" d="M0 150 40 104 70 132 112 70 150 126 200 96V250H0Z"/>
      <path class="a" opacity=".85" d="M0 178 34 152 70 176 110 140 150 172 200 150V250H0Z"/>
      <path class="k" d="M0 206Q50 192 100 206T200 200V250H0Z"/>
      <g class="h"><path d="M24 166Q60 160 96 166L98 160Q60 153 22 160Z"/><rect x="32" y="170" width="58" height="5"/><rect x="40" y="164" width="6" height="44"/><rect x="76" y="164" width="6" height="44"/></g>
      <g class="c">${[[120,40],[160,90],[30,40],[180,30],[140,200],[100,120]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="2.4" transform="rotate(35 ${x} ${y})"/>`).join('')}</g>
    </svg>`,

    onictf: `<svg viewBox="0 0 200 250" aria-hidden="true">${oni}
      <g style="font-family:var(--mono)" font-size="9"><rect class="c" x="8" y="12" width="70" height="26" rx="8"/><text class="k" x="16" y="29">flag{0n1}</text></g>
    </svg>`,

    paper: `<svg viewBox="0 0 200 300" aria-hidden="true">
      <defs><pattern id="st" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect class="a" width="7" height="7"/><rect class="k" width="1.6" height="7" opacity=".7"/></pattern></defs>
      <g class="sk" stroke-width="1.6" stroke-linejoin="round">
        <path class="n" stroke-width="2.2" d="M100 300C102 240 98 190 100 150"/>
        <path class="c" d="M100 262C70 232 55 202 48 168 76 194 92 226 100 252Z"/>
        <path class="c" d="M100 240C130 216 146 190 152 158 128 186 110 210 100 230Z"/>
        <path fill="url(#st)" d="M100 150C70 120 48 82 58 38 80 70 96 110 100 150Z"/>
        <path fill="url(#st)" d="M100 150C120 115 150 85 166 54 162 100 132 132 100 150Z"/>
        <path fill="url(#st)" d="M100 150C130 142 166 142 188 164 156 168 126 164 100 150Z"/>
        <path fill="url(#st)" d="M100 150C90 110 95 62 116 24 122 70 114 116 100 150Z"/>
      </g>
      <circle class="k" cx="106" cy="122" r="9"/><path class="c sk" stroke-width="1.4" d="M98 132q8-4 16 0l2 16h-20z"/>
    </svg>`,

    render: `<svg viewBox="0 0 200 250" aria-hidden="true">
      <defs>
        <radialGradient id="orb" cx="38%" cy="34%"><stop offset="0" style="stop-color:var(--hi)"/><stop offset=".45" style="stop-color:var(--acc)"/><stop offset="1" style="stop-color:var(--ink)"/></radialGradient>
        <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>
      </defs>
      <circle cx="100" cy="112" r="84" fill="url(#orb)" filter="url(#rough)"/>
      <path class="n sk" stroke-width=".8" d="M10 214H190"/>
      <text class="k" x="10" y="236" font-size="9" style="font-family:var(--mono)" letter-spacing="2">PART ONE · SHADERS</text>
    </svg>`,

    archive: `<svg viewBox="0 0 200 250" aria-hidden="true">
      <defs><pattern id="pk" width="80" height="80" patternUnits="userSpaceOnUse">
        <ellipse class="c sk" cx="40" cy="50" rx="28" ry="23" stroke-width="2.4"/>
        <path class="n sk" stroke-width="1.3" stroke-dasharray="1 3" stroke-linecap="round" d="M40 28V72M27 31Q20 50 27 69M53 31Q60 50 53 69"/>
        <path class="k" d="M2 12C12 0 24 3 28 12 22 11 20 19 27 21 18 26 8 23 2 12Z"/>
      </pattern></defs>
      <rect width="200" height="250" fill="url(#pk)"/>
      <path class="a sk" stroke-width="3" d="M110 250C102 190 114 136 138 106 158 84 188 88 196 120 206 160 198 210 204 250Z"/>
      <g class="k">${[[136,140],[166,124],[180,166],[150,186],[176,216],[132,224]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="4"/><circle cx="6" r="3.4"/><circle cx="-6" r="3.4"/><circle cy="6" r="3.4"/><circle cy="-6" r="3.4"/></g>`).join('')}</g>
      <rect class="k" x="16" y="64" width="78" height="64"/><text class="c" x="55" y="110" text-anchor="middle" font-size="34" style="font-family:var(--display)" font-weight="700">H/A</text>
    </svg>`,

    robo: (() => {
      const tiers = [[214, 76, 22], [180, 62, 24], [148, 50, 22], [120, 38, 18]];
      let g = '';
      tiers.forEach(([y, w, h]) => {
        const bw = w * .56;
        g += `<rect class="k" x="${120 - bw}" y="${y}" width="${bw * 2}" height="${h}"/><rect class="a" opacity=".7" x="${120 - bw * .5}" y="${y + h * .35}" width="${bw * .25}" height="${h * .35}"/><rect class="a" opacity=".55" x="${120 + bw * .25}" y="${y + h * .35}" width="${bw * .25}" height="${h * .35}"/>`;
        g += `<path class="k" d="M${120 - w} ${y}Q${120 - w * .72} ${y - 2} ${120 - w * .6} ${y - 10}L${120 + w * .6} ${y - 10}Q${120 + w * .72} ${y - 2} ${120 + w} ${y}Z"/>`;
      });
      return `<svg viewBox="0 0 200 250" aria-hidden="true">
        <defs><radialGradient id="glow"><stop offset="0" style="stop-color:var(--hi)"/><stop offset="1" style="stop-color:var(--acc);stop-opacity:0"/></radialGradient></defs>
        <circle cx="46" cy="70" r="40" fill="url(#glow)" opacity=".6"/><circle class="a" cx="46" cy="70" r="16"/>
        <rect class="k" x="118" y="70" width="4" height="42"/>${g}<rect class="k" x="0" y="236" width="200" height="14"/>
        <circle cx="62" cy="228" r="16" fill="url(#glow)"/><circle cx="178" cy="228" r="16" fill="url(#glow)"/>
      </svg>`;
    })(),

    prompt: `<svg viewBox="0 0 200 250" aria-hidden="true">
      <circle class="c" cx="140" cy="150" r="34" opacity=".8"/>
      <path class="m" opacity=".8" d="M0 180Q50 150 100 172T200 166V250H0Z"/>
      <path class="k" d="M0 206Q60 186 120 206T200 200V250H0Z"/>
      <rect class="c" x="16" y="30" width="132" height="64" rx="18"/><path class="c" d="M40 92l-6 18 24-18z"/>
      <text class="k" x="30" y="58" font-size="10" style="font-family:var(--mono)">PROMPT:</text>
      <text class="k" x="30" y="76" font-size="10" style="font-family:var(--mono)">explain recursion_</text>
      <rect class="h" x="120" y="108" width="64" height="30" rx="15"/><text class="k" x="152" y="127" text-anchor="middle" font-size="9" style="font-family:var(--mono)">17 NOV</text>
    </svg>`,

    cipher: (() => {
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const ring = (r, sh, cls) => [...A].map((_, i) => {
        const ang = i * 2 * Math.PI / 26, x = 100 + r * Math.sin(ang), y = 120 - r * Math.cos(ang);
        return `<text class="${cls}" x="${x.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" style="font-family:var(--mono)" transform="rotate(${(i * 360 / 26).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})">${A[(i + sh) % 26]}</text>`;
      }).join('');
      return `<svg viewBox="0 0 200 250" aria-hidden="true"><g class="spin">
        <circle class="c" cx="100" cy="120" r="88"/><circle class="n sk" cx="100" cy="120" r="64" stroke-width="1"/>
        ${ring(76, 0, 'k')}${ring(54, 3, 'a')}
        <circle class="b" cx="100" cy="120" r="40"/><circle class="n sa" cx="100" cy="120" r="40" stroke-width="3"/></g>
        <text class="f" x="100" y="124" text-anchor="middle" font-size="16" style="font-family:var(--display)">ROT 3</text>
        <text class="f" x="100" y="238" text-anchor="middle" font-size="10" style="font-family:var(--mono)" letter-spacing="2">WKH NHB LV LQ EORFN F</text>
      </svg>`;
    })()
  };

  /* ---------- themes ---------- */
  window.THEMES = [
    { id: 'hyakki', layout: 'type1', label: 'Hyakki Hack', name: ['HYAKKI', 'HACK'], tagline: 'The night parade of a hundred builders.',
      sec: 'Scroll',
      personas: ['Kitsune', 'Tengu', 'Kappa', 'Oni', 'Tanuki', 'Chōchin'], glyphs: ['狐', '天', '河', '鬼', '狸', '灯'],
      fonts: F('family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=DM+Mono:wght@400;500'), tex: 'halftone',
      vars: { bg: '#15132B', bg2: '#0B0A18', fg: '#F2E6CC', muted: '#A39DBF', acc: '#E0452B', accfg: '#F2E6CC', hi: '#F5B841', card: '#F2E6CC', cardfg: '#0B0A18', ink: '#0B0A18', line: 'rgba(242,230,204,.16)', artbg: '#0B0A18',
        display: "'Dela Gothic One',sans-serif", body: "'Zen Kaku Gothic New',sans-serif", mono: "'DM Mono',monospace",
        r: '0px', rb: '0px', bw: '3px', sh: '12px 12px 0 #E0452B', shs: '5px 5px 0 #0B0A18', dcase: 'uppercase', dtrack: '0em' }, art: ART.hyakki },

    { id: 'treasure', layout: 'type1', label: 'Treasure Tech Hunt', name: ['TREASURE', 'TECH HUNT'], tagline: 'Seven checkpoints, one campus. Find them all before 6 PM.',
      sec: 'Clue',
      personas: ['Cartographer', 'Codebreaker', 'Navigator', 'Lockpick', 'Trickster', 'Tinkerer'], glyphs: ['N', 'E', 'S', 'W', 'X', '#'],
      fonts: F('family=Alfa+Slab+One&family=Courier+Prime:wght@400;700'), tex: 'dots',
      vars: { bg: '#C8502A', bg2: '#A8421F', fg: '#F3E3C3', muted: '#F2CDA4', acc: '#2B2A3A', accfg: '#F3E3C3', hi: '#FFD27A', card: '#F3E3C3', cardfg: '#2B2A3A', ink: '#2B2A3A', line: 'rgba(243,227,195,.3)', artbg: '#F3E3C3',
        display: "'Alfa Slab One',serif", body: "'Courier Prime',monospace", mono: "'Courier Prime',monospace",
        r: '2px', rb: '2px', bw: '3px', sh: '10px 10px 0 #2B2A3A', shs: '5px 5px 0 #2B2A3A', dcase: 'uppercase', dtrack: '0em' }, art: ART.treasure },

    { id: 'escape', layout: 'type1', label: 'Code Escape', name: ['CODE', 'ESCAPE'], tagline: 'Sixty minutes. One locked server room. Fix the bugs to get out.',
      sec: 'Room',
      personas: ['The Architect', 'The Oracle', 'The Speedrunner', 'The Intruder', 'The Gamer', 'The Engineer'], glyphs: ['{}', 'AI', '>_', '#', '▶', 'Hz'],
      fonts: F('family=Anton&family=Barlow+Condensed:wght@400;500;700&family=DM+Mono:wght@400;500'), tex: 'fog',
      vars: { bg: '#151B1C', bg2: '#0E1213', fg: '#E8E1D6', muted: '#8A9696', acc: '#F2E52B', accfg: '#151B1C', hi: '#F2E52B', card: '#E8E1D6', cardfg: '#151B1C', ink: '#050707', line: 'rgba(232,225,214,.16)', artbg: '#0E1213',
        display: "'Anton',sans-serif", body: "'Barlow Condensed',sans-serif", mono: "'DM Mono',monospace",
        r: '0px', rb: '0px', bw: '1px', sh: '0 30px 60px -30px rgba(0,0,0,.8)', shs: 'none', dcase: 'uppercase', dtrack: '.02em' }, art: ART.escape },

    { id: 'hanami', layout: 'type1', label: 'Hanami Hack', name: ['HANAMI', 'HACK'], tagline: '36 hours of building under the blossoms.',
      sec: 'Petal',
      personas: ['Sakura', 'Kaze', 'Tsuki', 'Kumo', 'Hoshi', 'Hi'], glyphs: ['桜', '風', '月', '雲', '星', '火'],
      fonts: F('family=Shippori+Mincho:wght@600;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=DM+Mono:wght@400;500'), tex: 'none',
      vars: { bg: '#2A1E4A', bg2: '#1E1538', fg: '#FFF4F6', muted: '#D9C3E6', acc: '#F7B6C2', accfg: '#3B2A63', hi: '#FFB86B', card: '#FFF4F6', cardfg: '#3B2A63', ink: '#1E1538', line: 'rgba(255,244,246,.18)', artbg: '#DDA0C9',
        herobg: 'linear-gradient(180deg,#6B4C9E 0%,#2A1E4A 100%)',
        display: "'Shippori Mincho',serif", body: "'Zen Kaku Gothic New',sans-serif", mono: "'DM Mono',monospace",
        r: '16px', rb: '10px', bw: '1px', sh: '0 30px 60px -30px rgba(10,5,30,.8)', shs: '0 10px 24px -10px rgba(10,5,30,.6)', dcase: 'uppercase', dtrack: '.1em' }, art: ART.hanami },

    { id: 'onictf', layout: 'type1', label: 'Oni CTF', name: ['THE GREAT', 'ONI CTF'], tagline: 'Forty flags, twenty-four hours. Capture them before the oni wakes.',
      sec: 'Level',
      personas: ['Gatecrasher', 'Mindreader', 'Speedcoder', 'Flaghunter', 'Trickster', 'Wiresmith'], glyphs: ['</>', 'AI', '0x', '#!', '▶', '{ }'],
      fonts: F('family=Righteous&family=Outfit:wght@400;500;600&family=DM+Mono:wght@400;500'), tex: 'blobs',
      vars: { bg: '#2A1F1E', bg2: '#1F1716', fg: '#F2D7C6', muted: '#C9A99A', acc: '#C8322C', accfg: '#F2D7C6', hi: '#F07C6B', card: '#E8D6C6', cardfg: '#2A1F1E', ink: '#120C0B', line: 'rgba(242,215,198,.16)', artbg: '#4A2A26',
        display: "'Righteous',sans-serif", body: "'Outfit',sans-serif", mono: "'DM Mono',monospace",
        r: '24px', rb: '999px', bw: '0px', sh: '0 30px 60px -30px rgba(0,0,0,.8)', shs: '0 8px 20px -8px rgba(200,50,44,.7)', dcase: 'uppercase', dtrack: '0em' }, art: ART.onictf },

    { id: 'paper', layout: 'type1', label: 'Paper Prototype', name: ['Paper', 'Prototype'], tagline: 'A two-day design sprint. Sketch first, pixels later.',
      sec: 'Page',
      personas: ['The Sketcher', 'The Researcher', 'The Builder', 'The Tester', 'The Storyteller', 'The Maker'], glyphs: ['一', '二', '三', '四', '五', '六'],
      fonts: F('family=Gowun+Batang:wght@400;700&family=Gothic+A1:wght@400;500;700&family=DM+Mono:wght@400;500'), tex: 'none',
      vars: { bg: '#FBFAF7', bg2: '#F2EFE8', fg: '#161616', muted: '#6B6B6B', acc: '#2E5E8C', accfg: '#FBFAF7', hi: '#2E5E8C', card: '#FFFFFF', cardfg: '#161616', ink: '#161616', line: 'rgba(22,22,22,.12)', artbg: '#FFFFFF',
        display: "'Gowun Batang',serif", body: "'Gothic A1',sans-serif", mono: "'DM Mono',monospace",
        r: '0px', rb: '0px', bw: '1px', sh: '0 30px 60px -36px rgba(22,22,22,.35)', shs: 'none', dcase: 'none', dtrack: '-.01em' }, art: ART.paper },

    { id: 'render', layout: 'type1', label: 'Render Night', name: ['RENDER', 'NIGHT'], tagline: 'Generative art night: shaders, plotters and live visuals.',
      sec: 'Part',
      personas: ['Shader', 'Neural', 'Algorithm', 'Glitch', 'Play', 'Signal'], glyphs: ['◐', '◑', '◒', '◓', '●', '○'],
      fonts: F('family=Syncopate:wght@400;700&family=Jost:wght@300;400;500&family=DM+Mono:wght@400;500'), tex: 'grain',
      vars: { bg: '#EFE3D0', bg2: '#E6D6BE', fg: '#4E2C3A', muted: '#7D6460', acc: '#7A3B2E', accfg: '#EFE3D0', hi: '#B5763E', card: '#4E2C3A', cardfg: '#EFE3D0', ink: '#4E2C3A', line: 'rgba(78,44,58,.2)', artbg: '#E6D6BE',
        display: "'Syncopate',sans-serif", body: "'Jost',sans-serif", mono: "'DM Mono',monospace",
        r: '0px', rb: '0px', bw: '1px', sh: 'none', shs: 'none', dcase: 'uppercase', dtrack: '.04em' }, art: ART.render },

    { id: 'archive', layout: 'type1', label: 'Hack the Archive', name: ['HACK THE', 'ARCHIVE'], tagline: 'A hundred years of college letters. Build the tool that reads them.',
      sec: 'Part.',
      personas: ['The Scribe', 'The Oracle', 'The Indexer', 'The Archivist', 'The Curator', 'The Binder'], glyphs: ['Aa', 'Ω', '§', '¶', '†', '&'],
      fonts: F('family=Fredoka:wght@500;700&family=Josefin+Sans:wght@400;600&family=DM+Mono:wght@400;500'), tex: 'dots',
      vars: { bg: '#EFE6D4', bg2: '#F8F4EB', fg: '#141414', muted: '#5E574B', acc: '#D9622B', accfg: '#F8F4EB', hi: '#D9622B', card: '#141414', cardfg: '#EFE6D4', ink: '#141414', line: 'rgba(20,20,20,.15)', artbg: '#EFE6D4',
        display: "'Fredoka',sans-serif", body: "'Josefin Sans',sans-serif", mono: "'DM Mono',monospace",
        r: '0px', rb: '0px', bw: '3px', sh: '10px 10px 0 #141414', shs: '4px 4px 0 #141414', dcase: 'none', dtrack: '-.02em' }, art: ART.archive },

    { id: 'robo', layout: 'type1', label: 'Robo Rōnin', name: ['ROBO', 'RŌNIN'], tagline: 'Six weeks to build. Three minutes to survive.',
      sec: 'Round',
      personas: ['Wedge', 'Spinner', 'Flipper', 'Hammer', 'Crusher', 'Drone'], glyphs: ['W', 'S', 'F', 'H', 'C', 'D'],
      fonts: F('family=Teko:wght@500;600&family=Saira:wght@400;500;600&family=DM+Mono:wght@400;500'), tex: 'none',
      vars: { bg: '#1A2233', bg2: '#141A28', fg: '#E9ECF4', muted: '#A9B0C4', acc: '#E8485A', accfg: '#FFFFFF', hi: '#FF8A7A', card: '#2A2D45', cardfg: '#E9ECF4', ink: '#0E1320', line: 'rgba(169,176,196,.18)', artbg: '#2A2D45',
        herobg: 'linear-gradient(180deg,#3A3550 0%,#1A2233 100%)',
        display: "'Teko',sans-serif", body: "'Saira',sans-serif", mono: "'DM Mono',monospace",
        r: '14px', rb: '999px', bw: '1px', sh: '0 0 60px -10px rgba(232,72,90,.45)', shs: '0 8px 24px -8px rgba(232,72,90,.8)', dcase: 'uppercase', dtrack: '.02em' }, art: ART.robo },

    { id: 'prompt', layout: 'type1', label: 'Prompt Wars', name: ['Prompt', 'Wars'], tagline: 'Three rounds: voice, image, agents. The best prompt wins.',
      sec: 'Round',
      personas: ['Whisperer', 'Oracle', 'Speedwriter', 'Jailbreaker', 'Storyteller', 'Conductor'], glyphs: ['“', '✶', '»', '⌘', '¶', '∞'],
      fonts: F('family=Gloock&family=Outfit:wght@400;500;600&family=Space+Mono:wght@400;700'), tex: 'none',
      vars: { bg: '#3C3550', bg2: '#2A2440', fg: '#FFF4EC', muted: '#E2CBC0', acc: '#F2C59B', accfg: '#2A2230', hi: '#D9A49A', card: '#FFF8F2', cardfg: '#2A2230', ink: '#2A2230', line: 'rgba(255,244,236,.22)', artbg: '#C98C6E',
        herobg: 'linear-gradient(180deg,#3C3550 0%,#7D5F78 60%,#C98C6E 130%)',
        display: "'Gloock',serif", body: "'Outfit',sans-serif", mono: "'Space Mono',monospace",
        r: '28px', rb: '999px', bw: '1px', sh: '0 30px 60px -30px rgba(20,10,30,.7)', shs: '0 10px 24px -10px rgba(20,10,30,.6)', dcase: 'none', dtrack: '-.02em' }, art: ART.prompt },

    { id: 'cipher', layout: 'type1', label: 'Cipher Night', name: ['CIPHER', 'NIGHT'], tagline: 'A cryptography puzzle hunt from 9 PM until sunrise.',
      sec: 'Key',
      personas: ['Caesar', 'Vigenère', 'Enigma', 'Morse', 'Playfair', 'Atbash'], glyphs: ['C', 'V', 'E', 'M', 'P', 'A'],
      fonts: F('family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=DM+Mono:wght@400;500'), tex: 'waves',
      vars: { bg: '#1F2A4D', bg2: '#172040', fg: '#F1E6D0', muted: '#C9B994', acc: '#C7412F', accfg: '#F1E6D0', hi: '#F2B39F', card: '#F1E6D0', cardfg: '#1F2A4D', ink: '#0F1630', line: 'rgba(241,230,208,.16)', artbg: '#172040',
        display: "'Dela Gothic One',sans-serif", body: "'Zen Kaku Gothic New',sans-serif", mono: "'DM Mono',monospace",
        r: '0px', rb: '0px', bw: '2px', sh: '10px 10px 0 #C7412F', shs: '4px 4px 0 #0F1630', dcase: 'uppercase', dtrack: '0em' }, art: ART.cipher }

    /* ================= ADD NEW DESIGNS BELOW =================
       Copy one block above, give it a new id, and set layout:
         layout: 'type1'  → reuses the Type 1 page with your colours/fonts/art
         layout: 'type2'  → needs layouts/type2.js (see layouts/_template.js)
       Hero art: add an entry to ART at the top of this file and use art: ART.yourId
       ========================================================== */

  ];
})();
