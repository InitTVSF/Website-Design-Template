/* =====================================================================
   PAPER GLOBE · spin-to-navigate. The site is one paper dot globe with a
   curved wheel of pages around it. Turning the wheel (or the globe, by hand)
   flies to the page's city; that country reddens and lifts off as a paper
   cut-out, a pin drops in, and the leaf on the right shows the page.
   Theme data: themes-globe.js. CSS: .l-globe in styles.css.

   Map: assets/globe/countries-110m.json (Natural Earth, public domain, via
   the world-atlas package). d3-geo and topojson-client load from a CDN the
   first time this design opens; the dot globe is computed once and cached.
   Serve over http: the map file does not load from file://.
   ===================================================================== */
(function () {
  const KEY = 'globe';
  const MAP = 'assets/globe/countries-110m.json';
  const LIBS = [
    ['https://cdn.jsdelivr.net/npm/d3-array@3.2.4/dist/d3-array.min.js', () => window.d3 && d3.range],
    ['https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/dist/d3-geo.min.js', () => window.d3 && d3.geoContains],
    ['https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js', () => window.topojson]
  ];
  const TAU = Math.PI * 2, D2R = Math.PI / 180;
  const mod = (a, n) => ((a % n) + n) % n, wrap180 = (a) => mod(a + 180, 360) - 180;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const angDiff = (a, b) => mod(a - b + Math.PI, TAU) - Math.PI;
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* every page of the site, in wheel order */
  function stops(t, S) {
    const G = t.globe, home = G.about;
    return [
      { k: 'about', type: 'about', n: 'About', ...G.about },
      { k: 'info', type: 'info', n: 'Info', ...G.info },
      ...S.tracks.map((tr, i) => {
        const g = G.tracks[i] || { ...home, why: '' };
        return { k: 'track-' + slug(tr.track), type: 'track', track: i, n: tr.track, w: g.short || tr.track, ...g };
      }),
      { k: 'schedule', type: 'schedule', n: 'Schedule', ...G.schedule },
      { k: 'prizes', type: 'prizes', n: 'Prizes', ...G.prizes },
      { k: 'faq', type: 'faq', n: 'FAQ', ...G.faq },
      { k: 'designs', type: 'designs', n: 'Other designs', w: 'Designs', ...G.designs },
      { k: 'register', type: 'register', n: 'Register', ...G.register }
    ].map((s) => ({ w: s.n, ...s }));
  }

  /* ---------- page ---------- */
  function render(t, S, { esc }) {
    const ST = stops(t, S), at = (type) => ST.findIndex((s) => s.type === type);
    const nav = [['About', at('about')], ['Info', at('info')], ['Tracks', at('track')], ['Schedule', at('schedule')], ['Prizes', at('prizes')], ['FAQ', at('faq')]];
    return `
<div class="gb-top g" role="banner">
  <div class="in gb-bar">
    <button class="gb-brand" type="button" data-go="0">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="#F1E7D6"/><g fill="#3B2417"><circle cx="9" cy="10" r="1.6"/><circle cx="13" cy="8" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="8" cy="15" r="1.6"/><circle cx="18" cy="17" r="1.6"/><circle cx="20" cy="12" r="1.6"/></g><circle cx="16" cy="13" r="2.4" fill="#CF3723"/></svg>
      ${esc(t.name.join(' '))}
    </button>
    <nav aria-label="Pages">${nav.map(([l, i]) => `<button type="button" data-go="${i}">${esc(l)}</button>`).join('')}<button class="gb-cta" type="button" data-go="${at('register')}">Register</button></nav>
  </div>
</div>
<main class="gb-main g">
  <div class="in">
    <div class="gb-intro">
      <div><p class="gb-kick">${esc(S.org)} · ${esc(S.event.dates)} · ${esc(S.event.where)}</p><h1>${esc(t.name.join(' '))}</h1></div>
      <p>${esc(S.event.pitch)} Spin the wheel, or grab the globe and turn it by hand. Each city is a page of the event.</p>
    </div>
    <div class="gb-play">
      <div>
        <div class="gb-stage" id="gb-stage" role="slider" tabindex="0" aria-label="Pages of the site" aria-valuemin="1" aria-valuemax="${ST.length}" aria-valuenow="1" aria-valuetext="">
          <canvas id="gb-cv" aria-hidden="true"></canvas>
          <p class="gb-load" id="gb-load">Folding the paper globe…</p>
        </div>
        <p class="gb-hint">Drag the wheel or the globe. Arrow keys work too.</p>
      </div>
      <article class="gb-leaf" aria-live="polite">
        <div class="gb-body" id="gb-body"></div>
        <div class="gb-lnav"><button type="button" data-step="-1">Previous</button><span id="gb-idx"></span><button type="button" data-step="1">Next</button></div>
      </article>
    </div>
  </div>
  <div class="gb-mini" id="gb-mini" role="group" aria-label="Change page" hidden>
    <button type="button" class="gb-mini-arw" data-mstep="-1" aria-label="Previous page">‹</button>
    <button type="button" class="gb-mini-g" id="gb-mini-g" aria-label="Back to the globe"><canvas id="gb-mcv" aria-hidden="true"></canvas></button>
    <button type="button" class="gb-mini-arw" data-mstep="1" aria-label="Next page">›</button>
    <span class="gb-mini-n" id="gb-mini-n" aria-live="polite"></span>
  </div>
</main>
<footer class="gb-foot g">
  <div class="in">
    <b>${esc(t.name.join(' '))}</b>
    <p>${esc(S.org)} · ${esc(S.event.dates)} · ${esc(S.event.where)} · ${esc(S.event.price)}</p>
    <p>Country shapes from Natural Earth (public domain), via the world-atlas package.</p>
  </div>
</footer>`;
  }

  /* ---------- leaf pages ---------- */
  function leaf(s, t, S, esc) {
    const head = `<p class="gb-where"><i></i>${esc(s.city)}</p><h2>${esc(s.n)}</h2>${s.why ? `<p class="gb-why">${esc(s.why)}</p>` : ''}`;
    const dl = (rows) => `<dl class="gb-dl">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    let b = '';
    if (s.type === 'about') {
      b = `<h3 class="gb-h3">${esc(S.about.title)}</h3><p class="gb-lead">${esc(S.about.intro)}</p>
        <div class="gb-panels">${S.about.panels.map((p) => `<div><small>${esc(p.label)}</small>${p.quote ? `<blockquote>${esc(p.quote)}</blockquote>` : `<b>${esc(p.title)}</b><p>${esc(p.text)}</p>`}</div>`).join('')}</div>`;
    } else if (s.type === 'info') {
      b = `<p class="gb-lead">${esc(S.event.pitch)}</p>${dl([['Dates', S.event.dates], ['Where', S.event.where], ['Entry', S.event.price]])}
        <div class="gb-cd" id="gb-cd" role="timer" aria-label="Time until the start"></div>
        <div class="gb-stats">${S.stats.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join('')}</div>`;
    } else if (s.type === 'track') {
      const tr = S.tracks[s.track];
      b = `<p class="gb-lead">${esc(tr.power)}</p>${dl([['Team', tr.team], ['Prize', tr.bounty], ['Stack', tr.stack]])}
        <button class="gb-btn" type="button" data-reg="${s.track}">Register for ${esc(tr.track)}</button>`;
    } else if (s.type === 'schedule') {
      b = S.timeline.map((d) => `<h3 class="gb-h3">${esc(d.label)} · ${esc(d.date)} <small>${esc(d.title)}</small></h3>
        <ol class="gb-time">${d.items.map(([tm, ti, no]) => `<li><time>${esc(tm)}</time><div><b>${esc(ti)}</b><small>${esc(no)}</small></div></li>`).join('')}</ol>`).join('');
    } else if (s.type === 'prizes') {
      b = `<p class="gb-big">${esc(S.prizeTitle)}</p><p class="gb-lead">${esc(S.prizeIntro)}</p>
        <ul class="gb-prizes">${S.prizes.map((p) => `<li><b>${esc(p.amount)}</b><div><span>${esc(p.title)}</span><small>${esc(p.who)}. ${esc(p.note)}</small></div></li>`).join('')}</ul>
        <h3 class="gb-h3">Special awards</h3><ul class="gb-prizes gb-small">${S.specials.map(([a, l]) => `<li><b>${esc(a)}</b><div><span>${esc(l)}</span></div></li>`).join('')}</ul>`;
    } else if (s.type === 'faq') {
      b = `<div class="gb-faq">${S.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
    } else if (s.type === 'designs') {
      const L = window.LAYOUTS || {};
      const list = window.THEMES.filter((x) => x.id !== t.id && L[x.layout || 'type1']);
      b = `<p class="gb-lead">The same event, dressed differently. Open one to switch the whole site.</p>
        <ul class="gb-designs">${list.map((x) => `<li><a href="?theme=${encodeURIComponent(x.id)}"><span class="gb-sw">${[x.vars.bg, x.vars.acc, x.vars.hi].map((c) => `<i style="background:${esc(c)}"></i>`).join('')}</span><span><b>${esc(x.label)}</b><small>${esc(x.tagline)}</small></span></a></li>`).join('')}</ul>`;
    } else if (s.type === 'register') {
      b = `<p class="gb-lead">${esc(S.event.dates)} · ${esc(S.event.where)} · ${esc(S.event.price)}</p>
        <form class="gb-form" id="gb-form" novalidate>
          <label for="r-name">Full name</label><input id="r-name" name="name" autocomplete="name" required>
          <label for="r-email">Email</label><input id="r-email" name="email" type="email" autocomplete="email" required>
          <label for="r-college">College</label><input id="r-college" name="college" required>
          <label for="r-track">Track</label><select id="r-track" name="track">${S.tracks.map((tr, i) => `<option value="${i}">${esc(tr.track)}</option>`).join('')}</select>
          <button class="gb-btn" type="submit">Register</button>
          <p class="gb-msg" id="gb-msg" role="status"></p>
        </form>`;
    }
    return head + b;
  }

  /* ---------- globe data (computed once, shared between visits to this design) ---------- */
  let DATA = null;
  const need = ([src, ok]) => ok() ? Promise.resolve() : new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error(src)); document.head.appendChild(s);
  });
  function data(isos, progress) {
    if (DATA) return DATA;
    DATA = (async () => {
      for (const l of LIBS) await need(l);
      const res = await fetch(MAP); if (!res.ok) throw new Error(res.status);
      const topo = await res.json();
      const fc = topojson.feature(topo, topo.objects.countries).features;
      const boxes = fc.map((f) => ({ f, b: d3.geoBounds(f), hot: isos.includes(f.id) }));
      const inBox = (b, lo, la) => la >= b[0][1] && la <= b[1][1] && (b[0][0] <= b[1][0] ? lo >= b[0][0] && lo <= b[1][0] : lo >= b[0][0] || lo <= b[1][0]);
      const GA = Math.PI * (3 - Math.sqrt(5)), NG = 26000, pts = [], count = {};
      for (let i = 0; i < NG; i++) {
        const la = Math.asin(1 - 2 * (i + .5) / NG) / D2R, lo = wrap180(i * GA / D2R);
        for (const x of boxes) if (inBox(x.b, lo, la) && d3.geoContains(x.f, [lo, la])) { pts.push([lo, la, x.f.id, 1]); count[x.f.id] = (count[x.f.id] || 0) + 1; break; }
        if (i % 2600 === 0) { progress(Math.round(i / NG * 90)); await new Promise((r) => setTimeout(r)); }
      }
      /* small stop countries get a finer grid of smaller dots so they still read as a shape */
      const small = boxes.filter((x) => x.hot && (count[x.f.id] || 0) < 24);
      const out = pts.filter((p) => !small.some((x) => x.f.id === p[2]));
      for (const x of small) {
        const NF = Math.min(600000, Math.round(NG * 30 / Math.max(count[x.f.id] || 0, .8))), rf = clamp(Math.sqrt(NG / NF) * 1.1, .25, 1);
        const i0 = Math.max(0, Math.floor((1 - Math.sin(x.b[1][1] * D2R)) * NF / 2 - 1)), i1 = Math.min(NF - 1, Math.ceil((1 - Math.sin(x.b[0][1] * D2R)) * NF / 2 + 1));
        for (let i = i0; i <= i1; i++) { const la = Math.asin(1 - 2 * (i + .5) / NF) / D2R, lo = wrap180(i * GA / D2R); if (inBox(x.b, lo, la) && d3.geoContains(x.f, [lo, la])) out.push([lo, la, x.f.id, rf]); }
      }
      const n = out.length, ids = [...new Set(out.map((p) => p[2]))];
      const dots = { n, ids, lo: new Float32Array(n), sl: new Float32Array(n), cl: new Float32Array(n), r: new Float32Array(n), c: new Int16Array(n) };
      out.forEach((p, i) => { dots.lo[i] = p[0] * D2R; dots.sl[i] = Math.sin(p[1] * D2R); dots.cl[i] = Math.cos(p[1] * D2R); dots.c[i] = ids.indexOf(p[2]); dots.r[i] = p[3]; });
      const feats = {}; boxes.filter((x) => x.hot).forEach((x) => { feats[x.f.id] = { f: x.f, ang: d3.geoDistance(x.b[0], x.b[1]) }; });
      return { dots, feats, hot: new Set(isos.map((id) => ids.indexOf(id)).filter((k) => k >= 0)) };
    })();
    DATA.catch(() => { DATA = null; });
    return DATA;
  }

  /* ---------- interactivity ---------- */
  function mount(t, S, { $, esc, store }) {
    const ST = stops(t, S), N = ST.length;
    const stage = $('gb-stage'), cv = $('gb-cv'), ctx = cv.getContext('2d'), body = $('gb-body');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cyc = (from, to) => { let d = mod(to - mod(from, N), N); if (d > N / 2) d -= N; return d; };
    const fromHash = () => ST.findIndex((s) => '#' + s.k === location.hash);
    const start = Math.max(0, fromHash());
    let pos = mod(start - 3, N), tgt = pos, mode = 'wheel', gotoI = 0, drag = null, wacc = 0;
    let view = { lon: ST[pos].c[0], lat: ST[pos].c[1] };
    let sel = -1, lift = 0, pin = 0, shown = -1, ready = false, alive = true, G = null, tex = null, L = {};
    const fs = {}; /* register form values, kept while the leaf shows other pages */

    /* leaf */
    function cd() {
      const el = $('gb-cd'); if (!el) return;
      const ms = new Date(S.event.start) - Date.now();
      if (!(ms > 0)) { el.innerHTML = '<p>The start time has passed.</p>'; return; }
      const u = [[Math.floor(ms / 864e5), 'days'], [Math.floor(ms / 36e5) % 24, 'hrs'], [Math.floor(ms / 6e4) % 60, 'min'], [Math.floor(ms / 1e3) % 60, 'sec']];
      el.innerHTML = u.map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><small>${l}</small></div>`).join('');
    }
    function show(i) {
      shown = i; const s = ST[i];
      body.innerHTML = leaf(s, t, S, esc); body.scrollTop = 0;
      $('gb-idx').textContent = `${i + 1} of ${N}`;
      stage.setAttribute('aria-valuenow', i + 1); stage.setAttribute('aria-valuetext', `${s.n}, ${s.city}`);
      $('gb-mini-n').textContent = s.n;
      if (s.type === 'register') Object.entries(fs).forEach(([id, v]) => { const el = $(id); if (el) el.value = v; });
      cd();
    }
    const timer = setInterval(cd, 1000);
    body.addEventListener('input', (e) => { if (e.target.id) fs[e.target.id] = e.target.value; });
    body.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = $('gb-msg'), v = (id) => $(id).value.trim(), miss = [];
      if (!v('r-name')) miss.push('name');
      if (!/^\S+@\S+\.\S+$/.test(v('r-email'))) miss.push('a valid email');
      if (!v('r-college')) miss.push('college');
      if (miss.length) { msg.textContent = 'Please add your ' + miss.join(', ') + '.'; return; }
      const d = { name: v('r-name'), email: v('r-email'), college: v('r-college'), track: S.tracks[+$('r-track').value].track, design: t.id };
      const done = (text) => { msg.textContent = text; e.target.reset(); Object.keys(fs).forEach((k) => delete fs[k]); };
      if (!S.formEndpoint) { done(`Thanks, ${d.name}. Demo mode: nothing was sent. Set formEndpoint in content.js to collect registrations.`); return; }
      msg.textContent = 'Sending…';
      try {
        const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error(r.status);
        done(`You’re in, ${d.name}. Check ${d.email} for details.`);
      } catch (err) { msg.textContent = 'That did not go through. Check your connection and try again.'; }
    });

    /* layout */
    function layout() {
      const W = stage.clientWidth, dpr = Math.min(2, devicePixelRatio || 1), wide = W >= 620;
      let R, cx, cy, H;
      if (wide) { R = Math.max(140, Math.min((W - 250) / 2, 280, (innerHeight - 250) / 2)); H = 2 * R + 70; cx = (W - (2 * R + 230)) / 2 + R; cy = H / 2; }
      else { R = Math.min(W / 2 - 14, 230); cy = R + 14; H = 2 * R + 136; cx = W / 2; }
      if (L.W === W && L.R === R && L.dpr === dpr) return;
      L = wide ? { W, H, R, cx, cy, dpr, wide, base: 0, step: 13 * D2R, span: 62 * D2R, lab: 50, big: 22, sm: 16 }
        : { W, H, R, cx, cy, dpr, wide, base: Math.PI / 2, step: 27 * D2R, span: 60 * D2R, lab: 44, big: 20, sm: 14 };
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + 'px';
      cv.style.touchAction = wide ? 'none' : 'pan-y';
      const s = Math.round(2 * R * dpr), c = document.createElement('canvas'); c.width = c.height = s;
      const x = c.getContext('2d'); x.beginPath(); x.arc(s / 2, s / 2, s / 2, 0, TAU); x.clip();
      for (let i = 0, n = Math.round(s * s / 80); i < n; i++) { x.fillStyle = Math.random() < .55 ? 'rgba(120,86,56,.08)' : 'rgba(255,255,255,.22)'; x.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 1.5 * dpr, dpr); }
      x.strokeStyle = 'rgba(120,86,56,.07)'; x.lineWidth = dpr;
      for (let i = 0, n = s / 2; i < n; i++) { const px = Math.random() * s, py = Math.random() * s, a = Math.random() * TAU, l = (5 + Math.random() * 16) * dpr; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a + .6) * l / 2, py + Math.sin(a + .6) * l / 2, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
      tex = c;
    }

    /* motion */
    const interp = (p) => { const i0 = Math.floor(p), f = p - i0, a = ST[mod(i0, N)].c, b = ST[mod(i0 + 1, N)].c; return [a[0] + wrap180(b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
    function nearest() {
      const p0 = view.lat * D2R; let best = 0, bd = -2;
      ST.forEach((s, k) => { const p1 = s.c[1] * D2R, d = Math.sin(p0) * Math.sin(p1) + Math.cos(p0) * Math.cos(p1) * Math.cos((s.c[0] - view.lon) * D2R); if (d > bd + 1e-9) { bd = d; best = k; } });
      /* two stops in one city: stay on whichever the wheel is nearer */
      const same = ST.map((s, k) => k).filter((k) => ST[k].city === ST[best].city);
      return same.reduce((a, k) => Math.abs(cyc(pos, k)) < Math.abs(cyc(pos, a)) ? k : a, best);
    }
    let hashSet = '';
    function update(dt) {
      let busy = !!drag, still = false;
      if (!(drag && drag.k === 'wheel') && pos !== tgt) { pos += (tgt - pos) * (reduce ? 1 : 1 - Math.exp(-dt / 120)); if (Math.abs(tgt - pos) < .001) pos = tgt; busy = true; }
      if (!(drag && drag.k === 'globe')) {
        const T = mode === 'goto' ? ST[gotoI].c : interp(pos);
        const dl = wrap180(T[0] - view.lon), dp = T[1] - view.lat;
        if (Math.abs(dl) + Math.abs(dp) > .02) { const k = reduce ? 1 : 1 - Math.exp(-dt / 170); view.lon = wrap180(view.lon + dl * k); view.lat += dp * k; busy = true; }
        else { view.lon = T[0]; view.lat = T[1]; still = true; }
        if (mode === 'goto' && pos === tgt && !drag) mode = 'wheel';
      }
      const cur = mod(Math.round(pos), N);
      if (cur !== shown) show(cur);
      const settled = ready && !drag && pos === tgt && mode === 'wheel' && still;
      if (settled && sel === cur) {
        if (lift < 1) { lift = Math.min(1, lift + (reduce ? 1 : dt / 520)); busy = true; }
        if (lift > .55 && pin < 1) { pin = Math.min(1, pin + (reduce ? 1 : dt / 750)); busy = true; }
      } else {
        if (pin > 0) { pin = Math.max(0, pin - dt / 120); busy = true; }
        if (lift > 0) { lift = Math.max(0, lift - (reduce ? 1 : dt / 200)); busy = true; }
        if (lift === 0) { if (settled) { sel = cur; busy = true; } else sel = -1; }
      }
      if (settled && hashSet !== ST[cur].k) {
        hashSet = ST[cur].k;
        try { history.replaceState(null, '', location.pathname + location.search + '#' + hashSet); } catch (e) {}
      }
      return busy;
    }
    let raf = 0, last = 0;
    const kick = () => { if (!raf && alive) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    function tick(now) { raf = 0; if (!alive) return; const dt = Math.min(64, Math.max(0, now - last)); last = now; const busy = update(dt); draw(); drawMini(); if (busy) raf = requestAnimationFrame(tick); }

    /* mini globe: once the big globe scrolls out of view (phones, where the leaf sits below it),
       a small copy floats at the bottom right. It mirrors the big canvas, so the lift and pin show too. */
    const mini = $('gb-mini'), mcv = $('gb-mcv'), mctx = mcv.getContext('2d');
    let miniOn = false;
    function drawMini() {
      if (!miniOn || !L.R) return;
      const s = mcv.width, r = L.R * 1.08 * L.dpr, x = L.cx * L.dpr - r, y = L.cy * L.dpr - r;
      mctx.clearRect(0, 0, s, s);
      mctx.save(); mctx.beginPath(); mctx.arc(s / 2, s / 2, s / 2, 0, TAU); mctx.clip();
      mctx.drawImage(cv, x, y, 2 * r, 2 * r, 0, 0, s, s); mctx.restore();
    }
    const mio = new IntersectionObserver(([en]) => {
      const on = en.intersectionRatio < .2 && en.boundingClientRect.top < 0; /* scrolled past it, not before it */
      if (on === miniOn) return;
      miniOn = on; mini.hidden = false; mini.classList.toggle('on', on); mini.inert = !on;
      if (on) { mcv.width = mcv.height = Math.round(mcv.clientWidth * (L.dpr || 1)) || 1; drawMini(); }
    }, { threshold: [0, .2, .5] });
    mio.observe(stage);
    const onMini = (e) => {
      const b = e.target.closest('[data-mstep], #gb-mini-g'); if (!b) return;
      if (b.id === 'gb-mini-g') { stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); return; }
      nudge(+b.dataset.mstep);
      const lf = body.closest('.gb-leaf'), top = lf.getBoundingClientRect().top;
      if (top < 0) window.scrollBy({ top: top - 12, behavior: reduce ? 'auto' : 'smooth' }); /* show the new page from its start */
    };
    mini.addEventListener('click', onMini);

    /* drawing */
    const mix = (a, b, k) => { const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
    const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
    const cities = ST.filter((s, i) => ST.findIndex((x) => x.city === s.city) === i);
    function draw() {
      const { W, H, R, cx, cy, dpr } = L;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const l0 = view.lon * D2R, p0 = view.lat * D2R, sp = Math.sin(p0), cp = Math.cos(p0);
      const pj = (lo, la) => { const l = lo * D2R - l0, a = la * D2R, sl = Math.sin(a), cl = Math.cos(a), c = Math.cos(l); return { x: cx + R * cl * Math.sin(l), y: cy - R * (cp * sl - sp * cl * c), z: sp * sl + cp * cl * c }; };

      ctx.save(); ctx.translate(cx, cy + R * .98); ctx.scale(1, .16);
      let g = ctx.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(-R, -R, 2 * R, 2 * R); ctx.restore();
      g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .05, cx, cy, R * 1.02);
      g.addColorStop(0, '#fffaf1'); g.addColorStop(.55, '#f3eadb'); g.addColorStop(1, '#d9c7aa');
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = g; ctx.fill();
      if (tex) ctx.drawImage(tex, cx - R, cy - R, 2 * R, 2 * R);

      const line = (f, from, to, st) => { ctx.beginPath(); let on = false; for (let v = from; v <= to; v += st) { const p = f(v); if (p.z > 0) { on ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); on = true; } else on = false; } ctx.stroke(); };
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(110,78,52,.13)';
      for (let lo = -180; lo < 180; lo += 30) line((la) => pj(lo, la), -84, 84, 4);
      for (let la = -60; la <= 60; la += 30) line((lo) => pj(lo, la), -180, 180, 3);

      const D = G && G.dots, mine = [];
      const selC = sel >= 0 && G ? G.dots.ids.indexOf(ST[sel].iso) : -2;
      if (D) {
        const dr = R * .0088, land = [new Path2D(), new Path2D(), new Path2D()], hot = [new Path2D(), new Path2D(), new Path2D()];
        const { n, lo, sl, cl, r, c } = D;
        for (let i = 0; i < n; i++) {
          const l = lo[i] - l0, cd2 = Math.cos(l), z = sp * sl[i] + cp * cl[i] * cd2;
          if (z <= 0) continue;
          const x = cx + R * cl[i] * Math.sin(l), y = cy - R * (cp * sl[i] - sp * cl[i] * cd2), rr = dr * r[i] * (.45 + .55 * z);
          if (c[i] === selC && lift > 0) { mine.push(x, y, rr); continue; }
          const P = (G.hot.has(c[i]) ? hot : land)[z < .35 ? 0 : z < .7 ? 1 : 2]; P.moveTo(x + rr, y); P.arc(x, y, rr, 0, TAU);
        }
        [.42, .72, 1].forEach((a, b) => { ctx.globalAlpha = a; ctx.fillStyle = '#3b2417'; ctx.fill(land[b]); ctx.fillStyle = '#8c4325'; ctx.fill(hot[b]); });
        ctx.globalAlpha = 1;
      }
      g = ctx.createRadialGradient(cx, cy, R * .68, cx, cy, R); g.addColorStop(0, 'rgba(70,40,20,0)'); g.addColorStop(1, 'rgba(70,40,20,.24)');
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = 'rgba(60,35,20,.35)'; ctx.lineWidth = 1; ctx.stroke();

      /* city marks */
      /* marks always show; a label is drawn only where it fits (front-most first, never over the pin's tag) */
      ctx.font = '500 13px Figtree, system-ui, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      const taken = [], hit = (b) => taken.some((o) => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
      if (sel >= 0 && lift > 0) { const p = pj(ST[sel].c[0], ST[sel].c[1]); taken.push({ x: p.x - 16, y: p.y - R * .06 - 64 * R / 280, w: 190, h: 70 * R / 280 }); }
      const marks = cities.map((s) => ({ s, p: pj(s.c[0], s.c[1]) })).filter((m) => m.p.z >= .12 && !(sel >= 0 && ST[sel].city === m.s.city && lift > 0)).sort((a, b) => b.p.z - a.p.z);
      for (const { s, p } of marks) {
        ctx.globalAlpha = clamp((p.z - .12) * 4, 0, 1);
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, TAU); ctx.fillStyle = '#fff8ec'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#cf3723'; ctx.stroke();
        taken.push({ x: p.x - 5, y: p.y - 5, w: 10, h: 10 });
      }
      for (const { s, p } of marks) {
        if (p.z < .3) continue;
        const w = ctx.measureText(s.city).width + 4;
        const box = [{ x: p.x + 7, y: p.y - 9, w, h: 18 }, { x: p.x - 7 - w, y: p.y - 9, w, h: 18 }]
          .find((b) => b.x > 2 && b.x + b.w < W - 2 && Math.hypot(b.x + (b.x > p.x ? b.w : 0) - cx, p.y - cy) < R * .97 && !hit(b));
        if (!box) continue;
        taken.push(box);
        ctx.globalAlpha = clamp((p.z - .3) * 5, 0, 1);
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(248,241,229,.9)'; ctx.strokeText(s.city, box.x + 2, p.y); ctx.fillStyle = '#3b2417'; ctx.fillText(s.city, box.x + 2, p.y);
      }
      ctx.globalAlpha = 1;

      /* the chosen stop: its country lifts off as a red paper cut-out, then the pin drops on the city */
      if (sel >= 0 && lift > 0) {
        const e = 1 - (1 - lift) ** 3, s = ST[sel], f = G && G.feats[s.iso], P = pj(s.c[0], s.c[1]);
        const ks = f ? clamp(55 / (R * f.ang) - 1, .12, 2) : .12, sc = 1 + ks * e, up = -R * .06 * e;
        ctx.save(); ctx.translate(P.x, P.y + up); ctx.scale(sc, sc); ctx.translate(-P.x, -P.y);
        if (f) {
          const proj = d3.geoOrthographic().scale(R).translate([cx, cy]).rotate([-view.lon, -view.lat]).precision(.3);
          ctx.beginPath(); d3.geoPath(proj, ctx)(f.f);
          ctx.globalAlpha = Math.min(1, e * 1.4);
          ctx.shadowColor = 'rgba(30,10,4,.5)'; ctx.shadowBlur = 16 * e * dpr; ctx.shadowOffsetY = (-up * .8 + 3) * e * dpr;
          ctx.fillStyle = '#cf3723'; ctx.fill();
          ctx.shadowColor = 'transparent'; ctx.lineWidth = 1.2 / sc; ctx.strokeStyle = 'rgba(255,236,220,.9)'; ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = mix('#8c4325', '#6c0f07', e); ctx.beginPath();
        for (let i = 0; i < mine.length; i += 3) { ctx.moveTo(mine[i] + mine[i + 2], mine[i + 1]); ctx.arc(mine[i], mine[i + 1], mine[i + 2], 0, TAU); }
        ctx.fill(); ctx.restore();

        if (pin > 0 && P.z > 0) {
          const k = R / 280, tx = P.x, ty = P.y + up, q = reduce ? 1 : bounce(pin), drop = (1 - q) * R * .9, a = Math.min(1, pin * 3);
          ctx.save();
          ctx.globalAlpha = a * q * .45; ctx.fillStyle = '#1a0a04';
          ctx.beginPath(); ctx.ellipse(tx + 2 * k, ty + 1, 7 * k * q + 1, 2.4 * k, 0, 0, TAU); ctx.fill();
          ctx.globalAlpha = a; ctx.translate(tx, ty - drop);
          ctx.strokeStyle = '#ece4d8'; ctx.lineWidth = 2.2 * k; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -30 * k); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, -40 * k, 11 * k, 0, TAU);
          const hg = ctx.createRadialGradient(-4 * k, -44 * k, 1, 0, -40 * k, 11 * k); hg.addColorStop(0, '#ff7a5c'); hg.addColorStop(1, '#a3200f');
          ctx.fillStyle = hg; ctx.fill();
          /* city tag beside the pin */
          ctx.font = `600 ${Math.round(15 * clamp(k, .8, 1.1))}px Fraunces, Georgia, serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          const tw = ctx.measureText(s.city).width + 16;
          ctx.fillStyle = '#fff8ec'; ctx.beginPath(); ctx.roundRect(15 * k, -52 * k, tw, 24 * k, 6 * k); ctx.fill();
          ctx.fillStyle = '#2b1a12'; ctx.fillText(s.city, 15 * k + 8, -40 * k);
          ctx.restore();
        }
      }

      /* the curved wheel */
      const { base, step, span, lab, big, sm, wide } = L;
      ctx.save(); ctx.translate(cx, cy);
      ctx.lineCap = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = '#3a2519';
      ctx.beginPath(); ctx.arc(0, 0, R + 24, base - span, base + span); ctx.stroke();
      ctx.lineCap = 'butt';
      const off = pos * 4, n4 = Math.ceil(span / step * 4) + 1, f0 = Math.round(off);
      for (let k = f0 - n4; k <= f0 + n4; k++) {
        const th = (k - off) / 4 * step; if (Math.abs(th) > span) continue;
        const a = base + th, major = mod(k, 4) === 0, r1 = R + (major ? 15 : 19), r2 = R + (major ? 33 : 29);
        ctx.globalAlpha = 1 - (Math.abs(th) / span) ** 2; ctx.strokeStyle = major ? '#f1e7d6' : '#9b8069'; ctx.lineWidth = major ? 2 : 1;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
      }
      ctx.globalAlpha = 1; ctx.strokeStyle = '#cf3723'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(Math.cos(base) * (R + 10), Math.sin(base) * (R + 10)); ctx.lineTo(Math.cos(base) * (R + 38), Math.sin(base) * (R + 38)); ctx.stroke();
      for (let i = 0; i < N; i++) {
        const d = mod(i - pos + N / 2, N) - N / 2, th = d * step; if (Math.abs(th) > span) continue;
        const on = Math.abs(d) < .5;
        ctx.save(); ctx.rotate(base + th); ctx.translate(R + lab, 0); ctx.rotate(-base);
        ctx.globalAlpha = 1 - (Math.abs(th) / span) ** 1.6;
        ctx.textAlign = wide ? 'left' : 'center'; ctx.textBaseline = wide ? 'middle' : 'top';
        ctx.fillStyle = on ? '#f4eadb' : '#cdb89d';
        ctx.font = on ? `600 ${big}px Fraunces, Georgia, serif` : `500 ${sm}px Figtree, system-ui, sans-serif`;
        ctx.fillText(on ? ST[i].n : ST[i].w, 0, 0);
        if (on) { ctx.fillStyle = '#cdb89d'; ctx.font = '500 13px Figtree, system-ui, sans-serif'; ctx.fillText(ST[i].city, 0, wide ? big * .95 : big + 6); }
        ctx.restore();
      }
      ctx.restore();
    }

    /* input */
    function go(i) { mode = 'wheel'; const b = Math.round(tgt); tgt = b + cyc(b, i); kick(); }
    const nudge = (m) => { mode = 'wheel'; tgt = Math.round(tgt) + m; kick(); };
    const local = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    function region(x, y) {
      const dx = x - L.cx, dy = y - L.cy, r = Math.hypot(dx, dy);
      if (r <= L.R) return 'globe';
      if (r < L.R + L.lab + (L.wide ? 190 : 70) && Math.abs(angDiff(Math.atan2(dy, dx), L.base)) < L.span + .08) return 'wheel';
      return null;
    }
    cv.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      const [x, y] = local(e), k = region(x, y); if (!k) return;
      drag = { k, x, y, sx: x, sy: y, t: performance.now(), a: Math.atan2(y - L.cy, x - L.cx), v: 0, moved: 0, id: e.pointerId };
      try { cv.setPointerCapture(e.pointerId); } catch (_) {}
      stage.classList.add('grab'); mode = k === 'globe' ? 'goto' : 'wheel'; gotoI = mod(Math.round(pos), N); kick();
    });
    cv.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const [x, y] = local(e), now = performance.now(), dt = Math.max(1, now - drag.t);
      drag.moved += Math.hypot(x - drag.x, y - drag.y);
      if (drag.k === 'wheel') {
        const a = Math.atan2(y - L.cy, x - L.cx), dp = -angDiff(a, drag.a) / L.step;
        pos += dp; tgt = pos; drag.v = drag.v * .6 + dp / dt * .4; drag.a = a;
      } else if (drag.moved > 4) {
        view.lon = wrap180(view.lon - (x - drag.x) / L.R / D2R * .85);
        view.lat = clamp(view.lat + (y - drag.y) / L.R / D2R * .85, -60, 70);
        gotoI = nearest(); const b = Math.round(pos); tgt = b + cyc(b, gotoI);
      }
      drag.x = x; drag.y = y; drag.t = now; kick();
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null; stage.classList.remove('grab');
      if (d.k === 'wheel') {
        if (d.moved < 6) tgt = Math.round(pos + angDiff(Math.atan2(d.sy - L.cy, d.sx - L.cx), L.base) / L.step);
        else tgt = Math.round(pos + (reduce ? 0 : clamp(d.v, -.02, .02) * 260));
      } else if (d.moved < 6) {
        /* a tap on a city mark picks that stop */
        const l0 = view.lon * D2R, p0 = view.lat * D2R;
        let best = -1, bd = 22;
        cities.forEach((s) => {
          const l = s.c[0] * D2R - l0, a = s.c[1] * D2R, z = Math.sin(p0) * Math.sin(a) + Math.cos(p0) * Math.cos(a) * Math.cos(l);
          if (z < .12) return;
          const x = L.cx + L.R * Math.cos(a) * Math.sin(l), y = L.cy - L.R * (Math.cos(p0) * Math.sin(a) - Math.sin(p0) * Math.cos(a) * Math.cos(l));
          const dd = Math.hypot(x - d.sx, y - d.sy); if (dd < bd) { bd = dd; best = ST.indexOf(s); }
        });
        if (best >= 0) { gotoI = best; const b = Math.round(pos); tgt = b + cyc(b, best); }
      }
      kick();
    }
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    cv.addEventListener('wheel', (e) => {
      const [x, y] = local(e); if (region(x, y) !== 'wheel') return;
      e.preventDefault(); wacc += e.deltaY + e.deltaX;
      if (Math.abs(wacc) >= 40) { nudge(Math.sign(wacc)); wacc = 0; }
    }, { passive: false });
    stage.addEventListener('keydown', (e) => {
      const m = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, PageDown: 3, PageUp: -3 }[e.key];
      if (m) { e.preventDefault(); nudge(m); }
      else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); go(e.key === 'Home' ? 0 : N - 1); }
    });
    const root = $('app');
    const onClick = (e) => {
      const b = e.target.closest('[data-go],[data-step],[data-reg]'); if (!b) return;
      if (b.dataset.step) return nudge(+b.dataset.step);
      if (b.dataset.reg) { fs['r-track'] = b.dataset.reg; go(ST.findIndex((s) => s.type === 'register')); return; }
      go(+b.dataset.go);
      if (stage.getBoundingClientRect().top < 0 || stage.getBoundingClientRect().bottom > innerHeight) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    };
    root.addEventListener('click', onClick);
    const onHash = () => { const i = fromHash(); if (i >= 0 && ST[i].k !== hashSet) { hashSet = ST[i].k; go(i); } };
    const onResize = () => { layout(); draw(); drawMini(); };
    addEventListener('hashchange', onHash);
    addEventListener('resize', onResize);
    const ro = new ResizeObserver(onResize); ro.observe(stage);
    if (document.fonts) document.fonts.ready.then(() => alive && draw());

    layout(); show(mod(Math.round(pos), N)); kick();

    /* background jazz: tries to start at once; if the browser blocks autoplay, the first tap/key starts it */
    const jazz = t.jazz ? new Audio(t.jazz) : null;
    const GEST = ['pointerdown', 'touchend', 'click', 'keydown'];
    const unlock = () => { if (!jazz) return; jazz.play().then(() => GEST.forEach((e) => document.removeEventListener(e, unlock, true))).catch(() => {}); };
    if (jazz) {
      jazz.loop = true; jazz.volume = 0.5; jazz.preload = 'auto';
      GEST.forEach((e) => document.addEventListener(e, unlock, true));
      unlock();
    }
    const isos = [...new Set(ST.map((s) => s.iso))];
    data(isos, (p) => { if (alive) $('gb-load').textContent = `Folding the paper globe… ${p}%`; })
      .then((g) => { if (!alive) return; G = g; ready = true; $('gb-load').hidden = true; go(start); })
      .catch(() => { if (!alive) return; $('gb-load').textContent = 'The map could not load. Serve the site over http (for example: npx serve .) and reload.'; ready = true; kick(); });

    return () => {
      alive = false; cancelAnimationFrame(raf); clearInterval(timer); ro.disconnect(); mio.disconnect();
      root.removeEventListener('click', onClick);
      removeEventListener('hashchange', onHash); removeEventListener('resize', onResize);
      GEST.forEach((e) => document.removeEventListener(e, unlock, true));
      if (jazz) { jazz.pause(); jazz.removeAttribute('src'); jazz.load(); }
    };
  }

  window.LAYOUTS = window.LAYOUTS || {};
  /* prefetch: fetched in the background by app.js so the globe opens fast from another design */
  window.LAYOUTS[KEY] = { prefetch: [MAP, ...LIBS.map((l) => l[0])], type: 'Type 3', label: 'Paper Globe', name: 'One globe, a wheel of pages, a leaf for each', render, mount };
})();
