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
        if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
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

  /* ---------- auto scroll (button in the theme bar) ---------- */
  const autoScroll = (() => {
    let raf = 0, last = 0, acc = 0, lastSet = -1;
    const speed = () => (device.mobile ? 55 : 80); /* px per second */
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
        last = 0; acc = 0; lastSet = -1; raf = requestAnimationFrame(frame); renderTools();
      },
      stop() { if (!raf) return; cancelAnimationFrame(raf); raf = 0; renderTools(); },
      toggle() { raf ? api.stop() : api.start(); }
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

  /* Themes ordered by design type (Type 1 first, then Type 2 …). Themes whose layout file isn't loaded are skipped. */
  const TYPES = Object.keys(LAYOUTS);
  const TH = TYPES.flatMap((k) => window.THEMES.filter((t) => (t.layout || 'type1') === k));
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
    const k = TYPES[(TYPES.indexOf(theme.layout || 'type1') + 1) % TYPES.length];
    const t = TH.find((x) => (x.layout || 'type1') === k); if (t) setTheme(t);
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
        else if (b.dataset.act === 'sound' && helpers.audio) { helpers.audio.toggle(); renderTools(); }
      };
      document.addEventListener('keydown', (e) => {
        if (e.target.matches('input,select,textarea')) return;
        if (e.key === '[') step(-1);
        if (e.key === ']') step(1);
      });
    }
    const key = theme.layout || 'type1', inType = TH.filter((x) => (x.layout || 'type1') === key);
    const multi = TYPES.length > 1;
    haptic(8);
    bar.innerHTML = `
      <button class="arw" type="button" data-go="-1" aria-label="Previous design">‹</button>
      <button class="type" type="button" data-type="1" ${multi ? '' : 'disabled'} title="${multi ? 'Jump to next design type' : 'Only one design type so far'}">${esc(LAYOUTS[key].label)}</button>
      <span class="cur"><span class="sw" aria-hidden="true">${[theme.vars.bg, theme.vars.acc, theme.vars.hi, theme.vars.fg].map((c) => `<i style="background:${c}"></i>`).join('')}</span><b>${esc(theme.label)}</b><small>${inType.indexOf(theme) + 1}/${inType.length}</small></span>
      <button class="arw" type="button" data-go="1" aria-label="Next design">›</button>
      <span class="sep" aria-hidden="true"></span>
      <button class="tool" type="button" data-act="sound" aria-label="Background sound"></button>
      <button class="tool" type="button" data-act="scroll" aria-label="Auto scroll"></button>`;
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
  }

  setTheme(theme, { silent: !params.get('theme') });
})();
