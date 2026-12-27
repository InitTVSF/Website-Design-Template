/* =====================================================================
   SPIDE MILES — Spider-Verse comic fest page (port of Mk-D-01/Spide-Miles).
   Sections follow the reference boards in inspo/Spide-Miles/assets:
       hero      two columns on one screen: figure + outlined wordmark, copy on a scrim, one crimson accent
     #leap     spiderverse-hero.jpg   "now playing" card + Leap of Faith cinema
     #about    collage-fit.jpg        slanted comic panels on a red sheet
     #tracks   meet-spiders.jpg   spider stage, name sticker, name strip
     #schedule poster-spiderman.jpg   cream editorial poster
     #prizes   poster-arms-crossed.jpg giant word behind the figure
   Theme data: themes-spide-miles.js · CSS: styles-spide-miles.css (.l-spide-miles)
   ===================================================================== */
(function () {
  const KEY = 'spide-miles';
  const DECALS = ['THWIP!', 'BAM!', 'POW!', 'ZAP!', 'WHAM!', 'THWACK!'];

  /* upside-down skyline for the middle collage panel (code-drawn, like the reflected city in collage-fit.jpg) */
  function skyline(seed) {
    let x = seed, out = '', px = 0;
    const r = () => { x = Math.imul(x ^ (x >>> 15), 2246822519) >>> 0; return x / 4294967296; };
    for (const [fill, op, max] of [['#4A2A63', .55, 170], ['#22132F', .9, 120]]) {
      px = -10;
      while (px < 1000) { const w = 18 + r() * 46, h = 30 + r() * max; out += `<rect x="${px.toFixed(0)}" y="0" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${fill}" opacity="${op}"/>`;
        if (r() > .82) out += `<rect x="${(px + w / 2 - 1.5).toFixed(0)}" y="${h.toFixed(0)}" width="3" height="${(20 + r() * 40).toFixed(0)}" fill="${fill}" opacity="${op}"/>`;
        px += w + r() * 6; }
    }
    return `<svg class="sm-sky" viewBox="0 0 1000 230" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
  }

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }

  function render(t, S, { esc }) {
    const c = t.copy, im = t.images, sp = t.spiders, tr = S.tracks;
    const glitch = (txt, cls = '') => `<span class="sm-glitch ${cls}" data-text="${esc(txt)}">${esc(txt)}</span>`;
    const head = (badge, a, b, hl = 'red', lead = '') => `
      <div class="sm-head">
        <span class="sm-badge">${esc(badge)}</span>
        <h2 class="sm-h2">${a ? esc(a) + ' ' : ''}${glitch(b, 'sm-' + hl)}</h2>
        ${lead ? `<p class="sm-lead">${esc(lead)}</p>` : ''}
      </div>`;
    const days = S.timeline.slice(0, 2);
    const half = (items) => { const m = Math.ceil(items.length / 2); return [items.slice(0, m), items.slice(m)]; };
    const timeList = (items) => `<ol class="sm-tl">${items.map(([time, what, note]) => `<li><b>${esc(time)}</b><span>${esc(what)}</span><small>${esc(note)}</small></li>`).join('')}</ol>`;
    const persona = (s, i) => `
      <label class="sm-persona"><input type="radio" name="persona" id="r-p${i}" value="${i}" ${i === 0 ? 'checked' : ''}>
        <span><i aria-hidden="true">${s.icon}</i>${esc(s.hello)}</span></label>`;
    const about = S.about.panels;

    return `
<div class="sm-halftone" aria-hidden="true"></div>

<nav class="sm-nav g" id="nav" aria-label="Main">
  <div class="sm-nav-in">
    <a class="sm-brand" href="#hero">
      <svg class="sm-mark" viewBox="0 0 40 36" aria-hidden="true"><path d="M2 2h36L20 34z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 8h18l-9 16z" fill="currentColor"/></svg>
      <span><b>${esc(t.name[0])} <em>${esc(t.name[1])}</em></b><small>One night · one story · by ${esc(t.brand)}</small></span>
    </a>
    <div class="sm-links" id="links">
      <a href="#about">The verse</a>
      <a href="#tracks">Spiders</a>
      <a href="#schedule">Timeline</a>
      <a href="#prizes">Bounty</a>
      <a href="#faq">Intel</a>
      <button type="button" class="sm-leapbtn" data-leap>▶ Leap of faith</button>
      <a href="#register" class="sm-pass-link">Get ${esc(c.passTitle)} 🎟</a>
    </div>
    <button class="sm-burger" id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links"><i></i><i></i><i></i></button>
  </div>
</nav>

<header class="sm-hero" id="hero">
  <div class="sm-hero-in g">
    <div class="sm-hero-art" aria-hidden="true">
      <p class="sm-word">${esc(t.name[0])}</p>
      <img class="sm-fig" src="${esc(im.hero)}" alt="" decoding="async" fetchpriority="high">
    </div>
    <div class="sm-hero-scrim" aria-hidden="true"></div>
    <div class="sm-hero-copy">
      <p class="sm-eyebrow"><span>${esc(t.brand)} presents</span><span class="sm-live"><i aria-hidden="true"></i>${esc(c.status)}</span></p>
      <h1 class="sm-title">${esc(t.name.join(' '))}</h1>
      <p class="sm-date">${esc(S.event.dates)} · ${esc(S.event.where)}</p>
      <p class="sm-tagline">${esc(t.tagline)}</p>
      <p class="sm-mask">${esc(c.mask)}</p>
      <div class="sm-count" role="timer" aria-label="Time until the event starts">
        <div><b id="cd-d">00</b><small>Days</small></div>
        <div><b id="cd-h">00</b><small>Hrs</small></div>
        <div><b id="cd-m">00</b><small>Mins</small></div>
        <div><b id="cd-s">00</b><small>Secs</small></div>
      </div>
      <div class="sm-hero-ctas">
        <a href="#register" class="sm-hbtn">Claim your ${esc(c.passTitle)}</a>
        <a href="#tracks" class="sm-hbtn sm-hbtn-ghost">Explore tracks</a>
      </div>
    </div>
  </div>
</header>

<div class="sm-stats g">
  <div class="in">${S.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
</div>

<section class="sm-now g" id="leap" aria-label="${esc(c.nowTitle)}">
  <div class="in">
    <div class="sm-now-card">
      <div class="sm-now-bg" aria-hidden="true" style="background-image:url('${esc(im.now)}')"></div>
      <div class="sm-now-art" aria-hidden="true" style="background-image:url('${esc(im.now)}')"></div>
      <i class="sm-web" aria-hidden="true"></i>
      <div class="sm-now-copy">
        <p class="sm-now-logo"><span>${esc(c.nowTitle)}</span></p>
        <p class="sm-now-sub">${esc(c.nowSub)}</p>
        <p class="sm-now-play"><b>Now playing</b><small id="now-note">in 4K · sound on</small></p>
      </div>
      <div class="sm-carousel">
        <button type="button" class="sm-arrow" data-car="-1" aria-label="Previous">‹</button>
        <div class="sm-cards" id="cards">
          <button type="button" class="sm-card" data-leap style="--img:url('${esc(im.now)}')"><i aria-hidden="true">▶</i><span>Official trailer #1</span></button>
          <a class="sm-card" href="#register" style="--img:url('${esc(im.rail[3].src)}')"><span>Get ${esc(c.passTitle)}</span></a>
          <a class="sm-card" href="#tracks" style="--img:url('${esc(im.rail[1].src)}')"><span>Meet the spiders</span></a>
          <a class="sm-card" href="#faq" style="--img:url('${esc(im.rail[0].src)}')"><span>Join the intel</span></a>
        </div>
        <button type="button" class="sm-arrow" data-car="1" aria-label="Next">›</button>
      </div>
      <ul class="sm-chips" aria-label="At a glance">
        <li>${esc(t.brand)}</li><li>${esc(S.event.where)}</li><li>${esc(S.event.price)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="sm-verse g" id="about">
  <div class="in">
    ${head('Dimension log // archive', 'What is', t.name.join(' ') + '?', 'white', S.about.intro)}
    <div class="sm-collage">
      <p class="sm-script">${esc(c.aboutScript[0])}<span>${esc(c.aboutScript[1])}</span></p>
      <figure class="sm-pan sm-pan-top"><img src="${esc(im.collage.top)}" alt="" loading="lazy" decoding="async"></figure>
      <figure class="sm-pan sm-pan-mid">${skyline(hash(t.id))}
        <blockquote>“${esc(about[1].quote || c.motto)}”</blockquote></figure>
      <figure class="sm-pan sm-pan-fig" aria-hidden="true"><i class="sm-bgimg" style="background-image:url('${esc(im.collage.fig)}')"></i></figure>
      <div class="sm-pan sm-pan-pink">
        <p class="sm-pk">${esc(c.aboutKicker)}</p>
        <p class="sm-pb">${esc(c.aboutBig)}</p>
        <h3>${esc(about[0].title)}</h3><p>${esc(about[0].text)}</p>
      </div>
      <figure class="sm-pan sm-pan-side"><img src="${esc(im.collage.side)}" alt="" loading="lazy" decoding="async">
        <figcaption><b>${esc(about[2].title)}</b>${esc(about[2].text)}</figcaption></figure>
    </div>
    <p class="sm-caption">${esc(c.aboutCaption)}</p>
    <p class="sm-tags">${c.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</p>
  </div>
</section>

<section class="sm-spiders g" id="tracks">
  <div class="in">
    ${head('Choose your identity', 'Meet the spiders', '// tracks', 'cyan', `${tr.length} spider personas, ${tr.length} battlegrounds. Pick your track.`)}
    <div class="sm-frame" id="frame" data-look="${esc(sp[0].look)}">
      <div class="sm-fnav" aria-hidden="true">
        <svg class="sm-mark" viewBox="0 0 40 36"><path d="M2 2h36L20 34z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 8h18l-9 16z" fill="currentColor"/></svg>
        <span id="f-no">Track 01</span><span class="on">Meet the spiders ▾</span><span id="f-team">${esc(tr[0].team)}</span><span id="f-earth">${esc(sp[0].earth)}</span>
      </div>
      <div class="sm-fstage" id="fstage" role="tabpanel" aria-labelledby="tab-0">
        <div class="sm-fwin"><img class="sm-fimg" id="f-img" src="${esc(sp[0].img)}" alt="" style="object-position:${esc(sp[0].pos)};--z:${+sp[0].zoom || 1};--o:${esc(sp[0].origin || '50% 50%')}" loading="lazy" decoding="async"></div>
        <div class="sm-hello" id="f-hello"><p>Hello<small>my name is</small></p><b id="f-name">${esc(sp[0].hello)}</b></div>
        <div class="sm-fcopy">
          <h3 class="sm-alias" id="f-track">${esc(tr[0].track)}</h3>
          <p class="sm-char" id="f-alias">${esc(sp[0].alias)} · ${esc(sp[0].hello)}</p>
          <div class="sm-fbox">
            <p id="f-power">${esc(tr[0].power)}</p>
            <dl>
              <div><dt>Bounty</dt><dd id="f-bounty">${esc(tr[0].bounty)}</dd></div>
              <div><dt>Stack</dt><dd id="f-stack">${esc(tr[0].stack)}</dd></div>
              <div><dt>Superpower</dt><dd id="f-super">${esc(sp[0].power)}</dd></div>
            </dl>
          </div>
          <button type="button" class="sm-more" id="f-join">Join this track →</button>
        </div>
      </div>
      <div class="sm-strip" role="tablist" aria-label="Spiders" id="strip">
        ${tr.map((x, i) => { const s = sp[i % sp.length]; return `
        <button type="button" role="tab" id="tab-${i}" data-i="${i}" aria-selected="${i === 0}" aria-controls="fstage" tabindex="${i === 0 ? 0 : -1}" style="--img:url('${esc(s.img)}');--pos:${esc(s.pos)}">
          <span>${esc(x.track)}</span><small>${esc(s.hello)}</small></button>`; }).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sm-time g" id="schedule">
  <div class="in">
    <p class="sm-poster-word" aria-hidden="true">${esc(c.timeTitle)}</p>
    <h2 class="sm-visually">${esc(c.timeTitle)}</h2>
    <div class="sm-sheet">
      <div class="sm-sheet-fig" aria-hidden="true" style="background-image:url('${esc(im.city)}')"></div>
      ${days.map((d, k) => { const [a, b] = half(d.items); return `
      <article class="sm-day" style="--img:url('${esc(im.city)}')">
        <div class="sm-day-l"><h3>${esc(d.label)} · ${esc(d.title)}</h3>${timeList(a)}</div>
        <div class="sm-day-r"><p class="sm-no"><small>${esc(d.date)} series</small>No.0${k + 1}</p>${timeList(b)}</div>
      </article>`; }).join('')}
      <div class="sm-sheet-foot"><p class="sm-spd">${esc(c.serial)}<small>${esc(S.event.dates)}</small></p>
        <p class="sm-sheet-q">${esc(c.timeQuote[0])}<br>${esc(c.timeQuote[1])}<br><span>${esc(c.timeQuote[2])}</span></p></div>
    </div>
  </div>
</section>

<section class="sm-bounty g" id="prizes">
  <div class="sm-bounty-stage" aria-hidden="true">
    <p class="sm-bounty-word">${esc(c.bountyWord)}</p>
    <img src="${esc(im.bounty)}" alt="" loading="lazy" decoding="async">
  </div>
  <div class="in">
    ${head('Multiverse rewards', '', S.prizeTitle, 'gold', S.prizeIntro)}
    <div class="sm-prizes">
      ${S.prizes.map((p, i) => `
      <article class="sm-prize sm-prize-${i}">
        <p class="sm-ribbon">${esc(p.who)}</p>
        <p class="sm-amt">${esc(p.amount)}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.note)}</p>
      </article>`).join('')}
    </div>
    <div class="sm-specials">
      ${S.specials.map(([a, w]) => `<div><b>${esc(a)}</b><span>${esc(w)}</span></div>`).join('')}
    </div>
  </div>
</section>

<section class="sm-reg g" id="register">
  <div class="in">
    ${head('Authorization gate', 'Claim your', c.passTitle, 'cyan', 'Fill in your details to generate your official multiverse credential.')}
    <div class="sm-reg-grid">
      <div class="sm-term">
        <p class="sm-term-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(t.brand.toUpperCase())} // REGISTRATION_PROTOCOL_v4.0</span></p>
        <form id="form" novalidate>
          <div class="sm-row">
            <div class="f"><label for="r-name">Full name *</label><input id="r-name" autocomplete="name" placeholder="Miles Morales" required></div>
            <div class="f"><label for="r-email">Email *</label><input id="r-email" type="email" autocomplete="email" placeholder="miles@earth1610.tech" required></div>
          </div>
          <div class="sm-row">
            <div class="f"><label for="r-phone">WhatsApp / phone</label><input id="r-phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210"></div>
            <div class="f"><label for="r-college">College *</label><input id="r-college" autocomplete="organization" placeholder="Brooklyn Visions Academy" required></div>
          </div>
          <fieldset class="f"><legend>Choose your spider persona</legend>
            <div class="sm-personas">${tr.map((x, i) => persona(sp[i % sp.length], i)).join('')}</div>
          </fieldset>
          <div class="sm-row">
            <div class="f"><label for="r-track">Track</label><select id="r-track">${tr.map((x, i) => `<option value="${i}">${esc(x.track)}</option>`).join('')}</select></div>
            <fieldset class="f sm-modes"><legend>Mode</legend>
              <label><input type="radio" name="mode" id="r-solo" value="Solo spider" checked><span>Solo</span></label>
              <label><input type="radio" name="mode" id="r-duo" value="Spider duo"><span>Duo</span></label>
              <label><input type="radio" name="mode" id="r-squad" value="Spider squad"><span>Squad</span></label>
            </fieldset>
          </div>
          <div class="f" id="team-row" hidden><label for="r-team">Team / squad name</label><input id="r-team" placeholder="Web-Warriors 1610"></div>
          <label class="sm-check"><input type="checkbox" id="r-ok"><span>I'm ready to take the leap and agree to the code of conduct.</span></label>
          <p class="sm-err" id="err" role="alert" hidden></p>
          <button class="sm-btn sm-submit" id="r-submit" type="submit">Generate my ${esc(c.passTitle)} ⚡</button>
          <p class="sm-ok" id="ok" role="status" hidden></p>
        </form>
      </div>

      <div class="sm-pass-col">
        <p class="sm-pass-label"><span>Live hologram credential</span><b>Real-time preview</b></p>
        <div class="sm-pass" id="pass">
          <i class="sm-shimmer" aria-hidden="true"></i>
          <div class="sm-pass-top"><span class="sm-pass-brand"><i aria-hidden="true">🕷️</i><b>${esc(t.name.join(' '))}</b><small>${esc(t.brand)} multiverse tech fest</small></span><em>Official pass</em></div>
          <div class="sm-pass-mid">
            <div class="sm-pass-av"><i id="p-icon">${sp[0].icon}</i><span id="p-persona">${esc(sp[0].hello)}</span></div>
            <dl>
              <div><dt>Attendee</dt><dd id="p-name" class="sm-pass-name">Your name</dd></div>
              <div><dt>Institution</dt><dd id="p-college">—</dd></div>
              <div class="sm-pass-pair"><div><dt>Track</dt><dd id="p-track">${esc(tr[0].track)}</dd></div><div><dt>Mode</dt><dd id="p-mode">Solo spider</dd></div></div>
            </dl>
          </div>
          <div class="sm-pass-bot">
            <div class="sm-qr" id="p-qr" aria-hidden="true"></div>
            <div><p class="sm-pass-id">Pass ID <b id="p-id">—</b></p><p class="sm-bars" id="p-bars" aria-hidden="true"></p><p class="sm-pass-valid">${esc(S.event.dates)} // admit one</p></div>
          </div>
        </div>
        <div class="sm-pass-acts">
          <button type="button" class="sm-btn sm-btn-ghost" id="p-dl">⬇ Download pass (PNG)</button>
          <button type="button" class="sm-btn sm-btn-ghost" id="p-print">🖨 Print pass</button>
        </div>
        <p class="sm-hint" id="p-hint" role="status"></p>
      </div>
    </div>
  </div>
</section>

<section class="sm-faq g" id="faq">
  <div class="in">
    ${head('Clearance level 1', 'Multiverse', 'intel (FAQ)', 'cyan', 'Everything you need to know before taking the leap.')}
    <div class="sm-acc">
      ${S.faq.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(q)}<i aria-hidden="true">▾</i></summary><p>${esc(a)}</p></details>`).join('')}
    </div>
  </div>
</section>

<footer class="sm-foot g">
  <div class="in sm-foot-grid">
    <div><p class="sm-foot-brand">${esc(t.name[0])} <em>${esc(t.name[1])}</em><small>Organized with ❤️ by ${esc(t.brand)}</small></p>
      <p class="sm-foot-desc">Inspiring the next generation of builders across the multiverse. Connect, hack, design, and take your leap of faith.</p></div>
    <div><h4>Navigation</h4><ul><li><a href="#hero">Multiverse portal</a></li><li><a href="#about">The verse</a></li><li><a href="#tracks">Spider tracks</a></li><li><a href="#schedule">Chronology</a></li><li><a href="#prizes">Bounties</a></li></ul></div>
    <div><h4>Community</h4><ul><li><a href="#register">Claim ${esc(c.passTitle)}</a></li><li><a href="#faq">Intel (FAQ)</a></li><li><a href="#leap">Leap of faith</a></li></ul></div>
    <div class="sm-thwip-box"><p class="sm-thwip-t">⚡ Spider-sense test</p><p>Click to test your reflexes and trigger a multiverse web splat.</p><button type="button" class="sm-btn" id="thwip">THWIP! 🕸️</button></div>
  </div>
  <div class="in sm-foot-line"><span>© 2026 ${esc(t.brand)}. ${esc(t.name.join(' '))}.</span><span>${esc(c.footer)}</span></div>
</footer>

<div class="sm-cinema" id="cinema" role="dialog" aria-modal="true" aria-label="Leap of Faith" hidden>
  <video id="cin-video" playsinline preload="none" poster="${esc(t.media.video.poster)}"></video>
  <div class="sm-cin-lines" aria-hidden="true"></div>
  <div class="sm-hud-top">
    <p><i class="sm-rec" aria-hidden="true"></i>LIVE // DIMENSION_1610 // ${esc(t.name.join('_'))}</p>
    <div><button type="button" class="sm-hud-btn" id="cin-mute" aria-pressed="false">🔊</button>
      <button type="button" class="sm-hud-btn sm-hud-skip" id="cin-skip">Enter festival ⏭</button></div>
  </div>
  <div class="sm-hud-bot">
    <p class="sm-marquee" aria-hidden="true"><span>${esc(c.marquee)} // ${esc(c.marquee)} //&nbsp;</span></p>
    <p class="sm-prog"><i id="cin-prog"></i></p>
  </div>
  <button type="button" class="sm-tap" id="cin-tap" hidden><i aria-hidden="true">🔊</i> Tap for sound</button>
  <div class="sm-cin-prompt" id="cin-msg" hidden>
    <p class="sm-lq">${esc(c.leapQuote[0])}<b>${esc(c.leapQuote[1])}</b><span>${esc(c.leapQuote[2])}</span></p>
    <button type="button" class="sm-btn sm-cin-play" id="cin-play" hidden>▶ Take the leap</button>
    <p class="sm-cin-note" id="cin-missing" hidden>The clip isn't here yet. Add <code>${esc(t.media.video.src)}</code> to play it.</p>
  </div>
  <div class="sm-flash" id="cin-flash" aria-hidden="true"><b>${esc(t.name.join(' '))}</b><span>THWIIIIP!</span></div>
</div>

<div class="sm-decals" id="decals" aria-hidden="true"></div>`;
  }

  function mount(t, S, helpers) {
    const { $, pad, store, device, haptic } = helpers;
    const app = $('app'), offs = [], timers = [];
    const on = (el, ev, fn, opt) => { if (!el) return; el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const bust = (u) => u + (u.includes('?') ? '&' : '?') + 'r=' + Date.now(); /* a URL no cache has seen */
    const sp = t.spiders, tr = S.tracks;

    /* ---------- web-shooter sound (synthesised, no file) ---------- */
    let ctx = null;
    const thwip = () => {
      if (store.get('ev-sound') === '0') return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        ctx = ctx || new AC(); if (ctx.state === 'suspended') ctx.resume();
        const n = Math.floor(ctx.sampleRate * 0.15), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.03));
        const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), now = ctx.currentTime;
        src.buffer = buf; f.type = 'bandpass'; f.Q.value = 3.5;
        f.frequency.setValueAtTime(3200, now); f.frequency.exponentialRampToValueAtTime(800, now + 0.14);
        g.gain.setValueAtTime(0.5, now); g.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
        src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
      } catch (e) {}
    };
    offs.push(() => { if (ctx) ctx.close().catch(() => {}); });

    const decals = $('decals');
    const decal = (x, y, text) => {
      if (device.reduce) return;
      const el = document.createElement('span');
      el.className = 'sm-decal'; el.textContent = text || DECALS[Math.floor(Math.random() * DECALS.length)];
      el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.setProperty('--rot', (Math.random() * 30 - 15) + 'deg');
      decals.appendChild(el); later(() => el.remove(), 750);
    };

    /* ---------- nav: burger, scrolled state, active link ---------- */
    const nav = $('nav'), burger = $('burger');
    on(burger, 'click', () => burger.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
    document.querySelectorAll('#links a').forEach((a) => on(a, 'click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 40);
    on(window, 'scroll', onScroll, { passive: true }); onScroll();
    if ('IntersectionObserver' in window) {
      const links = [...document.querySelectorAll('#links a[href^="#"]')];
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = '#' + e.target.id;
        links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === id));
      }), { rootMargin: '-45% 0px -50% 0px' });
      ['about', 'tracks', 'schedule', 'prizes', 'faq'].forEach((id) => $(id) && io.observe($(id)));
      offs.push(() => io.disconnect());
    }

    /* ---------- countdown ---------- */
    const target = new Date(S.event.start).getTime();
    const tick = () => {
      const ms = Math.max(0, target - Date.now()), s = Math.floor(ms / 1000);
      $('cd-d').textContent = pad(Math.floor(s / 86400)); $('cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
      $('cd-m').textContent = pad(Math.floor(s % 3600 / 60)); $('cd-s').textContent = pad(s % 60);
    };
    tick(); const clock = setInterval(tick, 1000);

    /* ---------- now-playing carousel ---------- */
    const cards = $('cards');
    document.querySelectorAll('[data-car]').forEach((b) => on(b, 'click', () => {
      const card = cards.firstElementChild; const w = card ? card.getBoundingClientRect().width + 14 : 240;
      cards.scrollBy({ left: +b.dataset.car * w, behavior: device.reduce ? 'auto' : 'smooth' });
    }));

    /* ---------- theme soundtrack (theme bar ♪ + first gesture) ---------- */
    const ta = t.media && t.media.audio;
    let track = null, trackOn = false, fadeRaf = 0, held = false; /* held: paused while the cinema plays */
    let unlocked = navigator.userActivation ? navigator.userActivation.hasBeenActive : false;
    const wantSound = () => store.get('ev-sound') !== '0';
    const fade = (to, ms, done) => {
      cancelAnimationFrame(fadeRaf); const from = track.volume, t0 = performance.now();
      const f = (now) => { const p = Math.min(1, (now - t0) / ms); track.volume = Math.max(0, Math.min(1, from + (to - from) * p)); if (p < 1) fadeRaf = requestAnimationFrame(f); else if (done) done(); };
      fadeRaf = requestAnimationFrame(f);
    };
    const trackSet = (want) => {
      if (!track) return;
      if (want && !trackOn) {
        trackOn = true;
        track.play().then(() => fade(ta.volume || 0.6, 1200)).catch((err) => { trackOn = false; if (err && err.name === 'NotAllowedError') unlocked = false; helpers.onAudio(); });
      } else if (!want && trackOn) { trackOn = false; fade(0, 350, () => track.pause()); }
      helpers.onAudio();
    };
    const update = () => trackSet(wantSound() && unlocked && !held && !document.hidden);
    if (ta && ta.src) {
      track = document.createElement('audio');
      track.src = ta.src; track.loop = true; track.volume = 0; track.preload = device.saveData ? 'none' : 'metadata';
      let trackRetried = false;
      track.addEventListener('error', () => {
        if (!track) return;
        /* first failure: retry once past any cached 404 (a phone that visited before the file existed) */
        if (!trackRetried) { trackRetried = true; track.src = bust(ta.src); track.load(); return; }
        track = null; trackOn = false; helpers.audio = null; helpers.onAudio(); /* file really missing */
      });
      helpers.audio = { on: () => trackOn, toggle: () => { store.set('ev-sound', trackOn ? '0' : '1'); unlocked = true; update(); } };
      const GEST = ['pointerdown', 'keydown', 'touchend'];
      const gesture = (e) => { if (e.target.closest && e.target.closest('#tbar [data-act="sound"]')) return; unlocked = true; update(); };
      GEST.forEach((ev) => document.addEventListener(ev, gesture, true));
      offs.push(() => GEST.forEach((ev) => document.removeEventListener(ev, gesture, true)));
      on(document, 'visibilitychange', update);
      offs.push(() => { if (track) { cancelAnimationFrame(fadeRaf); track.pause(); track.removeAttribute('src'); track.load(); } track = null; });
      update();
    }

    /* ---------- Leap of Faith cinema ---------- */
    const cin = $('cinema'), vid = $('cin-video'), prog = $('cin-prog'), flash = $('cin-flash'), msg = $('cin-msg'), mute = $('cin-mute');
    let lastFocus = null, closing = false;
    const vsrc = t.media && t.media.video && t.media.video.src;
    const close = () => {
      if (cin.hidden || closing) return;
      closing = true; vid.pause(); thwip();
      flash.classList.add('on');
      later(() => {
        cin.hidden = true; flash.classList.remove('on'); closing = false;
        document.documentElement.classList.remove('sm-locked');
        held = false; update();
        if (lastFocus) lastFocus.focus({ preventScroll: true });
        const r = innerWidth / 2; decal(r - 60, innerHeight / 2 - 40, 'THWIIIP!');
      }, device.reduce ? 0 : 650);
    };
    const playBtn = $('cin-play'), missing = $('cin-missing');
    let broken = false;
    const tap = $('cin-tap');
    const setMute = (m) => { vid.muted = m; mute.textContent = m ? '🔇' : '🔊'; mute.setAttribute('aria-pressed', String(m)); if (!m) tap.hidden = true; };
    const prompt = (why) => { msg.hidden = false; playBtn.hidden = why !== 'blocked'; missing.hidden = why !== 'missing'; (why === 'blocked' ? playBtn : $('cin-skip')).focus({ preventScroll: true }); };
    /* sound if the visitor allows it, else muted, else a play button */
    const play = () => {
      if (broken) return prompt('missing');
      msg.hidden = true;
      setMute(store.get('ev-sound') === '0');
      vid.play().catch((err) => {
        if (broken || (err && err.name !== 'NotAllowedError')) return;
        /* no click yet (this design skips the entry screen): play muted and offer sound */
        setMute(true); vid.play().then(() => { tap.hidden = false; }, () => { if (!broken) prompt('blocked'); });
      });
    };
    /* show the cinema; start = false keeps it waiting (paused) until play() */
    const open = (start = true) => {
      lastFocus = document.activeElement; cin.hidden = false; msg.hidden = true; prog.style.width = '0%';
      document.documentElement.classList.add('sm-locked');
      held = true; update();
      if (!vid.getAttribute('src') && vsrc) { vid.src = vsrc; vid.preload = 'auto'; }
      try { vid.currentTime = 0; } catch (e) {}
      $('cin-skip').focus({ preventScroll: true });
      if (start) play();
    };
    on(playBtn, 'click', () => { store.set('ev-sound', '1'); play(); });
    let vidRetried = false;
    on(vid, 'error', () => {
      if (!vid.getAttribute('src')) return;
      /* first failure: retry once with a fresh request, past any cached 404 or a dropped download */
      if (!vidRetried && vsrc) {
        vidRetried = true; const want = !cin.hidden && msg.hidden && !document.documentElement.classList.contains('gated'); /* not behind the entry screen: its tap starts it */
        vid.src = bust(vsrc); vid.load(); if (want) play();
        return;
      }
      broken = true; prompt('missing'); $('now-note').textContent = 'clip coming soon';
    });
    on(vid, 'timeupdate', () => {
      if (!vid.duration) return;
      prog.style.width = (vid.currentTime / vid.duration * 100) + '%';
      if (vid.duration - vid.currentTime < 1.8 && !cin.hidden) close(); /* dive into the fest at the climax */
    });
    on(vid, 'ended', close);
    on(mute, 'click', () => setMute(!vid.muted));
    const unmute = () => { if (!vid.muted || tap.hidden) return; store.set('ev-sound', '1'); setMute(false); vid.play().catch(() => {}); $('cin-skip').focus({ preventScroll: true }); };
    on(tap, 'click', unmute);
    on(vid, 'click', unmute);
    on($('cin-skip'), 'click', close);
    on(document, 'keydown', (e) => { /* document-level: a click on the video drops focus out of the dialog */
      if (cin.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') { /* keep focus inside the dialog */
        const f = [...cin.querySelectorAll('button')]; const i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    app.querySelectorAll('[data-leap]').forEach((b) => on(b, 'click', () => { nav.classList.remove('open'); open(); }));
    offs.push(() => { vid.pause(); vid.removeAttribute('src'); vid.load(); document.documentElement.classList.remove('sm-locked'); });

    /* the Leap of Faith always comes first: every page load and every switch to this design.
       app.js shows the entry screen right after mount(), so wait a tick, then start the clip
       the moment the screen is dismissed (its click is the gesture that allows sound). */
    open(false);
    const rootCls = document.documentElement.classList;
    /* Start the clip inside the entry screen's own click / key event. iPhone Safari (and Low Power
       Mode) only allow sound, or any playback, when play() runs during the tap itself; laptops and
       Android remember the tap, which is why waiting for the screen to close worked there.
       Window capture runs before app.js's gate handlers, while the screen is still up. */
    const fromGate = (e) => {
      if (cin.hidden || !vid.paused || !rootCls.contains('gated')) return;
      let quiet;
      if (e.type === 'click') {
        const b = e.target.closest && e.target.closest('.gate-go, [data-gate-mute]');
        if (!b) return;
        quiet = b.matches('[data-gate-mute]');
      } else if (e.key === 'Enter' || e.key === ' ') quiet = !!(document.activeElement && document.activeElement.matches('[data-gate-mute]'));
      else if (e.key === 'Escape') quiet = true;
      else return;
      store.set('ev-sound', quiet ? '0' : '1');
      play();
    };
    on(window, 'click', fromGate, true);
    on(window, 'keydown', fromGate, true);
    later(() => {
      if (!rootCls.contains('gated')) { play(); return; }
      /* fallback: the screen closed some other way; start (if the tap didn't already) and focus the HUD */
      const mo = new MutationObserver(() => { if (!rootCls.contains('gated')) { mo.disconnect(); if (!cin.hidden) { if (vid.paused) play(); $('cin-skip').focus({ preventScroll: true }); } } });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      offs.push(() => mo.disconnect());
    }, 0);

    /* ---------- meet the spiders ---------- */
    const frame = $('frame'), tabs = [...document.querySelectorAll('#strip [role=tab]')];
    let cur = 0;
    const setSpider = (i, focus) => {
      if (i === cur && !focus) return;
      cur = i; const s = sp[i % sp.length], x = tr[i];
      tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      $('fstage').setAttribute('aria-labelledby', 'tab-' + i);
      frame.dataset.look = s.look; frame.dataset.side = i % 2 ? 'l' : 'r';
      frame.classList.remove('sm-swap'); void frame.offsetWidth; frame.classList.add('sm-swap');
      const img = $('f-img'); img.src = s.img; img.style.objectPosition = s.pos;
      img.style.setProperty('--z', String(+s.zoom || 1)); img.style.setProperty('--o', s.origin || '50% 50%');
      $('f-name').textContent = s.hello; $('f-alias').textContent = s.alias + ' · ' + s.hello;
      $('f-track').textContent = x.track; $('f-power').textContent = x.power;
      $('f-bounty').textContent = x.bounty; $('f-stack').textContent = x.stack; $('f-super').textContent = s.power;
      $('f-no').textContent = 'Track ' + pad(i + 1); $('f-team').textContent = x.team; $('f-earth').textContent = s.earth;
      haptic(8);
    };
    tabs.forEach((b) => on(b, 'click', () => { setSpider(+b.dataset.i); thwip(); }));
    on($('strip'), 'keydown', (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); setSpider(e.key === 'Home' ? 0 : tabs.length - 1, true); return; }
      if (!k) return; e.preventDefault(); setSpider((cur + k + tabs.length) % tabs.length, true);
    });
    on($('f-join'), 'click', (e) => {
      const r = e.currentTarget.getBoundingClientRect(); decal(r.left + r.width / 2 - 40, r.top - 30, 'THWIP!'); thwip();
      pickTrack(cur);
      $('register').scrollIntoView({ behavior: device.reduce ? 'auto' : 'smooth' });
      later(() => $('r-name').focus({ preventScroll: true }), device.reduce ? 0 : 700);
    });

    /* ---------- registration + Spider-Pass ---------- */
    const form = $('form');
    const passId = () => t.brand.slice(0, 5).toUpperCase() + '-SP4-' + String(hash($('r-name').value.trim().toLowerCase() + '|' + $('r-email').value.trim().toLowerCase()) % 10000).padStart(4, '0');
    let bars = ''; { let x = hash(t.id); for (let k = 0; k < 44; k++) { x = Math.imul(x ^ (x >>> 13), 2654435761) >>> 0; bars += `<i style="width:${1 + (x % 4)}px"></i>`; } }
    $('p-bars').innerHTML = bars;

    /* QR code: qrcodejs from cdnjs, loaded once; without it a code-drawn pattern stands in */
    const qrBox = $('p-qr');
    const fakeQr = (seed) => {
      let x = hash(seed), cells = '';
      for (let k = 0; k < 121; k++) { x = Math.imul(x ^ (x >>> 15), 2246822519) >>> 0; const r = Math.floor(k / 11), c2 = k % 11;
        const finder = (r < 3 && c2 < 3) || (r < 3 && c2 > 7) || (r > 7 && c2 < 3);
        cells += `<i class="${finder || x % 3 === 0 ? 'b' : ''}"></i>`; }
      qrBox.innerHTML = `<span class="sm-qr-fake">${cells}</span>`;
    };
    const loadScript = (src, test) => new Promise((res, rej) => {
      if (test()) return res();
      const el = document.createElement('script'); el.src = src; el.async = true; el.crossOrigin = 'anonymous';
      el.onload = () => (test() ? res() : rej(new Error('load'))); el.onerror = rej; document.head.appendChild(el);
    });
    let qrReady = false;
    const drawQr = () => {
      const data = `${t.name.join(' ')} | ${$('p-id').textContent} | ${$('p-track').textContent}`;
      if (!qrReady) return fakeQr(data);
      qrBox.innerHTML = '';
      try { new window.QRCode(qrBox, { text: data, width: 88, height: 88, colorDark: '#050608', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.M }); }
      catch (e) { fakeQr(data); }
    };
    let qrT = 0;
    const updatePass = () => {
      const i = +$('r-track').value, s = sp[i % sp.length], p = +(form.querySelector('input[name=persona]:checked') || {}).value || 0, ps = sp[p % sp.length];
      $('p-name').textContent = $('r-name').value.trim() || 'Your name';
      $('p-college').textContent = $('r-college').value.trim() || '—';
      $('p-track').textContent = tr[i].track;
      $('p-mode').textContent = form.querySelector('input[name=mode]:checked').value;
      $('p-icon').textContent = ps.icon; $('p-persona').textContent = ps.hello;
      $('pass').dataset.look = s.look;
      $('p-id').textContent = passId();
      $('team-row').hidden = $('r-solo').checked;
      clearTimeout(qrT); qrT = setTimeout(drawQr, 250);
    };
    const pickTrack = (i) => { $('r-track').value = String(i); const r = $('r-p' + i); if (r) r.checked = true; updatePass(); };
    on(form, 'input', updatePass); on(form, 'change', (e) => {
      if (e.target.name === 'persona') $('r-track').value = e.target.value; /* persona i pairs with track i */
      if (e.target.id === 'r-track') { const r = $('r-p' + e.target.value); if (r) r.checked = true; }
      updatePass();
    });
    offs.push(() => clearTimeout(qrT));
    updatePass();
    if (!device.saveData) {
      const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
        if (!es.some((e) => e.isIntersecting)) return; io.disconnect();
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js', () => !!window.QRCode).then(() => { qrReady = true; drawQr(); }).catch(() => {});
      }, { rootMargin: '600px 0px' }) : null;
      if (io) { io.observe($('register')); offs.push(() => io.disconnect()); }
    }

    on(form, 'submit', async (e) => {
      e.preventDefault();
      const err = $('err'), ok = $('ok'), btn = $('r-submit'); ok.hidden = true;
      const miss = [];
      if (!$('r-name').value.trim()) miss.push('name');
      if (!/^\S+@\S+\.\S+$/.test($('r-email').value)) miss.push('a valid email');
      if (!$('r-college').value.trim()) miss.push('college');
      if (!$('r-ok').checked) miss.push('agreement to the code of conduct');
      if (miss.length) { err.textContent = 'Add your ' + miss.join(', ') + '.'; err.hidden = false; return; }
      err.hidden = true; updatePass();
      const i = +$('r-track').value;
      const data = {
        passId: $('p-id').textContent, name: $('r-name').value.trim(), email: $('r-email').value.trim(), phone: $('r-phone').value.trim(),
        college: $('r-college').value.trim(), track: tr[i].track, team: $('r-solo').checked ? '' : $('r-team').value.trim(),
        mode: form.querySelector('input[name=mode]:checked').value, persona: $('p-persona').textContent, theme: t.id, submittedAt: new Date().toISOString()
      };
      const r0 = btn.getBoundingClientRect();
      if (!S.formEndpoint) {
        ok.textContent = `${t.copy.passTitle} ${data.passId} generated. Demo mode: nothing was sent. Set formEndpoint in content.js.`; ok.hidden = false;
        decal(r0.left + r0.width / 2 - 40, r0.top - 30); thwip(); return;
      }
      const label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        ok.textContent = `You're in. Your pass ID is ${data.passId}. Download it for check-in.`; ok.hidden = false;
        decal(r0.left + r0.width / 2 - 40, r0.top - 30); thwip();
      } catch (x2) { err.textContent = 'Registration did not go through. Check your connection and try again.'; err.hidden = false; }
      finally { btn.disabled = false; btn.textContent = label; }
    });

    /* download / print: html2canvas loads on first use */
    const hint = $('p-hint');
    const snap = () => loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => !!window.html2canvas)
      .then(() => window.html2canvas($('pass'), { backgroundColor: null, scale: 2, useCORS: true }));
    on($('p-dl'), 'click', () => {
      hint.textContent = 'Preparing your pass…';
      snap().then((cv) => {
        const a = document.createElement('a'); a.download = $('p-id').textContent + '.png'; a.href = cv.toDataURL('image/png'); a.click();
        hint.textContent = 'Pass downloaded.';
      }).catch(() => { hint.textContent = 'Could not build the image here. Take a screenshot of the pass instead.'; });
    });
    on($('p-print'), 'click', () => {
      hint.textContent = 'Preparing your pass…';
      snap().then((cv) => {
        const w = window.open('', '_blank'); if (!w) { hint.textContent = 'Allow pop-ups to print the pass.'; return; }
        w.document.write(`<!doctype html><title>${$('p-id').textContent}</title><body style="margin:0;display:grid;place-items:center;min-height:100vh"><img src="${cv.toDataURL('image/png')}" style="max-width:100%" onload="print()"></body>`);
        w.document.close(); hint.textContent = '';
      }).catch(() => { hint.textContent = 'Could not build the image here. Use your browser\'s print instead.'; });
    });

    /* ---------- footer THWIP test ---------- */
    on($('thwip'), 'click', (e) => { const r = e.currentTarget.getBoundingClientRect(); decal(r.left + r.width / 2 - 50, r.top - 40, 'THWIP! 🕸️'); thwip(); haptic(15); });

    /* ---------- scroll animations: images, borders, type ----------
       Scroll-driven (animation-timeline: view()) so they play forwards scrolling down and backwards
       scrolling up. Without that support, an observer toggles .sm-on as elements enter and leave. */
    const FX = {
      'sm-a-img': '.sm-pan img, .sm-pan-fig .sm-bgimg, .sm-now-art, .sm-fwin',
      'sm-a-pop': '.sm-sheet-fig, .sm-bounty-stage img',
      'sm-a-tilt': '.sm-card, .sm-pass, .sm-prize',
      'sm-bd': '.sm-frame, .sm-prize, .sm-acc details, .sm-term, .sm-specials > div, .sm-now-card, .sm-day, .sm-pass, .sm-thwip-box',
      'sm-a-type': '.sm-h2',
      'sm-a-badge': '.sm-badge',
      'sm-a-word': '.sm-poster-word, .sm-bounty-word',
      'sm-a-num': '.sm-amt, .sm-specials b, .sm-stats b, .sm-fbox div:first-child dd',
      'sm-a-ink': '.sm-script span',
      'sm-a-hero': '.sm-hero-art, .sm-hero-copy'
    };
    if (!device.reduce) {
      const fxEls = [];
      Object.entries(FX).forEach(([cls, sel]) => app.querySelectorAll(sel).forEach((el) => { el.classList.add(cls); fxEls.push(el); }));
      const viewTL = !!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()'));
      if (!viewTL && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('sm-noview');
        const fio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('sm-on', e.isIntersecting)), { threshold: 0.15 });
        fxEls.forEach((el) => fio.observe(el));
        offs.push(() => { fio.disconnect(); document.documentElement.classList.remove('sm-noview'); });
      }
    }

    try { console.log('%cWith great power comes great code. 🕷️', 'font:700 14px monospace;color:#E11D48;background:#050608;padding:8px 12px;text-shadow:2px 2px #00F3FF'); } catch (e) {}

    return () => {
      offs.forEach((f) => f()); timers.forEach(clearTimeout); clearInterval(clock);
      helpers.audio = null;
    };
  }

  window.LAYOUTS = window.LAYOUTS || {};
  window.LAYOUTS[KEY] = { label: 'Spide Miles', type: 'Type 2', name: 'Spider-Verse comic fest page', render, mount };
})();
