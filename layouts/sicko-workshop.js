/* =====================================================================
   SICKO-WORKSHOP · "Beat switch" — one page in three eras (old → new tech) with
   two scroll-driven transitions between them, like a song that switches
   beats. Theme data: themes-sicko-workshop.js. CSS: .l-sicko-workshop in styles.css.

   Sound (all optional):
     file mode   plays theme.media.track. Each era loops its own cue
                 segment; crossing a beat switch tape-stops and jumps.
     synth mode  no file → an original beat synthesized in the browser,
                 with a different pattern per era.
     silent      visuals still pulse on an internal clock.
   Kicks (from the synth, or detected in the file) drive the --kick pulse.
   ===================================================================== */
(function () {
  const KEY = 'sicko-workshop';

  /* ---------- code-drawn art ---------- */
  const crt = (id) => `<svg class="sk-crt" xmlns="http://www.w3.org/2000/svg" width="400" height="430" viewBox="0 0 400 430" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2EAD6"/><stop offset="1" stop-color="#CBBE9F"/></linearGradient>
      <linearGradient id="${id}-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B2224"/><stop offset="1" stop-color="#120D0F"/></linearGradient>
      <pattern id="${id}-scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000" opacity=".28"/></pattern>
    </defs>
    <g class="sk-disc" style="--d:0s"><circle cx="52" cy="70" r="26" fill="#DCD6CC"/><circle cx="52" cy="70" r="26" fill="none" stroke="#8B8378"/><circle cx="52" cy="70" r="7" fill="#2A0F1F"/></g>
    <g class="sk-disc" style="--d:-3s"><circle cx="356" cy="300" r="20" fill="#DCD6CC"/><circle cx="356" cy="300" r="20" fill="none" stroke="#8B8378"/><circle cx="356" cy="300" r="5" fill="#2A0F1F"/></g>
    <rect x="62" y="22" width="276" height="232" rx="18" fill="url(#${id}-shell)" stroke="#6B5F4A" stroke-width="2"/>
    <rect x="86" y="44" width="228" height="172" rx="10" fill="#CDBF9F"/>
    <rect x="100" y="56" width="200" height="146" rx="16" fill="url(#${id}-glass)"/>
    <g class="sk-scr" font-family="VT323,monospace" font-size="17" fill="#FF9A3C">
      <text x="116" y="84">C:\\&gt; SICKO.EXE</text>
      <text x="116" y="106">LOADING ERA I ...</text>
      <text x="116" y="128">██████████░░ 80%</text>
      <text x="116" y="150">2 DAYS · 6 REBUILDS</text>
      <text class="sk-cursor" x="116" y="176">_</text>
    </g>
    <rect x="100" y="56" width="200" height="146" rx="16" fill="url(#${id}-scan)"/>
    <path d="M110 64Q200 54 290 64" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="6" stroke-linecap="round"/>
    <circle class="sk-pglow" cx="300" cy="234" r="13" fill="#5BE37D"/><circle cx="300" cy="234" r="5" fill="#5BE37D"/>
    <rect x="98" y="228" width="48" height="10" rx="2" fill="#B6A887"/>
    <path d="M160 254H240L252 276H148Z" fill="#BFB295" stroke="#6B5F4A" stroke-width="2"/>
    <rect x="40" y="276" width="320" height="70" rx="8" fill="url(#${id}-shell)" stroke="#6B5F4A" stroke-width="2"/>
    <rect x="226" y="296" width="104" height="9" rx="2" fill="#3A302A"/>
    <rect x="226" y="314" width="40" height="6" rx="2" fill="#B6A887"/>
    <g stroke="#9C8F72" stroke-width="2">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${62 + i * 12} 296V328"/>`).join('')}</g>
    <path d="M58 360H330L350 404H38Z" fill="url(#${id}-shell)" stroke="#6B5F4A" stroke-width="2"/>
    <g fill="#D8CDB2" stroke="#9C8F72" stroke-width="1">${[0, 1, 2].map((r) => Array.from({ length: 14 }, (_, c) => `<rect x="${66 + c * 19 - r * 3}" y="${367 + r * 11}" width="15" height="8" rx="1.5"/>`).join('')).join('')}</g>
    <path d="M350 370q22-6 18 22" fill="none" stroke="#6B5F4A" stroke-width="2"/>
    <rect x="354" y="388" width="26" height="38" rx="12" fill="url(#${id}-shell)" stroke="#6B5F4A" stroke-width="2"/>
  </svg>`;

  /* the diffusion title: rough ink letters + a blurred orange double on top.
     The double is a sibling (not a child) of the filtered ink, so animating it
     never forces the expensive displacement filter to re-run. */
  const diff = (words, cls = '') => `<span class="sk-diff ${cls}" aria-hidden="true">${words.map((w, i) =>
    `<span class="sk-dw" style="--i:${i}"><span class="sk-ink">${w}</span><span class="sk-glow">${w}</span></span>`).join('')}</span>`;

  const hud = '<i class="sk-hud tl"></i><i class="sk-hud tr"></i><i class="sk-hud bl"></i><i class="sk-hud br"></i>';

  function render(t, S, { esc, pad }) {
    const W = t.workshop, nm = t.name, E = W.eras;
    const sideList = (sd) => `<div class="sk-side">
      <p class="sk-vt sk-side-h">SIDE ${esc(sd.side)} · ${esc(sd.day)} · ${esc(sd.title)}</p>
      <ol>${sd.items.map(([tm, ti, no], i) => `<li><span class="sk-vt">${pad(i + 1)}</span><time>${esc(tm)}</time><b>${esc(ti)}</b><small>${esc(no)}</small></li>`).join('')}</ol>
    </div>`;

    return `
<svg class="sk-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <filter id="sk-rough"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter>
  <filter id="sk-grainy" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="8"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>
  <filter id="sk-thermal" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="1.4"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer>
      <feFuncR type="table" tableValues=".04 .36 .88 1 1 1"/>
      <feFuncG type="table" tableValues=".06 .17 .14 .48 .83 1"/>
      <feFuncB type="table" tableValues=".42 .71 .37 0 0 .94"/>
    </feComponentTransfer>
  </filter>
</svg>
<div class="sk-grain" aria-hidden="true"></div>

<nav class="sk-nav g" id="nav" aria-label="Main">
  <div class="sk-nav-in">
    <a class="sk-logo" href="#top">${esc(nm[0])}<i>//</i>${esc(nm[1])}</a>
    <div class="sk-links" id="links"><a href="#about">About</a><a href="#modules">Modules</a><a href="#sides">Schedule</a><a href="#showcase">Showcase</a></div>
    <span class="sk-era-tag" id="era-tag" aria-live="polite">ERA I · 1997</span>
    <a class="btn sk-nav-cta" href="#register">Register</a>
  </div>
  <div class="sk-prog" aria-hidden="true"><i id="prog"></i></div>
</nav>

<!-- ================= ERA I · BEIGE ================= -->
<header class="sk-hero sk-era0 g" id="top" data-era="0">
  <div class="sk-hero-in">
    <div class="sk-hero-l">
      <p class="kick mono">${esc(W.kicker)} · ${esc(S.event.dates)}</p>
      <h1 class="sk-title"><span class="sk-sr">${esc(nm.join(' '))}</span>${diff([nm[0], nm[1], nm[0], nm[1]], 'sk-diff-hero')}</h1>
    </div>
    <div class="sk-hero-r">
      <figure class="sk-crt-wrap" id="crt">${crt('c0')}</figure>
      <p class="tag">Rebuild the <span class="sk-rot" id="rot"><s>${esc(W.rotate[0][0])}</s> → <b>${esc(W.rotate[0][1])}</b></span></p>
      <p class="pitch">${esc(W.pitch)}</p>
      <div class="count sk-count" aria-label="Time until the workshop starts">
        <div><b id="cd-d">00</b><small>DAYS</small></div><div><b id="cd-h">00</b><small>HRS</small></div>
        <div><b id="cd-m">00</b><small>MIN</small></div><div><b id="cd-s">00</b><small>SEC</small></div>
      </div>
      <div class="ctas"><a class="btn" href="#register">Claim a seat</a><a class="btn alt" href="#modules">See the modules</a></div>
    </div>
  </div>
  <ol class="sk-eras" aria-label="The three eras">${E.map((e, i) => `<li data-e="${i}"><span class="sk-vt">ERA ${esc(e.n)}</span><b>${esc(e.year)}</b><small>${esc(e.name)}</small></li>`).join('')}</ol>
