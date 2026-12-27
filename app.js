/* =====================================================================
   CORE — applies the active theme, renders it with its design type
   (layouts/*.js) and draws the theme bar. Event content lives in content.js.
   ===================================================================== */
(function () {
  const S = window.SITE, LAYOUTS = window.LAYOUTS || {};
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  /* ---------- device profile (Android-first) ----------
     mobile   : phone-width screen → phone video files, lighter effects
     touch    : finger input → bigger targets, no hover-only effects
     saveData : Android Data Saver / 2G → no autoplay, posters only
     lite     : ≤4 GB RAM or ≤4 cores → drop blur/blend/animated grain, fewer particles */
  const conn = navigator.connection || {};
  const mq = (q) => !!(window.matchMedia && matchMedia(q).matches);
  const device = {
    mobile: mq('(max-width: 760px)'),
    touch: mq('(pointer: coarse)'),
    saveData: !!conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''),
    reduce: mq('(prefers-reduced-motion: reduce)')
  };
  device.lite = device.saveData || (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
  const rc = document.documentElement.classList;
  rc.toggle('is-touch', device.touch); rc.toggle('lite', device.lite); rc.toggle('save-data', device.saveData);
  const haptic = (pattern) => { if (device.reduce || !device.touch) return; try { navigator.vibrate && navigator.vibrate(pattern); } catch (e) {} };
  const vsrc = (v) => (v ? (device.mobile && v.mobile ? v.mobile : v.src) : '');

  /* Android keyboard: hide the floating bar while typing so it never covers a field */
  if (device.touch) {
    document.addEventListener('focusin', (e) => { if (e.target.matches('input,select,textarea')) document.body.classList.add('kb'); });
    document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input,select,textarea')) document.body.classList.remove('kb'); }, 120));
  }

  /* layouts with sound set helpers.audio = { on(), toggle() } in mount() and call helpers.onAudio() when it changes */
  const helpers = { $, esc, pad, store, device, haptic, vsrc, audio: null, onAudio: () => renderTools() };

  /* ---------- smooth wheel scrolling (mouse / trackpad only) ----------
     Native wheel steps jump ~100px per notch, which reads as "steppy". This eases toward the
     target instead. Skipped on touch screens (native momentum is already smooth) and for reduced motion. */
  const smooth = (() => {
    let target = 0, cur = 0, raf = 0, last = 0, lastSet = -1;
    const maxY = () => document.documentElement.scrollHeight - innerHeight;
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const frame = (now) => {
      /* user grabbed the scrollbar or pressed a key mid-glide: let go */
      if (lastSet >= 0 && Math.abs(scrollY - lastSet) > 3) return stop();
      const dt = Math.min(64, now - (last || now)); last = now;
      cur += (target - cur) * (1 - Math.pow(1 - 0.14, dt / 16.67));
      if (Math.abs(target - cur) < 0.5) cur = target;
      window.scrollTo({ top: cur, behavior: 'instant' }); lastSet = scrollY;
      if (cur === target) return stop();
      raf = requestAnimationFrame(frame);
    };
    /* let inner scroll boxes (code blocks, menus) scroll themselves */
    const innerScrolls = (el, dy) => {
      for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        const oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) {
          if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true;
        }
      }
      return false;
    };
    if (!device.touch && !device.reduce) {
      window.addEventListener('wheel', (e) => {
        if (e.ctrlKey || e.defaultPrevented || rc.contains('gated') || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
        if (innerScrolls(e.target, dy)) return;
        e.preventDefault();
        autoScroll.stop();
        if (!raf) { cur = target = scrollY; last = 0; lastSet = -1; }
        target = Math.max(0, Math.min(maxY(), target + dy));
        if (!raf) raf = requestAnimationFrame(frame);
      }, { passive: false });
      /* anchor links use CSS smooth scrolling; don't fight it */
      document.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) stop(); });
    }
    return { stop };
  })();

  /* ---------- anchor links land on their target ----------
     Sections below are rendered lazily (content-visibility), so they grow while a smooth scroll
     is under way and the browser stops short of the target. Once the scroll settles, re-aim. */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    const el = a && a.hash.length > 1 && document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!el) return;
    let tries = 0, t = 0;
    const done = () => { clearTimeout(t); removeEventListener('scroll', settle); removeEventListener('touchstart', done); };
    const check = () => {
      const off = el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
      const atEnd = scrollY >= document.documentElement.scrollHeight - innerHeight - 1;
      if (Math.abs(off) > 2 && !(off > 0 && atEnd) && ++tries < 4) el.scrollIntoView({ behavior: device.reduce ? 'auto' : 'smooth' });
      else done();
    };
    const settle = () => { clearTimeout(t); t = setTimeout(check, 160); };
    addEventListener('scroll', settle, { passive: true });
    addEventListener('touchstart', done, { passive: true }); /* the user took over */
    settle();
  });

  /* ---------- auto scroll (button in the theme bar) ---------- */
  const autoScroll = (() => {
    let raf = 0, last = 0, acc = 0, lastSet = -1;
    /* speed chip beside the button cycles these multipliers; the choice is remembered */
    const SPEEDS = [0.5, 1, 1.5, 2, 3];
    let mult = SPEEDS.includes(+store.get('ev-scroll-speed')) ? +store.get('ev-scroll-speed') : 1;
    const speed = () => (device.mobile ? 55 : 80) * mult; /* px per second */
    const frame = (now) => {
      if (lastSet >= 0 && Math.abs(scrollY - lastSet) > 3) return api.stop(); /* user scrolled themselves */
      const dt = Math.min(64, now - (last || now)); last = now;
      acc += speed() * dt / 1000;
      const step = Math.floor(acc);
      if (step) { acc -= step; window.scrollTo({ top: scrollY + step, behavior: 'instant' }); }
      lastSet = scrollY;
      if (scrollY >= document.documentElement.scrollHeight - innerHeight - 1) return api.stop();
      raf = requestAnimationFrame(frame);
    };
    const userStop = (e) => { if (raf && !(e.target.closest && e.target.closest('#tbar'))) api.stop(); };
    ['touchstart', 'pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, userStop, { passive: true }));
    const api = {
      on: () => !!raf,
      start() {
        smooth.stop();
        if (scrollY >= document.documentElement.scrollHeight - innerHeight - 1) window.scrollTo({ top: 0, behavior: 'instant' });
        last = 0; acc = 0; lastSet = -1; rc.add('autoscrolling'); /* scroll snapping would hold the slow glide in place */
        raf = requestAnimationFrame(frame); renderTools();
      },
      stop() { if (!raf) return; cancelAnimationFrame(raf); raf = 0; rc.remove('autoscrolling'); renderTools(); },
      toggle() { raf ? api.stop() : api.start(); },
      speed: () => mult,
      nextSpeed() { mult = SPEEDS[(SPEEDS.indexOf(mult) + 1) % SPEEDS.length]; store.set('ev-scroll-speed', String(mult)); renderTools(); }
    };
    return api;
  })();

  /* ---------- motion: hero entrance, scroll reveals, pause off-screen animation ---------- */
  let motionOff = null;
  function motion() {
    if (motionOff) motionOff();
    const app = $('app'), ios = [];
    motionOff = () => ios.forEach((o) => o.disconnect());
    if (!('IntersectionObserver' in window)) return;

    /* sections that are off-screen stop their looping CSS animations (marquee, grain, spinning art) */
    const vis = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting)), { rootMargin: '100px 0px' });
    app.querySelectorAll('header, section, footer').forEach((s) => vis.observe(s));
    ios.push(vis);

    if (device.reduce) return;
    rc.add('motion');

    /* hero: staggered entrance on load */
    const hero = app.querySelector('header');
    if (hero) {
      hero.querySelectorAll('.kick, h1, .tag, .pitch, .t2-heavy span, .t2-text, .count, .t2-count, .ctas, .chips > *, figure, aside > *')
        .forEach((el, i) => { el.classList.add('mo-hero'); el.style.setProperty('--md', `${Math.min(i, 14) * 70 + 80}ms`); });
    }

    /* everything below the hero: reveal as it scrolls into view */
    const els = new Set();
    app.querySelectorAll('section .in > *, footer .in > *, section.mg-opening > *').forEach((el) => els.add(el));
    /* cards in grids/lists cascade one after another */
    app.querySelectorAll('section div, section ul, section ol').forEach((box) => {
      const n = box.children.length;
      if (n < 2 || n > 14) return;
      const d = getComputedStyle(box).display;
      if (d !== 'grid' && d !== 'flex' && box.tagName === 'DIV') return;
      if (box.closest('form, pre, .t2-count, .count, .t2-barcode')) return;
      [...box.children].forEach((c, i) => { els.add(c); c.style.setProperty('--md', `${i * 70}ms`); });
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('mo-in'); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => {
      if (el.matches('script, style, [hidden]')) return;
      el.classList.add('mo'); io.observe(el);
    });
    ios.push(io);
  }
  const params = new URLSearchParams(location.search);

  /* Themes ordered by design type (Type 1 first, then Type 2 …). A layout joins a design type with
     `type: 'Type 2'` on its LAYOUTS entry (default: its own label). Themes whose layout file isn't loaded are skipped. */
  const typeOf = (t) => { const L = LAYOUTS[t.layout || 'type1']; return L && (L.type || L.label); };
  const TYPES = [...new Set(Object.values(LAYOUTS).map((L) => L.type || L.label))];
  const TH = TYPES.flatMap((g) => window.THEMES.filter((t) => typeOf(t) === g));
  const byId = (id) => TH.find((t) => t.id === id);

  let theme = byId(params.get('theme')) || byId(store.get('ev-theme')) || byId(S.defaultTheme) || TH[0];
  let cleanup = null;

  let lastKeys = [];
  function applyTokens(t) {
    const root = document.documentElement, v = Object.assign({ herobg: '' }, t.vars);
    lastKeys.filter((k) => !(k in v)).forEach((k) => root.style.removeProperty('--' + k)); /* drop tokens the previous design set */
    lastKeys = Object.keys(v);
    Object.entries(v).forEach(([k, val]) => (val ? root.style.setProperty('--' + k, val) : root.style.removeProperty('--' + k)));
    root.dataset.tex = t.tex;
    root.dataset.theme = t.id;
    let link = $('theme-fonts');
    if (!link) { link = document.createElement('link'); link.rel = 'stylesheet'; link.id = 'theme-fonts'; document.head.appendChild(link); }
    if (link.href !== t.fonts) link.href = t.fonts;
    document.title = `${t.name.join(' ')} · ${S.event.dates}`;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t.vars.bg2;
  }

  /* keeps typed form values when switching themes */
  const readForm = () => { const o = {}; document.querySelectorAll('#app input, #app select').forEach((el) => { if (el.id) o[el.id] = /checkbox|radio/.test(el.type) ? el.checked : el.value; }); return o; };
  const writeForm = (o) => Object.entries(o).forEach(([id, v]) => { const el = $(id); if (!el) return; if (/checkbox|radio/.test(el.type)) el.checked = v; else el.value = v; });

  function setTheme(t, opts = {}) {
    const saved = readForm();
    if (cleanup) cleanup();
    theme = t;
    const L = LAYOUTS[t.layout || 'type1'];
    applyTokens(t);
    const app = $('app');
    app.className = 'l-' + (t.layout || 'type1');
    app.innerHTML = L.render(t, S, helpers);
    writeForm(saved);
    helpers.audio = null;
    cleanup = L.mount(t, S, helpers) || null;
    motion();
    if (saved['r-name'] !== undefined) $('form')?.dispatchEvent(new Event('input'));
    store.set('ev-theme', t.id);
    if (!opts.silent) { try { const u = new URL(location.href); u.searchParams.set('theme', t.id); history.replaceState(null, '', u); } catch (e) {} }
    renderBar();
  }

  /* ---------- theme bar ---------- */
  const barOn = S.showThemeBar && params.get('bar') !== '0';
  const step = (d) => setTheme(TH[(TH.indexOf(theme) + d + TH.length) % TH.length]);
  const nextType = () => {
    const g = TYPES[(TYPES.indexOf(typeOf(theme)) + 1) % TYPES.length];
    const t = TH.find((x) => typeOf(x) === g); if (t) setTheme(t);
  };

  function renderBar() {
    if (!barOn) return;
    let bar = $('tbar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tbar'; bar.className = 'tbar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Change design');
      document.body.appendChild(bar); document.body.classList.add('has-bar');
      bar.onclick = (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.go) step(+b.dataset.go);
        else if (b.dataset.type) nextType();
        else if (b.dataset.act === 'scroll') autoScroll.toggle();
        else if (b.dataset.act === 'speed') autoScroll.nextSpeed();
        else if (b.dataset.act === 'sound' && helpers.audio) { helpers.audio.toggle(); renderTools(); }
      };
      document.addEventListener('keydown', (e) => {
        if (e.target.matches('input,select,textarea')) return;
        if (e.key === '[') step(-1);
        if (e.key === ']') step(1);
      });
    }
    const grp = typeOf(theme), inType = TH.filter((x) => typeOf(x) === grp);
    const multi = TYPES.length > 1;
    haptic(8);
    bar.innerHTML = `
      <button class="arw" type="button" data-go="-1" aria-label="Previous design">‹</button>
      <button class="type" type="button" data-type="1" ${multi ? '' : 'disabled'} title="${multi ? 'Jump to next design type' : 'Only one design type so far'}">${esc(grp)}</button>
      <span class="cur"><span class="sw" aria-hidden="true">${[theme.vars.bg, theme.vars.acc, theme.vars.hi, theme.vars.fg].map((c) => `<i style="background:${c}"></i>`).join('')}</span><b>${esc(theme.label)}</b><small>${inType.indexOf(theme) + 1}/${inType.length}</small></span>
      <button class="arw" type="button" data-go="1" aria-label="Next design">›</button>
      <span class="sep" aria-hidden="true"></span>
      <button class="tool" type="button" data-act="sound" aria-label="Background sound"></button>
      <button class="tool" type="button" data-act="scroll" aria-label="Auto scroll"></button>
      <button class="tool spd" type="button" data-act="speed"></button>`;
    renderTools();
  }

  /* sound + auto-scroll buttons change state often (sometimes mid-click), so they are
     updated in place rather than rebuilt; rebuilding would swallow the click in progress */
  function renderTools() {
    const bar = $('tbar'); if (!bar) return;
    const snd = bar.querySelector('[data-act=sound]'), scr = bar.querySelector('[data-act=scroll]');
    if (snd) {
      const a = helpers.audio, on = !!(a && a.on());
      snd.hidden = !a;
      snd.classList.toggle('on', on); snd.setAttribute('aria-pressed', String(on));
      snd.title = on ? 'Mute background sound' : 'Play background sound';
      snd.innerHTML = on ? '♪' : '<s>♪</s>';
    }
    if (scr) {
      const on = autoScroll.on();
      scr.classList.toggle('on', on); scr.setAttribute('aria-pressed', String(on));
      scr.title = on ? 'Stop auto scroll' : 'Auto scroll the page';
      scr.textContent = on ? '❚❚' : '⇣';
    }
    const spd = bar.querySelector('[data-act=speed]');
    if (spd) {
      const m = autoScroll.speed();
      spd.textContent = m + '×';
      spd.setAttribute('aria-label', `Auto scroll speed ${m} times, press to change`);
      spd.title = `Auto-scroll speed: ${m}× (click to change)`;
    }
  }

  /* ---------- entry screen ("press to enter") ----------
     Per-theme text and exit style live in gates.js. The click on Enter counts as the user
     gesture browsers require before sound, so video themes start with audio straight away.
     Shown on first page load only — switching themes from the bar never brings it back. */
  function openGate() {
    const mode = S.gate === undefined ? 'always' : S.gate;
    if (!mode || mode === 'off' || params.get('gate') === '0') return;
    try { if (mode === 'session' && sessionStorage.getItem('ev-entered')) return; } catch (e) {}

    const t = theme, G = Object.assign({}, (window.GATES || {})[t.id]);
    const im = t.images || {}, type2 = (t.layout || 'type1') !== 'type1';
    const hasSound = !!helpers.audio;
    const poster = (im.video && im.video.poster) || (im.heroVideo && im.heroVideo.poster) || im.hero;
    const cfg = {
      kicker: G.kicker || `${S.event.dates} · ${S.event.where}`,
      title: G.title || t.name.join(' '),
      sub: G.sub || t.tagline || '',
      enter: G.enter || 'Enter',
      mute: G.mute || 'Enter without sound',
      hint: G.hint || ('Press Enter ↵' + (hasSound ? ' · Best with sound 🎧' : '')),
      glyph: G.glyph !== undefined ? G.glyph : (t.glyphs || [''])[0],
      image: G.image === false ? '' : (G.image || (type2 ? poster : '')),
      style: G.style || (type2 ? 'glitch' : 'curtain'),
      scramble: !!G.scramble && !device.reduce
    };

    const gate = document.createElement('div');
    gate.id = 'gate'; gate.className = `gate gate--${cfg.style}`;
    gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-modal', 'true'); gate.setAttribute('aria-labelledby', 'gate-t');
    gate.innerHTML = `
      <i class="gate-p gate-p1 tex" aria-hidden="true"></i><i class="gate-p gate-p2 tex" aria-hidden="true"></i>
      ${cfg.image ? `<div class="gate-img" aria-hidden="true" style="background-image:url('${esc(cfg.image)}')"></div>` : ''}
      <div class="gate-glyph disp" aria-hidden="true">${esc(cfg.glyph)}</div>
      <div class="gate-in">
        <p class="mono gate-k">${esc(cfg.kicker)}</p>
        <p class="disp gate-t" id="gate-t">${esc(cfg.title)}</p>
        ${cfg.sub ? `<p class="gate-s">${esc(cfg.sub)}</p>` : ''}
        <div class="gate-load" aria-hidden="true"><i></i></div>
        <div class="gate-acts">
          <button class="btn gate-go" type="button">${esc(cfg.enter)}</button>
          ${hasSound && !device.mobile ? `<button class="gate-mute mono" type="button" data-gate-mute>${esc(cfg.mute)}</button>` : ''}
        </div>
        <p class="mono gate-hint">${esc(cfg.hint)}</p>
      </div>`;
    document.body.appendChild(gate);
    rc.add('gated');
    const behind = [$('app'), $('tbar')].filter(Boolean);
    behind.forEach((el) => el.setAttribute('inert', ''));
    const go = gate.querySelector('.gate-go');
    requestAnimationFrame(() => { gate.classList.add('ready'); go.focus({ preventScroll: true }); });

    /* title decodes from noise */
    if (cfg.scramble) {
      const el = $('gate-t'), final = cfg.title, chars = '!<>-_\\/[]{}—=+*^?#01ABCDEFX';
      const t0 = performance.now(), dur = 1100;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur), keep = Math.floor(p * final.length);
        el.textContent = final.split('').map((ch, i) => (i < keep || ch === ' ' ? ch : chars[(Math.random() * chars.length) | 0])).join('');
        if (p < 1 && gate.isConnected) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    /* loading bar: fonts + the main video/image, capped at 4.5 s so nobody waits on a slow network */
    const bar = gate.querySelector('.gate-load i'), jobs = [];
    if (document.fonts && document.fonts.ready) jobs.push(document.fonts.ready);
    const mainVid = document.querySelector('#vid-bg, #vid-hero');
    [mainVid, $('theme-audio')].forEach((m) => {
      if (m) jobs.push(new Promise((r) => { if (m.readyState >= 3) r(); else { m.addEventListener('canplay', r, { once: true }); m.addEventListener('error', r, { once: true }); } }));
    });
    if (cfg.image) jobs.push(new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = cfg.image; }));
    let done = 0;
    const step = () => { done++; bar.style.transform = `scaleX(${0.15 + 0.85 * done / Math.max(1, jobs.length)})`; };
    bar.style.transform = 'scaleX(.15)';
    Promise.race([Promise.all(jobs.map((j) => j.then(step, step))), new Promise((r) => setTimeout(r, 4500))])
      .then(() => { bar.style.transform = 'scaleX(1)'; gate.classList.add('loaded'); });

    let leaving = false;
    const enter = (withSound, ev) => {
      if (leaving) return; leaving = true;
      store.set('ev-sound', withSound ? '1' : '0');
      try { sessionStorage.setItem('ev-entered', '1'); } catch (e) {}
      /* iris closes toward the click point */
      const r = go.getBoundingClientRect();
      const x = ev && ev.clientX ? ev.clientX : r.left + r.width / 2, y = ev && ev.clientY ? ev.clientY : r.top + r.height / 2;
      gate.style.setProperty('--gx', x + 'px'); gate.style.setProperty('--gy', y + 'px');
      haptic([20, 40, 30]);
      behind.forEach((el) => el.removeAttribute('inert'));
      rc.remove('gated');
      gate.classList.add('out');
      const end = () => { gate.remove(); window.removeEventListener('keydown', key, true); window.removeEventListener('pointerdown', press, true); };
      setTimeout(end, device.reduce ? 350 : 1400);
    };
    /* runs before the layout's own "first gesture" listener (window capture beats document capture),
       so the sound preference is stored before the page decides whether to play audio */
    const press = (e) => {
      if (leaving) return;
      if (e.target.closest('[data-gate-mute]')) { store.set('ev-sound', '0'); return; }
      if (e.target.closest('.gate-go')) store.set('ev-sound', '1');
    };
    window.addEventListener('pointerdown', press, true);
    gate.addEventListener('click', (e) => {
      if (e.target.closest('.gate-go')) enter(true, e);
      else if (e.target.closest('[data-gate-mute]')) enter(false, e);
    });
    const key = (e) => {
      if (leaving) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const quiet = !!(document.activeElement && document.activeElement.matches('[data-gate-mute]'));
        store.set('ev-sound', quiet ? '0' : '1'); /* stored before the layout's gesture listener reads it */
        enter(!quiet);
      } else if (e.key === 'Escape') { store.set('ev-sound', '0'); enter(false); }
    };
    window.addEventListener('keydown', key, true);
  }

  /* ---------- background preload of every design ----------
     Once the page has loaded, fetch the other designs' images, Latin font files and any extra files
     a layout lists (LAYOUTS[k].prefetch), nearest designs in bar order first, a few at a time.
     Videos and music are left out. Skipped under Data Saver / 2G. */
  function preloadDesigns() {
    if (device.saveData) return;
    const seen = new Set(), jobs = [];
    const add = (url, run) => { if (url && !seen.has(url)) { seen.add(url); jobs.push(() => run(url).catch(() => {})); } };
    const media = /\.(mp4|webm|mov|m4v|mp3|m4a|ogg|wav)(\?|$)/i, pic = /\.(jpe?g|png|webp|avif|gif|svg)(\?|$)/i;
    const pics = (o, out = []) => {
      if (typeof o === 'string') { if (pic.test(o) && !media.test(o)) out.push(o); }
      else if (o && typeof o === 'object') Object.values(o).forEach((v) => pics(v, out));
      return out;
    };
    const get = (u) => fetch(u, { mode: new URL(u, location.href).origin === location.origin ? 'same-origin' : 'no-cors' });
    /* Google Fonts: the CSS lists one file per script subset; take the Latin ones, which every design's text uses */
    const font = (u) => fetch(u, { mode: 'cors' }).then((r) => r.text()).then((css) => {
      const files = [...css.matchAll(/\/\*\s*latin\s*\*\/[^}]*?url\(([^)]+\.woff2)\)/g)].map((m) => m[1]);
      return Promise.all(files.filter((f) => !seen.has(f) && seen.add(f)).map((f) => fetch(f, { mode: 'cors' }))); /* designs share some fonts */
    });
    const i0 = TH.indexOf(theme);
    const order = TH.map((t, i) => [t, Math.min(Math.abs(i - i0), TH.length - Math.abs(i - i0))]).sort((a, b) => a[1] - b[1]).map(([t]) => t);
    order.forEach((t) => {
      add(t.fonts, font);
      ((LAYOUTS[t.layout || 'type1'] || {}).prefetch || []).forEach((u) => add(u, get));
      pics([t.images, t.media, t.globe]).forEach((u) => add(u, get));
    });
    let next = 0;
    const worker = () => (next < jobs.length ? jobs[next++]().then(worker) : null);
    for (let k = 0; k < 4; k++) worker(); /* four downloads at a time */
  }
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1));
  const startPreload = () => setTimeout(() => idle(preloadDesigns, { timeout: 3000 }), 1500);
  if (document.readyState === 'complete') startPreload(); else window.addEventListener('load', startPreload, { once: true });

  /* phones: sound on by default (it still starts only after the first tap, as browsers require) */
  if (device.mobile && store.get('ev-sound') === null) store.set('ev-sound', '1');

  setTheme(theme, { silent: !params.get('theme') });
  openGate();
})();
