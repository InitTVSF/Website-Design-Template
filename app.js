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

  const helpers = { $, esc, pad, store, device, haptic, vsrc };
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
    cleanup = L.mount(t, S, helpers) || null;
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
      bar.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) step(+b.dataset.go); else if (b.dataset.type) nextType(); };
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
      <button class="arw" type="button" data-go="1" aria-label="Next design">›</button>`;
  }

  setTheme(theme, { silent: !params.get('theme') });
})();