</header>

<section class="sk-sec sk-era0 g sk-w" id="about" data-era="0">
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 01 · About</p><h2 class="disp sk-h">Old tools. New tricks.</h2></div><p>${esc(E[0].line)} Then everything changed. This workshop walks through the whole change in two days.</p></div>
    <div class="sk-about">${W.about.map((a, i) => `<article class="sk-card0"><span class="sk-vt">${pad(i + 1)} · ${esc(a.k)}</span><h3 class="disp">${esc(a.t)}</h3><p>${esc(a.p)}</p></article>`).join('')}</div>
    <div class="sk-stats">${W.stats.map(([v, l]) => `<div><b class="disp">${esc(v)}</b><span class="mono">${esc(l)}</span></div>`).join('')}</div>
  </div>
</section>

<section class="sk-sec sk-era0 sk-back g sk-w sk-wr" id="sides" data-era="0">
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 02 · Schedule</p><h2 class="disp sk-h">Side A / Side B</h2></div><p>Day 1 plays the old hits. Day 2 is the remix.</p></div>
    <div class="sk-sides">${W.sides.map(sideList).join('')}</div>
  </div>
</section>

<!-- ================= BEAT SWITCH 01 · beige → thermal ================= -->
<section class="sk-switch sk-sw1" data-switch="0" data-from="${esc(E[0].year)}" data-to="${esc(E[1].year)}" aria-label="Beat switch: ${esc(E[0].year)} to ${esc(E[1].year)}">
  <div class="sk-stage">
    <div class="sk-layer sk-old">${crt('c1')}<p class="sk-vt sk-cap">ERA I · ${esc(E[0].name)}</p></div>
    <div class="sk-layer sk-new">${hud}${crt('c2')}<p class="sk-mono-cap">ERA II · ${esc(E[1].name)} · <span data-temp>36.6</span>°C</p><div class="sk-scale"><i></i><small>15</small><small>40 °C</small></div></div>
    <canvas class="sk-mosh" aria-hidden="true"></canvas>
    <i class="sk-wipe" aria-hidden="true"></i>
    <div class="sk-sw-copy"><p class="mono">Beat switch 01 · datamosh</p><p class="sk-year disp" data-year>${esc(E[0].year)}</p></div>
  </div>
</section>

<!-- ================= ERA II · THERMAL ================= -->
<section class="sk-sec sk-era1 g sk-w" id="modules" data-era="1">
  <i class="sk-heat" id="heat" aria-hidden="true"></i>
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 03 · Modules</p><h2 class="disp sk-h">Six rebuilds</h2></div><p>${esc(E[1].line)} Point at a module to see what it turns into.</p></div>
    <div class="sk-mods" id="mods">${W.modules.map((m, i) => `
      <article class="sk-mod" tabindex="0" data-i="${i}">
        ${hud}
        <header><span>TGT ${pad(i + 1)}</span><span>${esc(m.who)}</span></header>
        <h3 class="disp"><span class="sk-morph" data-old="${esc(m.old)}" data-neo="${esc(m.neo)}">${esc(m.old)}</span></h3>
        <p class="sk-ft"><s>${esc(m.old)}</s> → <b>${esc(m.neo)}</b></p>
        <p>${esc(m.what)}</p>
        <footer><span>${m.hrs} HRS</span><span class="sk-temp"><i style="--h:${Math.round((m.heat - 33) / 7 * 100)}%"></i>${m.heat.toFixed(1)}°C</span></footer>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="sk-sec sk-era1 sk-monitor g sk-w sk-wr" id="monitor" data-era="1">
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 04 · Monitor</p><h2 class="disp sk-h">Live signal</h2></div><p>Keep scrolling: the face morphs from 1997 to 2026. Turn the sound on and it lip-syncs to the kick while the signal moshes on every beat.</p></div>
    <div class="sk-mon-track" id="mon-track">
      <div class="sk-mon-pin" id="mon-pin">
        <div class="sk-mon-grid">
          <figure class="sk-screen">
            ${hud}
            <canvas id="viz" aria-label="Audio visualizer"></canvas>
            ${t.media && t.media.video ? `<video id="amv" class="sk-src" muted loop playsinline preload="none" aria-hidden="true" data-src="${esc(t.media.video.src)}"></video>` : ''}
            <figcaption class="mono"><span id="viz-mode">SIGNAL · IDLE</span><span id="viz-bpm">— BPM</span></figcaption>
          </figure>
          <figure class="sk-screen sk-face-screen">
            ${hud}
            <canvas id="face" role="img" aria-label="A face morphing from pixel art to thermal image to LED matrix"></canvas>
            <figcaption class="mono"><span id="face-era">FACE · ${esc(E[0].year)} · PIXEL</span><span id="face-pct">MORPH 0%</span></figcaption>
          </figure>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ================= BEAT SWITCH 02 · thermal → signal ================= -->
<section class="sk-switch sk-sw2" data-switch="1" data-cut data-from="${esc(E[1].year)}" data-to="${esc(E[2].year)}" aria-label="Beat switch: ${esc(E[1].year)} to ${esc(E[2].year)}">
  <div class="sk-stage">
    <div class="sk-layer sk-old"><div class="sk-mc"><i class="sk-ring sk-ring-hot"></i><p class="sk-hot disp" aria-hidden="true">${esc(nm[0])}<br>${esc(nm[1])}</p></div><p class="sk-mono-cap">ERA II · ${esc(E[1].name)}</p></div>
    <div class="sk-layer sk-new"><svg class="sk-traces" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${-10} ${30 + i * 32}H${80 + i * 14}L${120 + i * 14} ${10 + i * 22}H${260 - i * 6}L${290 - i * 6} ${60 + i * 28}H410"/>`).join('')}</svg><div class="sk-mc"><i class="sk-ring sk-ring-led"></i><p class="sk-ledt disp" aria-hidden="true">${esc(nm[0])}<br>${esc(nm[1])}</p></div><p class="sk-mono-cap">ERA III · ${esc(E[2].name)}</p></div>
    <i class="sk-flash" aria-hidden="true"></i>
    <div class="sk-sw-copy"><p class="mono">Beat switch 02 · match cut</p><p class="sk-year disp" data-year>${esc(E[1].year)}</p></div>
  </div>
</section>

<!-- ================= ERA III · SIGNAL ================= -->
<section class="sk-sec sk-era2 g sk-w" id="showcase" data-era="2">
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 05 · Showcase</p><h2 class="disp sk-h">Showcase night</h2></div><p>${esc(E[2].line)} On Day 2 the floor opens and every rebuild goes on show.</p></div>
    <div class="sk-chips">${W.showcase.map((c) => `<article class="sk-chip"><span class="sk-pins" aria-hidden="true"></span><i class="sk-cglow" aria-hidden="true"></i><b class="mono">${esc(c.k)}</b><h3 class="disp">${esc(c.t)}</h3><p>${esc(c.p)}</p></article>`).join('')}</div>
  </div>
</section>

<section class="sk-sec sk-era2 g sk-w sk-wr" id="register" data-era="2">
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 06 · Register</p><h2 class="disp sk-h">Burn your pass</h2></div><p>Your pass updates as you type. Show it at check-in.</p></div>
    <div class="reg sk-reg">
      <form id="form" novalidate>
        <div class="f"><label for="r-name">Full name</label><input id="r-name" name="name" autocomplete="name" required placeholder="Aanya Rawat"></div>
        <div class="f"><label for="r-email">Email</label><input id="r-email" name="email" type="email" autocomplete="email" required placeholder="you@college.edu"></div>
        <div class="f"><label for="r-phone">Phone</label><input id="r-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91 98xxx xxxxx"></div>
        <div class="f"><label for="r-college">College</label><input id="r-college" name="college" required placeholder="Your college"></div>
        <div class="f"><label for="r-track">First module</label><select id="r-track" name="track">${W.modules.map((m, i) => `<option value="${i}">${esc(m.old)} → ${esc(m.neo)}</option>`).join('')}</select></div>
        <div class="f"><label for="r-team">Team name</label><input id="r-team" name="team" placeholder="Leave blank if solo"></div>
        <fieldset class="f full"><legend>Which days?</legend>
          <div class="seg"><label><input type="radio" name="mode" id="m-both" value="Both days" checked>Both days</label><label><input type="radio" name="mode" id="m-one" value="Day 1 only">Day 1 only</label></div>
        </fieldset>
        <label class="check full" for="r-ok"><input type="checkbox" id="r-ok" required>I agree to the code of conduct and to my name being shown at the showcase.</label>
        <p class="err full" id="err" hidden></p>
        <p class="ok full" id="ok" hidden></p>
        <button class="btn full" type="submit" id="r-submit">Burn my pass</button>
      </form>
      <aside class="sk-pass" aria-label="Pass preview">
        <div class="sk-disk" aria-hidden="true"><i></i></div>
        <div class="sk-pass-body">
          <p class="mono"><span>${esc(nm.join(' '))}</span><span id="p-id">SIC-0000</span></p>
          <h3 class="disp" id="p-name">Your name</h3>
          <dl><dt>MODULE</dt><dd id="p-track"></dd><dt>DAYS</dt><dd id="p-mode"></dd><dt>TEAM</dt><dd id="p-team"></dd><dt>COLLEGE</dt><dd id="p-college"></dd></dl>
          <div class="sk-bars" id="p-bars" aria-hidden="true"></div>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="sk-sec sk-era2 sk-faq g sk-w" id="faq" data-era="2">
  <div class="in">
    <div class="sec-head"><div><p class="kick mono">Track 07 · FAQ</p><h2 class="disp sk-h">Questions</h2></div></div>
    <div class="sk-qs">${W.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<footer class="sk-foot sk-w sk-wr g" data-era="2">
  <p class="sk-outro disp">${W.outro.map((l) => `<span>${esc(l)}</span>`).join('')}</p>
  <div class="in sk-legal">
    <span>${esc(S.org)} · ${esc(S.event.dates)} · ${esc(S.event.where)}</span>
    <span>Fan-made concept theme. Original art and copy.</span>
    <a href="#top">Back to 1997 ↑</a>
  </div>
</footer>

<div class="sk-dock" id="dock" role="group" aria-label="Soundtrack">
  <button type="button" class="sk-play" id="dock-play" aria-pressed="false" aria-label="Play soundtrack">▶</button>
  <div class="sk-dock-txt"><b id="dock-era">ERA I · 1997</b><small id="dock-info">Sound off</small></div>
  <span class="sk-lvl" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
</div>`;
  }

  /* ---------- datamosh ----------
     Block-motion smear, like a video stream that lost its keyframes: every block copies
     pixels from a displaced spot of the previous frame (P-frame drift), while a few blocks
     refresh from the target image. m = intensity 0..1, p = which image refreshes (A → B).
     The previous frame is snapshotted ONCE into a scratch canvas: drawing a GPU canvas onto
     itself would force a full-texture copy for every one of the ~2000 block copies. */
  const prevOf = new WeakMap();
  function moshStep(g, cv, A, B, p, m, t, bs) {
    const w = cv.width, h = cv.height;
    if (m < 0.02) { const src = p < 0.5 ? (A || B) : (B || A); if (src) g.drawImage(src, 0, 0, w, h); return false; }
    let pv = prevOf.get(cv);
    if (!pv) { pv = document.createElement('canvas'); prevOf.set(cv, pv); }
    if (pv.width !== w || pv.height !== h) { pv.width = w; pv.height = h; }
    const pg = pv.getContext('2d'); pg.drawImage(cv, 0, 0);
    const cols = Math.ceil(w / bs), rows = Math.ceil(h / bs), max = bs * 1.3 * m;
    const tgt = p < 0.5 ? A : B, rate = 0.012 + (1 - m) * 0.22, bleed = B && p >= 0.35 ? m * 0.05 : 0;
    for (let by = 0; by < rows; by++) {
      const y = by * bs, sy0 = Math.sin(by * 0.31 + t);
      for (let bx = 0; bx < cols; bx++) {
        const x = bx * bs;
        const dx = Math.sin(bx * 0.45 + t * 1.7 + sy0) * max;
        const dy = Math.cos(by * 0.37 - t * 1.3 + Math.sin(bx * 0.23)) * max * 0.55;
        g.drawImage(pv, Math.min(w - bs, Math.max(0, x + dx)), Math.min(h - bs, Math.max(0, y + dy)), bs, bs, x, y, bs, bs);
        const r = Math.random();
        if (tgt && r < rate) g.drawImage(tgt, x, y, bs, bs, x, y, bs, bs);
        else if (r > 1 - bleed) g.drawImage(B, Math.min(w - bs, Math.max(0, x - dx * 2)), y, bs, bs, x, y, bs, bs);
      }
    }
    if (Math.random() < m * 0.6) { /* torn scanline band */
      const yy = Math.random() * (h - bs), hh = 2 + Math.random() * bs;
      g.drawImage(pv, 0, yy, w, hh, (Math.random() - 0.5) * bs * 3 * m, yy, w, hh);
    }
    return true;
  }

  /* ---------- face morph ----------
     An original, code-drawn face (no real person). Every feature is a superellipse
     [n (squareness), rx, ry, x, y, taper]; morphing interpolates those numbers between
     the three eras, so the shape changes continuously: boxy pixel → soft thermal → sharp LED. */
  const FACE = [
    { head: [6, 30, 36, 50, 52, 0.08], eye: [8, 6, 5, 12, 45], brow: [8, 7, 1.6, 12, 36], nose: [8, 2.2, 5, 50, 56], mouth: [8, 12, 2.2, 50, 70] },
    { head: [2.2, 28, 37, 50, 52, 0.3], eye: [2, 6.5, 3.6, 12, 45], brow: [2, 8, 1.3, 12, 37], nose: [2, 3, 6, 50, 56], mouth: [2, 10, 3, 50, 69] },
    { head: [1.15, 31, 39, 50, 52, 0.38], eye: [1, 9, 2.2, 13, 45], brow: [1, 9, 0.9, 13, 38], nose: [1, 2, 7.5, 50, 56], mouth: [1, 13, 1.6, 50, 70] }
  ];
  const faceAt = (s) => {
    const i = Math.min(1, Math.floor(s)), f = Math.min(1, Math.max(0, s - i)), a = FACE[i], b = FACE[i + 1], o = {};
    for (const k in a) o[k] = a[k].map((v, j) => v + (b[k][j] - v) * f);
    return o;
  };
  const sup = (n, rx, ry, cx, cy, taper = 0, k = 40) => {
    const pts = [];
    for (let i = 0; i < k; i++) {
      const th = (i / k) * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th);
      let x = Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * rx;
      const y = Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n) * ry;
      if (y > 0) x *= 1 - taper * (y / ry);
      pts.push(cx + x, cy + y);
    }
    return pts;
  };
  function drawFace(g, F, sc, ox, oy, open, blink, fill) {
    const path = (P) => { g.beginPath(); for (let i = 0; i < P.length; i += 2) { const x = ox + P[i] * sc, y = oy + P[i + 1] * sc; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill(); };
    g.fillStyle = fill.head; path(sup(...F.head));
    g.fillStyle = fill.feat;
    const [en, erx, ery, edx, ecy] = F.eye, [bn, brx, bry, bdx, bcy] = F.brow, [mn, mrx, mry, mcx, mcy] = F.mouth;
    for (const sd of [-1, 1]) {
      path(sup(en, erx, ery * (blink ? 0.12 : 1), 50 + sd * edx, ecy, 0, 20));
      path(sup(bn, brx, bry, 50 + sd * bdx, bcy - open * 2.5, 0, 16));
    }
    path(sup(...F.nose.slice(0, 5), 0, 12));
    path(sup(mn, mrx * (1 - open * 0.15), mry * (1 + open * 3.2), mcx, mcy + open * 1.5, 0, 24));
  }

  /* ---------- sound ---------- */
  const PAT = [
    /* era I: dusty boom-bap */
    { bpm: 88, swing: 0.16, lp: 3200, crackle: true, kick: [0, 7, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], ohat: [], bass: [], bleep: [] },
    /* era II: half-time trap with 808s */
    { bpm: 150, swing: 0, lp: 16000, crackle: false, kick: [0, 6, 10], snare: [8], hat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], ohat: [], roll: [14, 15],
      bass: [[0, 41.2, 0.9], [6, 41.2, 0.5], [10, 49, 0.7]], bleep: [] },
    /* era III: bright four-on-the-floor */
    { bpm: 124, swing: 0, lp: 18000, crackle: false, kick: [0, 4, 8, 12], clap: [4, 12], hat: [], ohat: [2, 6, 10, 14], bass: [[0, 41.2, 0.2], [8, 55, 0.2]],
      bleep: [[0, 329.6], [3, 392], [6, 440], [8, 493.9], [11, 587.3], [14, 440]] }
  ];

  function mount(t, S, helpers) {
    const { $, pad, store, device, haptic } = helpers;
    const W = t.workshop, E = W.eras, M = t.media || {};
    const app = $('app');
    const offs = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };
    const timers = [];
    const every = (fn, ms) => timers.push(setInterval(fn, ms));
    const reduce = device.reduce;

    /* ---------- text scramble (old word → new word) ---------- */
    const CH = '!<>-_\\/[]{}=+*^?#01░▒▓';
    const scramble = (el, to, dur = 520) => {
      if (reduce) { el.textContent = to; return; }
      const from = el.textContent, len = Math.max(from.length, to.length), t0 = performance.now();
      el._sc = (el._sc || 0) + 1; const id = el._sc;
      const f = (now) => {
        if (el._sc !== id) return;
        const p = Math.min(1, (now - t0) / dur), keep = Math.floor(p * len);
        let s = '';
        for (let i = 0; i < len; i++) s += i < keep ? (to[i] || '') : (to[i] === ' ' ? ' ' : CH[(Math.random() * CH.length) | 0]);
        el.textContent = s;
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };

    /* ---------- era tracking + beat switches ---------- */
    let era = 0, ticking = false;
    const eraEls = [...app.querySelectorAll('[data-era]')];
    const switches = [...app.querySelectorAll('.sk-switch')];
    const eraTag = $('era-tag'), dockEra = $('dock-era'), prog = $('prog');
    /* section wipes run on CSS scroll timelines where supported (off the main thread);
       elsewhere this loop feeds them --in */
    const nativeWipe = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
    const wipes = nativeWipe || reduce ? [] : [...app.querySelectorAll('.sk-w')];
    const label = (i) => `ERA ${E[i].n} · ${E[i].year}`;
    const setEra = (i) => {
      if (i === era) return;
      era = i;
      app.dataset.era = i;
      scramble(eraTag, label(i)); scramble(dockEra, label(i));
      app.querySelectorAll('.sk-eras li').forEach((li) => li.classList.toggle('on', +li.dataset.e === i));
      haptic([12, 30, 12]);
      audio.era(i);
    };
    const setText = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };
    const swParts = switches.map((sw) => ({ sw, year: sw.querySelector('[data-year]'), temp: sw.querySelector('[data-temp]'), a: +sw.dataset.from, b: +sw.dataset.to,
      pEls: [...sw.querySelectorAll('.sk-new, .sk-old .sk-crt, .sk-wipe, .sk-mc, .sk-traces path')] /* the readers of --p */ }));
    /* one pass of reads, then one pass of writes: mixing them forces a full-page layout per read */
    const onScroll = () => {
      ticking = false;
      const vh = innerHeight, mid = vh * 0.5;
      /* --- read --- */
      const eraTops = eraEls.map((el) => el.getBoundingClientRect().top);
      const swRects = switches.map((sw) => sw.getBoundingClientRect());
      const wipeTops = wipes.map((w) => w.getBoundingClientRect().top);
      const monTop = monTrack ? monTrack.getBoundingClientRect().top : 0;
      const max = document.documentElement.scrollHeight - vh;
      /* --- compute + write --- */
      let e = 0;
      eraTops.forEach((top, k) => { if (top < mid) e = +eraEls[k].dataset.era; });
      swParts.forEach((o, k) => {
        const r = swRects[k], sw = o.sw;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        if (Math.abs((sw._p ?? -1) - p) > 0.002) {
          sw._p = p;
          const pv = p.toFixed(4); o.pEls.forEach((el) => el.style.setProperty('--p', pv));
          setText(o.year, String(Math.round(o.a + (o.b - o.a) * p)));
          if (o.temp) setText(o.temp, (20 + p * 16.6).toFixed(1));
        }
        if (r.top < mid && r.bottom > mid) e = p < 0.5 ? k : k + 1;
        if (sw.hasAttribute('data-cut')) { /* match cut: one hard cut at the middle */
          const c = p >= 0.5;
          if (c !== sw._cut) {
            const first = sw._cut === undefined;
            sw._cut = c; sw.classList.toggle('cut', c);
            if (!first && !reduce) { sw.classList.remove('flash'); requestAnimationFrame(() => sw.classList.add('flash')); onKick(1); haptic(18); }
          }
        }
        if (k === 0 && mosh1) mosh1.poke();
      });
      wipes.forEach((w, k) => {
        const top = wipeTops[k];
        if (top > vh || (w._in === 1 && top < 0)) return;
        const v = Math.round(Math.min(1, Math.max(0, (vh - top) / (vh * 0.7))) * 500) / 500;
        if (v !== w._in) { w._in = v; w.style.setProperty('--in', v); }
      });
      if (monTrack) {
        const q = Math.min(1, Math.max(0, (monPinTop - monTop) / monSpan));
        if (Math.abs(q * 2 - faceS) > 0.001) { faceS = q * 2; faceLabel(); }
      }
      setEra(e);
      prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
    on(window, 'scroll', req, { passive: true });
    on(window, 'resize', req);

    /* ---------- beat pulse ---------- */
    let kick = 0, kickRaf = 0, lastKickSet = -1;
    /* the elements that read --kick (it doesn't inherit, see styles.css) */
    const kickEls = [...app.querySelectorAll('.sk-logo i, .sk-diff, .sk-glow, .sk-pglow, .sk-hud, .sk-ledt, .sk-ring-led, .sk-cglow, .sk-disk, .sk-play')];
    const pulse = () => {
      kick *= 0.86;
      if (kick < 0.02) kick = 0;
      const v = Math.round(kick * 50) / 50;   /* 2% steps: fewer style writes */
      if (v !== lastKickSet) { kickEls.forEach((el) => el.style.setProperty('--kick', v)); lastKickSet = v; }
      kickRaf = kick ? requestAnimationFrame(pulse) : 0;
    };
    let vmosh = 0;
    const onKick = (strength = 1) => {
      if (reduce) return;
      vmosh = Math.max(vmosh, strength * 0.9);
      kick = Math.min(1, Math.max(kick, strength));
      if (!kickRaf) kickRaf = requestAnimationFrame(pulse);
    };
    /* silent clock: keeps the page moving to the era's tempo when no sound plays */
    let clock = 0;
    const silentClock = () => {
      clearTimeout(clock);
      if (audio.on() || reduce || document.hidden || device.touch || device.lite) return;
      onKick(0.55);
      clock = setTimeout(silentClock, 60000 / PAT[era].bpm);
    };

    /* ---------- audio engine ---------- */
    const audio = (() => {
      let ctx = null, master, filter, analyser, noise, crackleSrc, crackleGain;
      let mode = null, playing = false, starting = false, fileOk = null, el = null, elNode = null; /* mode: synth | file (Web Audio) | basic (plain <audio>, no Web Audio) */
      let schedTimer = 0, nextTime = 0, step = 0, bar = 0, patEra = 0, pendingEra = null, pauseUntil = 0;
      let monRaf = 0, avg = 0, lastHit = 0, tape = 0, frame = 0, drewIdle = false;
      const freq = new Uint8Array(512);

      /* the file is only probed (metadata), never downloaded until someone presses play */
      if (M.track && !device.saveData) {
        el = new Audio(); el.preload = 'metadata'; el.loop = false; el.crossOrigin = 'anonymous';
        el.preservesPitch = false; el.mozPreservesPitch = false; el.webkitPreservesPitch = false;
        el.addEventListener('loadedmetadata', () => { fileOk = true; info(); });
        el.addEventListener('error', () => { fileOk = false; if (mode === 'file') { stop(); start(); } info(); });
        el.src = M.track;
      } else fileOk = false;

      const ensure = () => {
        if (ctx) return ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return Promise.reject(new Error('no audio'));
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = 0;
        filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 18000;
        analyser = ctx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.6;
        master.connect(filter); filter.connect(analyser); analyser.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        return ctx.resume();
      };

      /* --- synth voices (all original, generated on the fly) --- */
      const env = (g, t0, a, peak, dec) => { g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + dec); };
      const noiseHit = (t0, type, f, q, peak, dec) => {
        const s = ctx.createBufferSource(); s.buffer = noise;
        const bq = ctx.createBiquadFilter(); bq.type = type; bq.frequency.value = f; bq.Q.value = q;
        const g = ctx.createGain(); env(g, t0, 0.002, peak, dec);
        s.connect(bq); bq.connect(g); g.connect(master); s.start(t0, Math.random() * 0.5); s.stop(t0 + dec + 0.05);
      };
      const kickV = (t0, long) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(160, t0); o.frequency.exponentialRampToValueAtTime(44, t0 + 0.11);
        env(g, t0, 0.003, 0.95, long ? 0.6 : 0.32);
        o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.9);
      };
      const bassV = (t0, f, dur) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), sh = ctx.createWaveShaper();
        const c = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; c[i] = Math.tanh(x * 2.2); } sh.curve = c;
        o.type = 'sine'; o.frequency.setValueAtTime(f * 1.5, t0); o.frequency.exponentialRampToValueAtTime(f, t0 + 0.06);
        env(g, t0, 0.005, 0.55, dur);
        o.connect(sh); sh.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.1);
      };
      const bleepV = (t0, f) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), bq = ctx.createBiquadFilter();
        o.type = 'square'; o.frequency.value = f; bq.type = 'lowpass'; bq.frequency.value = 2400;
        env(g, t0, 0.004, 0.07, 0.14);
        o.connect(bq); bq.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.2);
      };
      const tapeV = (t0) => { /* the "tape stop" between eras */
        const o = ctx.createOscillator(), g = ctx.createGain(), bq = ctx.createBiquadFilter();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t0); o.frequency.exponentialRampToValueAtTime(28, t0 + 0.45);
        bq.type = 'lowpass'; bq.frequency.setValueAtTime(3000, t0); bq.frequency.exponentialRampToValueAtTime(120, t0 + 0.45);
        env(g, t0, 0.01, 0.25, 0.45);
        o.connect(bq); bq.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.55);
      };
      const crackle = (want) => {
        if (want && !crackleSrc) {
          const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() < 0.0009 ? (Math.random() * 2 - 1) : (Math.random() * 2 - 1) * 0.012;
          crackleSrc = ctx.createBufferSource(); crackleSrc.buffer = b; crackleSrc.loop = true;
          crackleGain = ctx.createGain(); crackleGain.gain.value = 0.5;
          crackleSrc.connect(crackleGain); crackleGain.connect(master); crackleSrc.start();
        } else if (!want && crackleSrc) { crackleSrc.stop(); crackleSrc.disconnect(); crackleSrc = null; }
      };
      const applyPat = (P) => { filter.frequency.setTargetAtTime(P.lp, ctx.currentTime, 0.08); crackle(P.crackle); };

      const playStep = (s, t0, P) => {
        const has = (a) => a && a.indexOf(s) >= 0;
        if (has(P.kick)) { kickV(t0, P.bass.length > 0 && patEra === 1); visualAt(t0, 1); }
        if (has(P.snare)) { noiseHit(t0, 'bandpass', 1800, 0.8, 0.5, 0.17); visualAt(t0, 0.6); }
        if (has(P.clap)) { [0, 0.012, 0.024].forEach((d) => noiseHit(t0 + d, 'bandpass', 1300, 1.2, 0.35, 0.09)); visualAt(t0, 0.5); }
        if (has(P.hat)) noiseHit(t0, 'highpass', 7600, 0.7, s % 4 === 0 ? 0.14 : 0.08, 0.04);
        if (P.roll && bar % 2 === 1 && has(P.roll)) { const h = 60 / P.bpm / 8; noiseHit(t0 + h, 'highpass', 7600, 0.7, 0.07, 0.03); }
        if (has(P.ohat)) noiseHit(t0, 'highpass', 6500, 0.7, 0.12, 0.22);
        P.bass.forEach(([st, f, d]) => { if (st === s) bassV(t0, f, d); });
        P.bleep.forEach(([st, f]) => { if (st === s) bleepV(t0, f * (bar % 4 === 3 ? 1.335 : 1)); });
      };
      const visualAt = (t0, s) => { const ms = Math.max(0, (t0 - ctx.currentTime) * 1000); setTimeout(() => playing && onKick(s), ms); };

      const schedule = () => {
        while (nextTime < ctx.currentTime + 0.12) {
          if (pendingEra !== null) {
            if (nextTime < pauseUntil) { nextTime = pauseUntil; }
            patEra = pendingEra; pendingEra = null; step = 0; bar = 0; applyPat(PAT[patEra]);
          }
          const P = PAT[patEra], spb = 60 / P.bpm / 4;
          const sw = step % 2 ? spb * P.swing : 0;
          playStep(step, nextTime + sw, P);
          nextTime += spb;
          step = (step + 1) % 16; if (!step) bar++;
        }
      };

      /* --- file mode: loop the era's segment, tape-stop on switches --- */
      const seg = (i) => (M.cues && M.cues[i]) || null;
      const fileTick = () => {
        if (!playing || (mode !== 'file' && mode !== 'basic')) return;
        const sg = seg(era);
        if (!tape && sg && sg.end && el.currentTime >= sg.end - 0.04) el.currentTime = sg.start;
        if (!tape && el.ended) { el.currentTime = sg ? sg.start : 0; el.play().catch(() => {}); }
      };
      const tapeTo = (i) => {
        const sg = seg(i); if (!sg) return;
        cancelAnimationFrame(tape);
        if (reduce) { el.currentTime = sg.start; return; }
        const t0 = performance.now(), dur = 420;
        const f = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          el.playbackRate = Math.max(0.25, 1 - 0.75 * p * p);
          if (p < 1) { tape = requestAnimationFrame(f); return; }
          tape = 0; el.currentTime = sg.start; el.playbackRate = 1;
        };
        tape = requestAnimationFrame(f);
      };

      /* --- monitor loop: levels, kick detection (file mode), visualizer --- */
      const lvl = [...app.querySelectorAll('.sk-lvl i')];
      const cvs = $('viz'), c2 = cvs && cvs.getContext('2d');
      const amv = $('amv'), vframe = amv ? document.createElement('canvas') : null;
      let vizVisible = false, VW = 0, VH = 0;
      const measureViz = () => { if (cvs) { VW = cvs.clientWidth; VH = cvs.clientHeight; } }; /* cached: reading size every frame forces layout */
      on(window, 'resize', measureViz);
      if (cvs && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => {
          vizVisible = e.isIntersecting; if (vizVisible) measureViz();
          if (amv) { if (vizVisible) { if (!amv.src) amv.src = amv.dataset.src; amv.play().catch(() => {}); } else amv.pause(); }
          if (vizVisible) startMon();
        }));
        io.observe(cvs); offs.push(() => io.disconnect());
      }
      /* your clip, cover-fitted into the frame buffer */
      const drawVideo = () => {
        const w = cvs.width, h = cvs.height, vw = amv.videoWidth, vh = amv.videoHeight;
        if (vframe.width !== w) { vframe.width = w; vframe.height = h; }
        const k = Math.max(w / vw, h / vh), dw = vw * k, dh = vh * k;
        vframe.getContext('2d').drawImage(amv, (w - dw) / 2, (h - dh) / 2, dw, dh);
      };
      const COLORS = [['#2A0F1F', '#FF5A36', '#E9E2D0'], ['#0A0F6B', '#FF7A00', '#FFD400'], ['#04101F', '#2AB7FF', '#D9B26A']];
      const draw = (now) => {
        if (!c2) return;
        const vid = amv && amv.readyState >= 2 && amv.videoWidth;
        const dpr = vid ? 0.5 : Math.min(device.mobile ? 1.5 : 2, devicePixelRatio || 1), w = VW || cvs.clientWidth, h = VH || cvs.clientHeight;
        if (cvs.width !== Math.round(w * dpr)) { cvs.width = Math.round(w * dpr); cvs.height = Math.round(h * dpr); }
        const bs = Math.max(8, Math.round(cvs.width / 48));
        if (vid) { /* clip mode: only some blocks refresh while a kick's mosh decays */
          drawVideo(); c2.setTransform(1, 0, 0, 1, 0, 0);
          moshStep(c2, cvs, vframe, vframe, 1, vmosh, now / 1000, bs); vmosh *= 0.9;
          return;
        }
        c2.setTransform(dpr, 0, 0, dpr, 0, 0);
        const [bg, a, b] = COLORS[era];
        c2.fillStyle = bg; c2.globalAlpha = 0.35; c2.fillRect(0, 0, w, h); c2.globalAlpha = 1;
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.22, n = device.mobile ? 56 : 96;
        for (let i = 0; i < n; i++) {
          const v = playing ? freq[Math.floor(i * 2.2) + 1] / 255 : 0.15 + 0.1 * Math.sin(now / 600 + i * 0.4);
          const ang = (i / n) * Math.PI * 2 + now / 9000, len = R * 0.15 + v * R * 1.1;
          c2.strokeStyle = i % 3 ? a : b; c2.lineWidth = Math.max(2, (Math.PI * 2 * R) / n - 2);
          c2.beginPath(); c2.moveTo(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R); c2.lineTo(cx + Math.cos(ang) * (R + len), cy + Math.sin(ang) * (R + len)); c2.stroke();
        }
        c2.fillStyle = b; c2.beginPath(); c2.arc(cx, cy, R * (0.55 + kick * 0.25), 0, Math.PI * 2); c2.fill();
        c2.fillStyle = bg; c2.beginPath(); c2.arc(cx, cy, R * 0.16, 0, Math.PI * 2); c2.fill();
        if (vmosh > 0.02) { c2.setTransform(1, 0, 0, 1, 0, 0); moshStep(c2, cvs, null, null, 1, vmosh, now / 1000, bs); }
        vmosh *= 0.9;
      };
      const mon = (now) => {
        monRaf = 0;
        if (playing && analyser) {
          analyser.getByteFrequencyData(freq);
          const e = (freq[1] + freq[2] + freq[3]) / 3;
          avg = avg * 0.94 + e * 0.06;
          if (mode === 'file' && e > avg * 1.3 && e > 110 && now - lastHit > 230) { lastHit = now; onKick(Math.min(1, e / 220)); }
          lvl.forEach((l, i) => { l.style.transform = `scaleY(${Math.max(0.12, freq[2 + i * 18] / 255)})`; });
        }
        if (playing && el && (mode === 'file' || mode === 'basic')) { fileTick(); setText($('dock-info'), `Track · ${fmt(el.currentTime)}`); }
        if (vizVisible && !reduce && (playing || (!device.mobile && (frame++ % 3 === 0)) || !drewIdle)) { drewIdle = true; draw(now); }
        if (playing || (vizVisible && !reduce)) monRaf = requestAnimationFrame(mon);
      };
      const startMon = () => { if (!monRaf) monRaf = requestAnimationFrame(mon); };
      const fmt = (s) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}.${Math.floor((s % 1) * 10)}`;

      const info = () => {
        const d = $('dock-info'), b = $('dock-play'), vm = $('viz-mode'), vb = $('viz-bpm');
        if (!d) return;
        if (!playing) d.textContent = unsupported ? 'No audio here' : 'Sound off';
        else if (mode === 'synth') d.textContent = `Beat · ${PAT[era].bpm} BPM`;
        b.textContent = playing ? '❚❚' : '▶';
        b.setAttribute('aria-pressed', String(playing));
        b.setAttribute('aria-label', playing ? 'Pause soundtrack' : 'Play soundtrack');
        app.classList.toggle('sk-playing', playing);
        if (vm) vm.textContent = playing ? `SIGNAL · ${mode === 'file' ? 'TRACK' : 'SYNTH'}` : 'SIGNAL · IDLE';
        if (vb) vb.textContent = playing && mode === 'synth' ? `${PAT[era].bpm} BPM` : mode === 'file' && playing ? 'TRACK' : '— BPM';
        helpers.onAudio && helpers.onAudio();
      };

      let unsupported = false;
      const fade = (to, sec) => { const g = master.gain, n = ctx.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(g.value, n); g.linearRampToValueAtTime(to, n + sec); };

      const startSynth = () => {
        mode = 'synth'; patEra = era; pendingEra = null; step = 0; bar = 0;
        applyPat(PAT[patEra]); nextTime = ctx.currentTime + 0.08;
        clearInterval(schedTimer); schedTimer = setInterval(schedule, 25);
        fade(0.8, 0.6);
      };
      const startFile = () => {
        if (!elNode) { elNode = ctx.createMediaElementSource(el); elNode.connect(master); }
        el.preload = 'auto';
        const sg = seg(era); if (sg && (el.currentTime < sg.start || (sg.end && el.currentTime >= sg.end))) el.currentTime = sg.start;
        mode = 'file'; crackle(false); filter.frequency.setTargetAtTime(18000, ctx.currentTime, 0.05);
        return el.play().then(() => fade(M.volume || 0.85, 1.2));
      };

      const start = () => {
        if (starting || playing) return Promise.resolve(); /* a tap fires pointerdown + touchend + click */
        starting = true;
        return ensure().then(() => {
          playing = true;
          if (fileOk === false || !el) { startSynth(); return; }
          return startFile().catch(() => { fileOk = false; startSynth(); });
        }).catch(() => { /* no Web Audio: still play the file through a plain <audio> element */
          if (!el || fileOk === false) { unsupported = true; playing = false; return; }
          mode = 'basic'; el.preload = 'auto'; el.volume = M.volume || 0.85;
          const sg = seg(era); if (sg) el.currentTime = sg.start;
          return el.play().then(() => { playing = true; }, () => { playing = false; });
        }).then(() => { starting = false; info(); if (playing) { startMon(); clearTimeout(clock); } else silentClock(); });
      };

      const stop = () => {
        playing = false;
        clearInterval(schedTimer); schedTimer = 0;
        if (ctx && master) { fade(0, 0.25); crackle(false); }
        if (el && !el.paused) setTimeout(() => { if (!playing) el.pause(); }, 260);
        mode = null; info(); silentClock();
      };

      return {
        on: () => playing,
        toggle: () => { if (playing) { store.set('ev-sound', '0'); stop(); } else { store.set('ev-sound', '1'); start(); } },
        start, stop,
        running: () => !ctx || ctx.state === 'running',
        resume: () => { if (ctx) ctx.resume().catch(() => {}); },
        era: (i) => {
          if (!playing) { info(); silentClock(); return; }
          if (mode === 'synth') { tapeV(ctx.currentTime); pendingEra = i; pauseUntil = ctx.currentTime + 0.5; }
          else if (mode === 'file' || mode === 'basic') tapeTo(i);
          setTimeout(info, 520);
        },
        kill: () => {
          playing = false; clearInterval(schedTimer); cancelAnimationFrame(monRaf); cancelAnimationFrame(tape);
          if (el) { el.pause(); el.removeAttribute('src'); el.load(); }
          if (ctx) ctx.close().catch(() => {});
        }
      };
    })();

    helpers.audio = { on: audio.on, toggle: audio.toggle };

    /* ---------- beat switch 01: datamosh beige → thermal ---------- */
    const mosh1 = (() => {
      const sw = app.querySelector('.sk-sw1'), stage = sw.querySelector('.sk-stage'), cv = sw.querySelector('.sk-mosh');
      const g = cv && cv.getContext && cv.getContext('2d', { alpha: false });
      if (!g || reduce) return null;
      const scale = device.mobile ? 0.4 : 0.5;
      const svgImg = (markup) => new Promise((res, rej) => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = rej; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup); });
      const thermal = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="430" viewBox="0 0 400 430"><defs><filter id="t" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="table" tableValues=".04 .36 .88 1 1 1"/><feFuncG type="table" tableValues=".06 .17 .14 .48 .83 1"/><feFuncB type="table" tableValues=".42 .71 .37 0 0 .94"/></feComponentTransfer></filter></defs><g filter="url(#t)">${crt('m1')}</g></svg>`;
      let IA, IB, A, B, ready = false, raf = 0, t = 0, visible = false, lastP = -1;
      const frame = (hot) => {
        const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
        const q = c.getContext('2d'), W = c.width, H = c.height;
        if (hot) { const gr = q.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, Math.max(W, H) * 0.65); gr.addColorStop(0, '#2A1A8C'); gr.addColorStop(1, '#07083A'); q.fillStyle = gr; } else q.fillStyle = '#E9E2D0';
        q.fillRect(0, 0, W, H);
        const cw = Math.min(innerHeight * 0.62, innerWidth * 0.78) * scale, ch = cw * 430 / 400;
        q.drawImage(hot ? IB : IA, (W - cw) / 2, (H - ch) / 2, cw, ch);
        return c;
      };
      const size = () => {
        if (!ready) return;
        cv.width = Math.max(64, Math.round(stage.clientWidth * scale)); cv.height = Math.max(64, Math.round(stage.clientHeight * scale));
        A = frame(false); B = frame(true); lastP = -1; poke();
      };
      const loop = () => {
        raf = 0; if (!visible) return;
        const p = +sw._p || 0, m = Math.min(1, Math.pow(Math.sin(Math.PI * p), 0.8) + kick * 0.35);
        t += 0.016;
        const busy = moshStep(g, cv, A, B, p, m, t, Math.max(6, Math.round(cv.width / 60)));
        if (busy || p !== lastP) { lastP = p; raf = requestAnimationFrame(loop); }
      };
      const poke = () => { if (!raf && ready && visible) raf = requestAnimationFrame(loop); };
      Promise.all([svgImg(crt('m0')), svgImg(thermal)]).then(([a, b]) => {
        IA = a; IB = b; ready = true; stage.classList.add('sk-moshing'); size();
      }).catch(() => {});
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; poke(); }));
        io.observe(stage); offs.push(() => io.disconnect());
      } else visible = true;
      let rt = 0; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(size, 160); });
      offs.push(() => { cancelAnimationFrame(raf); clearTimeout(rt); });
      return { poke };
    })();

    /* ---------- monitor: face morph scrubbed by scroll, lip-synced to the kick ---------- */
    const monTrack = $('mon-track'), monPin = $('mon-pin'), faceCv = $('face');
    let monSpan = 1, monPinTop = 84, faceS = 0;
    const measureMon = () => { monPinTop = parseFloat(getComputedStyle(monPin).top) || 84; monSpan = Math.max(1, monTrack.offsetHeight - monPin.offsetHeight); };
    const STYLE = ['PIXEL', 'THERMAL', 'LED'];
    const faceLabel = () => {
      const r = Math.round(faceS);
      setText($('face-era'), `FACE · ${E[r].year} · ${STYLE[r]}`);
      setText($('face-pct'), `MORPH ${Math.round(faceS * 50)}%`);
    };
    (() => {
      const fg = faceCv.getContext && faceCv.getContext('2d', { alpha: false });
      if (!fg) return;
      const mk = () => document.createElement('canvas');
      const frames = [mk(), mk()], small = mk();
      const sq = small.getContext('2d', { willReadFrequently: true });
      let FW = 0, FH = 0, raf = 0, visible = false, ft = 0, fcount = 0, blinkUntil = 0, nextBlink = 2500, sig = '';
      const size = () => {
        const k = device.mobile ? 1 : 0.85;
        FW = Math.max(80, Math.round(faceCv.clientWidth * k)); FH = Math.max(80, Math.round(faceCv.clientHeight * k));
        faceCv.width = FW; faceCv.height = FH; frames.forEach((c) => { c.width = FW; c.height = FH; });
      };
      const TH = [[0, '#FFFFF0'], [0.18, '#FFD400'], [0.38, '#FF7A00'], [0.62, '#E0245E'], [0.85, '#5B2BB5'], [1, '#2A1A8C']];
      const render = (idx, out, F, open, blink) => {
        const g = out.getContext('2d'), S = Math.min(FW, FH) * 0.92;
        const cell = S / [30, 46, 36][idx], sw = Math.ceil(FW / cell), sh = Math.ceil(FH / cell);
        if (small.width !== sw || small.height !== sh) { small.width = sw; small.height = sh; }
        const sc = S / 100 / cell, ox = (FW - S) / 2 / cell, oy = (FH - S) / 2 / cell;
        sq.clearRect(0, 0, sw, sh);
        if (idx === 0) { /* 1997: chunky pixels */
          sq.fillStyle = '#E9E2D0'; sq.fillRect(0, 0, sw, sh);
          drawFace(sq, F, sc, ox, oy, open, blink, { head: '#FF5A36', feat: '#2A0F1F' });
          g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, sw * cell, sh * cell);
          g.fillStyle = 'rgba(42,15,31,.09)'; for (let y = 0; y < FH; y += 4) g.fillRect(0, y, FW, 1);
        } else if (idx === 1) { /* 2009: heat map, softened by upscaling a small render */
          sq.fillStyle = '#07083A'; sq.fillRect(0, 0, sw, sh);
          const cx = ox + 50 * sc, cy = oy + 48 * sc, gr = sq.createRadialGradient(cx, cy, 0, cx, cy, 44 * sc);
          TH.forEach(([o, c]) => gr.addColorStop(o, c));
          drawFace(sq, F, sc, ox, oy, open, blink, { head: gr, feat: 'rgba(43,26,140,.85)' });
          g.imageSmoothingEnabled = true; g.drawImage(small, 0, 0, sw * cell, sh * cell);
        } else { /* 2026: LED dot matrix */
          drawFace(sq, F, sc, ox, oy, open, blink, { head: '#fff', feat: '#000' });
          const d = sq.getImageData(0, 0, sw, sh).data;
          g.fillStyle = '#04101F'; g.fillRect(0, 0, FW, FH);
          for (const [rad, col] of [[0.62, 'rgba(42,183,255,.2)'], [0.34, '#2AB7FF']]) {
            g.fillStyle = col; g.beginPath();
            for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
              const i = (y * sw + x) * 4;
              if (d[i + 3] > 120 && d[i] > 120) { const px = (x + 0.5) * cell, py = (y + 0.5) * cell; g.moveTo(px + cell * rad, py); g.arc(px, py, cell * rad, 0, 6.2832); }
            }
            g.fill();
          }
        }
      };
      const loop = (now) => {
        raf = 0; if (!visible || !FW) return;
        raf = requestAnimationFrame(loop);
        if (device.mobile && (fcount++ & 1)) return; /* 30 fps on phones */
        ft += 0.033;
        if (now > nextBlink) { blinkUntil = now + 130; nextBlink = now + 2500 + Math.random() * 3000; }
        const blink = now < blinkUntil, open = Math.round(kick * 20) / 20;
        const F = faceAt(faceS), i = Math.min(1, Math.floor(faceS)), f = faceS - i;
        const band = Math.min(1, Math.max(0, (f - 0.2) / 0.6)), m = reduce ? 0 : Math.pow(Math.sin(Math.PI * band), 0.9);
        const key = faceS.toFixed(3) + open + blink;
        if (m < 0.02 && key === sig) return; /* nothing changed: skip the frame */
        sig = key;
        if (m < 0.02) { render(f < 0.5 ? i : i + 1, frames[0], F, open, blink); fg.drawImage(frames[0], 0, 0); }
        else { render(i, frames[0], F, open, blink); render(i + 1, frames[1], F, open, blink); moshStep(fg, faceCv, frames[0], frames[1], band, m, ft, Math.max(6, Math.round(FW / 40))); }
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) { if (!FW) size(); if (!raf) raf = requestAnimationFrame(loop); } }));
        io.observe(faceCv); offs.push(() => io.disconnect());
      }
      let rt = 0; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); measureMon(); }, 160); });
      offs.push(() => { cancelAnimationFrame(raf); clearTimeout(rt); });
    })();
    measureMon();
    on($('dock-play'), 'click', () => { haptic(10); audio.toggle(); });

    /* the gate's Enter click (or any first gesture after choosing sound) starts the soundtrack */
    const GEST = ['pointerdown', 'touchend', 'click', 'keydown'];
    const unbind = () => GEST.forEach((ev) => document.removeEventListener(ev, gesture, true));
    const gesture = (e) => {
      if (e.target.closest && e.target.closest('#dock, #tbar')) return;
      if (store.get('ev-sound') !== '1') { unbind(); return; }
      if (!audio.on()) audio.start();
      else if (audio.running()) unbind();
      else audio.resume(); /* iOS: a later touchend/click may be what actually unlocks it */
    };
    GEST.forEach((ev) => document.addEventListener(ev, gesture, true));
    offs.push(() => GEST.forEach((ev) => document.removeEventListener(ev, gesture, true)));

    /* ---------- section titles: old pixel font → new chunky font ---------- */
    if ('IntersectionObserver' in window && !reduce) {
      const hio = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        hio.unobserve(e.target);
        const h = e.target, final = h.textContent;
        h.classList.add('sk-h-old');
        h.classList.add('sk-h-mosh');
        setTimeout(() => { scramble(h, final, 640); setTimeout(() => h.classList.remove('sk-h-old'), 320); }, 180);
        setTimeout(() => h.classList.remove('sk-h-mosh'), 900);
      }), { rootMargin: '0px 0px -25% 0px' });
      app.querySelectorAll('.sk-h').forEach((h) => hio.observe(h));
      offs.push(() => hio.disconnect());
    }

    /* ---------- hero: rotating "old → new" line ---------- */
    let ri = 0;
    const rot = $('rot');
    if (!reduce) every(() => {
      if (document.hidden) return;
      ri = (ri + 1) % W.rotate.length;
      scramble(rot.querySelector('s'), W.rotate[ri][0], 420);
      const b = rot.querySelector('b');
      b.classList.remove('sk-tmosh'); void b.offsetWidth; b.classList.add('sk-tmosh');
      setTimeout(() => scramble(b, W.rotate[ri][1], 520), 180);
    }, 2600);

    /* ---------- modules: thermal spot follows the pointer, title morphs old → new ---------- */
    const mods = $('mods'), heat = $('heat');
    on(mods, 'pointermove', (e) => {
      const c = e.target.closest('.sk-mod'); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
    const morph = (c, toNew) => { const m = c.querySelector('.sk-morph'); scramble(m, toNew ? m.dataset.neo : m.dataset.old); c.classList.toggle('hot', toNew); };
    mods.querySelectorAll('.sk-mod').forEach((c) => {
      on(c, 'pointerenter', () => morph(c, true)); on(c, 'pointerleave', () => morph(c, false));
      on(c, 'focus', () => morph(c, true)); on(c, 'blur', () => morph(c, false));
      on(c, 'click', () => { $('r-track').value = c.dataset.i; updatePass(); if (device.touch) morph(c, !c.classList.contains('hot')); });
    });
    const sec1 = $('modules');
    if (!device.touch) on(sec1, 'pointermove', (e) => {
      const r = sec1.getBoundingClientRect();
      heat.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
    });

    /* ---------- registration (same JSON payload as the other layouts) ---------- */
    const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
    const updatePass = () => {
      const name = $('r-name').value.trim(), email = $('r-email').value.trim(), i = +$('r-track').value, m = W.modules[i];
      $('p-name').textContent = name || 'Your name';
      $('p-track').textContent = `${m.old} → ${m.neo}`;
      $('p-mode').textContent = document.querySelector('input[name=mode]:checked').value;
      $('p-team').textContent = $('r-team').value.trim() || 'Solo';
      $('p-college').textContent = $('r-college').value.trim() || '—';
      const h = hash(name + '|' + email);
      $('p-id').textContent = 'SIC-' + String(h % 10000).padStart(4, '0');
      let x = h || 7, bars = '';
      for (let k = 0; k < 40; k++) { x = Math.imul(x ^ (x >>> 13), 2654435761) >>> 0; bars += `<i style="width:${1 + (x % 3)}px"></i>`; }
      $('p-bars').innerHTML = bars;
    };
    const submit = async (e) => {
      e.preventDefault();
      const err = $('err'), ok = $('ok'), btn = $('r-submit');
      ok.hidden = true;
      const miss = [];
      if (!$('r-name').value.trim()) miss.push('name');
      if (!/^\S+@\S+\.\S+$/.test($('r-email').value)) miss.push('a valid email');
      if (!$('r-college').value.trim()) miss.push('college');
      if (!$('r-ok').checked) miss.push('agreement to the code of conduct');
      if (miss.length) { err.textContent = 'Add your ' + miss.join(', ') + ' to burn the pass.'; err.hidden = false; return; }
      err.hidden = true;
      const m = W.modules[+$('r-track').value];
      const data = {
        passId: $('p-id').textContent, name: $('r-name').value.trim(), email: $('r-email').value.trim(), phone: $('r-phone').value.trim(),
        college: $('r-college').value.trim(), track: `${m.old} → ${m.neo}`, team: $('r-team').value.trim(),
        mode: document.querySelector('input[name=mode]:checked').value, theme: t.id, submittedAt: new Date().toISOString()
      };
      if (!S.formEndpoint) { ok.textContent = `Pass ${data.passId} burned. Demo mode: nothing was sent. Set formEndpoint in content.js to collect registrations.`; ok.hidden = false; return; }
      btn.disabled = true; btn.textContent = 'Burning…';
      try {
        const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        ok.textContent = `You're in. Your pass ID is ${data.passId}. Take a screenshot for check-in.`; ok.hidden = false;
      } catch (x) {
        err.textContent = 'Registration did not go through. Check your connection and try again.'; err.hidden = false;
      } finally { btn.disabled = false; btn.textContent = 'Burn my pass'; }
    };
    on($('form'), 'input', updatePass);
    on($('form'), 'submit', submit);
    updatePass();

    /* ---------- countdown ---------- */
    const target = new Date(S.event.start).getTime();
    const tick = () => {
      const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setText($('cd-d'), pad(Math.floor(s / 86400))); setText($('cd-h'), pad(Math.floor(s % 86400 / 3600)));
      setText($('cd-m'), pad(Math.floor(s % 3600 / 60))); setText($('cd-s'), pad(s % 60));
    };
    tick(); every(tick, 1000);

    /* ---------- go ---------- */
    app.dataset.era = 0;
    app.querySelector('.sk-eras li').classList.add('on');
    on(document, 'visibilitychange', () => { if (!document.hidden) silentClock(); });
    onScroll(); silentClock();

    return () => {
      offs.forEach((f) => f()); timers.forEach(clearInterval);
      clearTimeout(clock); cancelAnimationFrame(kickRaf);
      audio.kill();
      delete app.dataset.era; app.classList.remove('sk-playing');
    };
  }

  window.LAYOUTS = window.LAYOUTS || {};
  window.LAYOUTS[KEY] = { label: 'Sicko Workshop', name: 'Beat switch: three eras, old tech to new', render, mount };
})();
