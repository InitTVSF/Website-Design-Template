/* =====================================================================
   DESIGN TYPE 2 — character-led page
   Sections: nav + sigil, poster hero (giant title, portrait, manifesto, brief),
   command terminal, dossier, protocol (schedule as code), units (tracks),
   spoils (prizes), side quests, registration + decree, FAQ, footer + reflex trial.
   Easter eggs and quests are driven by the theme's `character` block.
   ===================================================================== */
(function () {
  const ui = { track: 0 };

  /* [[text]] in theme copy becomes a click-to-reveal redaction */
  const redact = (s, esc) => esc(s).replace(/\[\[(.+?)\]\]/g, '<button type="button" class="redact" aria-label="Classified. Tap to reveal">$1</button>');
  const snake = (s) => s.toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');

  function protocol(c, S, esc) {
    const out = [];
    c.protoHead.forEach((l) => out.push(`<span class="c">${esc(c.cm)} ${esc(l)}</span>`));
    out.push(`<span class="c">${esc(c.cm)} ${'='.repeat(44)}</span>`, '', `<span class="l">_START:</span>`);
    S.timeline.forEach((d) => {
      out.push(`<span class="c">  ${esc(c.cm)} ---- ${esc(d.label.toUpperCase())} · ${esc(d.date.toUpperCase())} · ${esc(d.title.toUpperCase())} ----</span>`);
      d.items.forEach(([tm, title, note]) => {
        let fn = c.prefix + snake(title);
        if (!c.upper) fn = fn.toLowerCase() + '()';
        const instr = `  ${c.op} ${fn}`;
        out.push(`<span class="o">${esc(instr.padEnd(34))}</span><span class="c">${esc(c.cm)} ${esc(tm)}  ${esc(note)}</span>`);
      });
      out.push('');
    });
    out.push(`<span class="o">  ${esc(c.protoEnd)}</span>`);
    return out.map((l, i) => `<span class="ln">${String(i + 1).padStart(2, '0')}</span>${l}`).join('\n');
  }

  /* <video> markup shared by both templates: phone source on phones, poster frame,
     no autoplay attribute (mount() plays it only while on screen, never on Data Saver).
     preload 'auto' = hero video, loads at once; anything else waits in data-src until it nears the screen */
  const makeVtag = (h) => (id, v, preload = 'metadata') => !v ? '' :
    `<video id="${id}" class="t2-autovid" ${preload === 'auto' ? 'src' : 'data-src'}="${h.esc(h.vsrc(v))}"${v.poster ? ` poster="${h.esc(v.poster)}"` : ''} muted loop playsinline disablepictureinpicture preload="${h.device.saveData || preload !== 'auto' ? 'none' : 'auto'}"></video>`;
  const makeSound = (h) => (id) => `<button type="button" class="t2-sound mono" data-vid="${id}" aria-pressed="false">${h.device.saveData ? '▶ Play' : '♪ Sound off'}</button>`;

  function render(t, S, h) {
    const { esc, pad } = h;
    const vtag = makeVtag(h), sound = makeSound(h);
    /* alternate templates (layouts/type2-*.js) share this file's mount() */
    const tpl = (window.T2_TEMPLATES || {})[t.character.template];
    if (tpl) return tpl(t, S, h, { redact, protocol, vtag, sound });
    const c = t.character, nm = t.name.join(''), im = t.images || {};
    const v = im.video, tall = v && v.h > v.w, bgVid = v && v.mode === 'background';
    const soundBtn = sound;
    let n = 0; /* section numbers follow page order */
    const L = (_, txt) => `<p class="mono kick">${esc(t.sec)} ${pad(++n)} // ${esc(txt)}</p>`;
    return `
<nav class="nav g" id="nav">
  <div class="in">
    <button type="button" class="sigil disp" id="sigil" aria-label="Sigil">${esc(t.glyphs[0])}</button><a class="logo disp" href="#top">${esc(nm)}</a>
    <div class="links" id="links"><a href="#dossier">Dossier</a><a href="#protocol">Schedule</a><a href="#units">Tracks</a>${im.gallery ? '<a href="#archive">Archive</a>' : ''}<a href="#quests">Side quests</a><a href="#faq">FAQ</a></div>
    <a class="btn" href="#register">Register</a>
    <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="links" aria-label="Menu">☰</button>
  </div>
</nav>

<header class="t2hero g tex" id="top" data-title="${esc(c.titlePos)}">
  ${bgVid ? `<div class="t2-bgvid" aria-hidden="true">${vtag('vid-bg', v, 'auto')}<div class="t2-bgfx"></div></div>${soundBtn('vid-bg')}` : ''}
  <div class="t2-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="in t2-stage">
    <h1 class="t2-giant disp${im.title ? ' fill' : ''}" style="--len:${c.giant.length}${im.title ? `;--fill:url('${esc(im.title)}')` : ''}">${esc(c.giant)}</h1>
    <div class="t2-manifesto">
      <p class="mono kick">${esc(c.kicker)}</p>
      <p class="t2-heavy">${c.heavy.map((w) => `<span>${esc(w)}</span>`).join('')}</p>
      <p class="t2-text">${esc(c.manifesto)}</p>
    </div>
    <figure class="t2-figure${im.hero ? ' photo' : ''}" id="figure">${im.hero ? `<img src="${esc(im.hero)}" alt="${esc(t.label)} key art" fetchpriority="high" decoding="async" style="object-position:${esc(im.heroPos || '50% 50%')}">` : t.art}</figure>
    <aside class="t2-brief">
      <h2 class="disp">${esc(c.brief)}</h2>
      <p class="t2-meta mono"><span>${esc(S.event.dates)}</span><b>10:00 IST</b><span>${esc(S.event.where)}</span></p>
      <p>${esc(c.briefText)}</p>
      <p class="mono t2-cl">${esc(c.countLabel)}</p>
      <div class="t2-count" aria-label="${esc(c.countLabel)}"><b id="cd-d">00</b><i>:</i><b id="cd-h">00</b><i>:</i><b id="cd-m">00</b><i>:</i><b id="cd-s">00</b></div>
      <div class="ctas"><a class="btn" href="#register">▶ Register</a><a class="btn alt" href="#dossier">Read the dossier</a></div>
    </aside>
  </div>
</header>

<section class="t2term g" aria-label="Terminal">
  <form class="in" id="term" autocomplete="off">
    <label for="term-in" class="mono">${esc(t.id)}@event:~$</label>
    <input id="term-in" name="cmd" placeholder="${esc(c.termPrompt)}" spellcheck="false" autocapitalize="off" autocorrect="off" enterkeyhint="send">
    <output id="term-out" class="mono" aria-live="polite">Type <b>help</b>. Some commands are not listed.</output>
  </form>
</section>

<section class="sec g" id="dossier">
  <div class="in">
    <div class="sec-head"><div>${L(1, 'Dossier')}<h2 class="disp">The file</h2></div><p>${esc(t.tagline)}</p></div>
    <div class="t2-dossier${im.dossier ? ' has-photo' : ''}">
      ${im.dossier ? `<figure class="t2-mug"><img src="${esc(im.dossier)}" alt="" loading="lazy"><figcaption class="mono">Exhibit A</figcaption></figure>` : ''}
      <div class="t2-file">
        <p class="mono t2-filehead">${esc(c.file)}</p>
        <dl>${c.fields.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${redact(v, esc)}</dd>`).join('')}</dl>
        <p class="t2-trans"><span class="mono">Transmission</span>${redact(c.transmission, esc)}</p>
        <div class="t2-barcode" aria-hidden="true"></div>
      </div>
      <div class="t2-stats">${c.stats.map(([k, v]) => `
        <div class="t2-stat"><span class="mono">${esc(k)}</span><div class="t2-bar"><i style="--v:${v}%"></i></div><b class="disp">${v}</b></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sec g tex alt-bg" id="protocol">
  <div class="in">
    <div class="sec-head"><div>${L(2, 'Schedule')}<h2 class="disp">The protocol</h2></div><p>The full timeline, compiled. All times IST.</p></div>
    <div class="t2-proto${im.protocol ? ' has-img' : ''}">
      <div class="t2-code"><pre>${protocol(c, S, esc)}<span class="caret"></span></pre></div>
      ${im.protocol ? `<img class="t2-proto-img" src="${esc(im.protocol)}" alt="" loading="lazy">` : ''}
    </div>
  </div>
</section>
${v && !bgVid ? `
<section class="sec g" id="transmission">
  <div class="in t2-trans-wrap${tall ? ' tall' : ''}">
    <div class="sec-head"><div>${L(3, 'Transmission')}<h2 class="disp">${esc(v.label)}</h2></div><p>Intercepted footage. Turn your sound on.</p></div>
    <figure class="t2-video" style="aspect-ratio:${v.w}/${v.h}">
      ${vtag('vid-tx', v)}
      <figcaption class="mono"><span>● REC</span><span>${esc(t.label)} / ${tall ? 'VERTICAL FEED' : 'WIDE FEED'}</span></figcaption>
      ${soundBtn('vid-tx')}
    </figure>
  </div>
</section>` : ''}

<section class="sec g" id="units">
  <div class="in">
    <div class="sec-head"><div>${L(3, 'Tracks')}<h2 class="disp">${esc(c.unitsTitle)}</h2></div><p>Pick one when you register. Each has its own prize.</p></div>
    <div class="t2-units">${S.tracks.map((tr, i) => `
      <article class="t2-unit"><span class="t2-num disp">${esc(t.glyphs[i])}</span>
        <p class="mono">${esc(c.unitWord)} ${pad(i + 1)} · ${esc(tr.team)}</p>
        <h3 class="disp">${esc(t.personas[i])}</h3><p class="t2-tr">${esc(tr.track)}</p>
        <p class="t2-stack">${esc(tr.stack)}</p><b class="t2-prize">${esc(tr.bounty)}</b></article>`).join('')}
    </div>
  </div>
</section>

<section class="sec g tex alt-bg" id="spoils">
  <div class="in">
    <div class="sec-head"><div>${L(4, 'Prizes')}<h2 class="disp">${esc(c.spoilsTitle)}</h2></div><p>${esc(S.prizeIntro)}</p></div>
    <div class="t2-spoils">
      <div class="t2-big"><span class="mono">Total</span><b class="disp">${esc(S.prizeTitle.split(' ')[0])}</b></div>
      ${S.prizes.map((p) => `<div><span class="mono">${esc(p.who)}</span><b class="disp">${esc(p.amount)}</b><p>${esc(p.note)}</p></div>`).join('')}
      ${S.specials.map(([a, l]) => `<div class="sm"><b class="disp">${esc(a)}</b><p>${esc(l)}</p></div>`).join('')}
    </div>
  </div>
</section>

${im.gallery ? `
<section class="sec g" id="archive">
  <div class="in">
    <div class="sec-head"><div>${L(4, 'Archive')}<h2 class="disp">The archive</h2></div><p>Key art from the vault. Scroll sideways.</p></div>
    <div class="t2-archive">${im.gallery.map(([src, cap], i) => `
      <figure><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy"><figcaption class="mono"><span>Plate ${pad(i + 1)}</span><span>${esc(cap)}</span></figcaption></figure>`).join('')}
    </div>
  </div>
</section>` : ''}

<section class="sec g" id="quests">
  <div class="in">
    <div class="sec-head"><div>${L(5, 'Side quests')}<h2 class="disp">${esc(c.questsTitle)}</h2></div><p>Seven hidden tasks. Finish them all for a reward at the event.</p></div>
    <div class="t2-qbar"><div class="t2-bar"><i id="q-fill" style="--v:0%"></i></div><b class="mono" id="q-count">0 / ${c.quests.length}</b></div>
    <ol class="t2-quests" id="q-list">${c.quests.map((q) => `
      <li data-q="${q.id}"><span class="t2-qs" aria-hidden="true"></span><div><b>${esc(q.title)}</b><p>${esc(q.hint)}</p></div><span class="mono t2-qstate">Open</span></li>`).join('')}
    </ol>
    <form class="t2-cipher" id="cipher" autocomplete="off">
      <label for="cipher-in">${esc(c.cipherPrompt)}</label>
      <div><input id="cipher-in" spellcheck="false" autocapitalize="characters" autocorrect="off" enterkeyhint="done" placeholder="Your answer"><button class="btn" type="submit">Submit</button></div>
      <output id="cipher-out" aria-live="polite"></output>
    </form>
    <div class="t2-reward" id="reward" hidden><p class="mono kick">Reward unlocked</p><b class="disp" id="reward-code"></b><p>${esc(c.reward)}</p></div>
  </div>
</section>

<section class="sec g tex alt-bg" id="register">
  <div class="in">
    <div class="sec-head"><div>${L(6, 'Register')}<h2 class="disp">Swear in</h2></div><p>Your ${esc(c.passTitle.toLowerCase())} updates as you type.</p></div>
    <div class="reg">
      <form id="form" novalidate>
        <div class="f"><label for="r-name">Full name</label><input id="r-name" autocomplete="name" placeholder="Aanya Rawat"></div>
        <div class="f"><label for="r-email">Email</label><input id="r-email" type="email" autocomplete="email" placeholder="you@college.edu"></div>
        <div class="f"><label for="r-college">College</label><input id="r-college" placeholder="Your college"></div>
        <div class="f"><label for="r-track">Track</label><select id="r-track">${S.tracks.map((tr, i) => `<option value="${i}">${esc(t.personas[i])} · ${esc(tr.track)}</option>`).join('')}</select></div>
        <fieldset class="f full"><legend>How will you join?</legend>
          <div class="seg"><label><input type="radio" name="mode" id="m-campus" value="On campus" checked>On campus</label><label><input type="radio" name="mode" id="m-remote" value="Remote">Remote</label></div></fieldset>
        <label class="check full" for="r-ok"><input type="checkbox" id="r-ok">I agree to the code of conduct.</label>
        <p class="err full" id="err" hidden></p><p class="ok full" id="ok" hidden></p>
        <button class="btn full" type="submit" id="r-submit">Seal it</button>
      </form>
      <aside class="t2-pass" aria-label="Pass preview">
        <p class="mono">${esc(c.passTitle)} · ${esc(S.event.dates)}</p>
        <h3 class="disp" id="p-name">Your name</h3>
        <p class="mono t2-plabel">${esc(c.passLabel)}</p>
        <dl><dt>Track</dt><dd id="p-track"></dd><dt>Mode</dt><dd id="p-mode"></dd><dt>College</dt><dd id="p-college"></dd></dl>
        <div class="t2-seal disp" aria-hidden="true">${esc(t.glyphs[0])}</div>
        <p class="mono t2-pid" id="p-id"></p>
      </aside>
    </div>
  </div>
</section>

<section class="sec g" id="faq">
  <div class="in">
    <div class="sec-head"><div>${L(7, 'Questions')}<h2 class="disp">Before you enter</h2></div></div>
    <div class="faq">${S.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<footer class="g">
  <div class="in">
    <div class="foot">
      <div><a class="logo disp" href="#top">${esc(nm)}</a><p>${esc(t.tagline)}</p></div>
      <div><h4>Event</h4><ul><li><a href="#dossier">Dossier</a></li><li><a href="#protocol">Schedule</a></li><li><a href="#units">Tracks</a></li><li><a href="#spoils">Prizes</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="#quests">Side quests</a></li><li><a href="#register">Register</a></li><li><a href="#faq">FAQ</a></li></ul></div>
      <div class="game" id="game"><h4>Reflex trial</h4><p>Press start, then tap the moment the light turns on.</p>
        <div class="game-stage"><div class="bulb" aria-hidden="true"></div><button type="button" id="g-btn">Start</button></div>
        <p class="game-msg" id="g-msg" aria-live="polite"></p></div>
    </div>
    <div class="legal"><span>© 2026 ${esc(S.org)}</span><span>${esc(c.disclaimer)}</span></div>
  </div>
</footer>`;
  }

  function mount(t, S, helpers) {
    const { $, esc, pad, store, device, haptic } = helpers;
    const c = t.character, offs = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    /* toast */
    let toastEl = $('t2toast');
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.id = 't2toast'; toastEl.className = 't2toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    let toastT;
    const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3200); };

    /* ---------- side quests ---------- */
    const qKey = 'q-' + t.id;
    let done = new Set(); try { done = new Set(JSON.parse(store.get(qKey) || '[]')); } catch (e) {}
    const hash = (s) => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
    const paintQuests = () => {
      document.querySelectorAll('#q-list li').forEach((li) => {
        const d = done.has(li.dataset.q); li.classList.toggle('done', d);
        li.querySelector('.t2-qstate').textContent = d ? 'Complete' : 'Open';
      });
      $('q-count').textContent = `${done.size} / ${c.quests.length}`;
      $('q-fill').style.setProperty('--v', (done.size / c.quests.length * 100) + '%');
      const all = done.size === c.quests.length;
      $('reward').hidden = !all;
      if (all) $('reward-code').textContent = t.id.toUpperCase() + '-' + String(hash(t.id + [...done].sort().join()) % 100000).padStart(5, '0');
    };
    const complete = (id) => {
      if (done.has(id) || !c.quests.some((q) => q.id === id)) return;
      done.add(id); store.set(qKey, JSON.stringify([...done]));
      const q = c.quests.find((x) => x.id === id);
      haptic([30, 40, 30]);
      toast(`Side quest complete: ${q.title} (${done.size}/${c.quests.length})`);
      paintQuests();
    };
    paintQuests();

    /* ---------- effects ---------- */
    const app = $('app');
    const banner = (text, ms = 4200) => {
      const b = document.createElement('div'); b.className = 't2-banner disp'; b.textContent = text; document.body.appendChild(b);
      later(() => b.remove(), ms);
    };
    /* spawns a temporary overlay; n>0 adds n <i> particles styled by styleFn(i) */
    const spawn = (cls, count, styleFn, life) => {
      const w = document.createElement('div'); w.className = cls + ' t2-fxl'; w.setAttribute('aria-hidden', 'true');
      if (count && device.lite) count = Math.ceil(count / 2); /* fewer particles on low-end phones */
      if (count) w.innerHTML = Array.from({ length: count }, (_, i) => `<i style="${styleFn(i)}"></i>`).join('');
      document.body.appendChild(w); later(() => w.remove(), life); return w;
    };
    const fx = {
      eyes() { app.classList.toggle('fx-eyes'); },
      scan() { app.classList.add('fx-scan'); banner('RICHARDS DETECTED'); later(() => app.classList.remove('fx-scan'), 3200); },
      lift() { app.classList.add('fx-lift'); later(() => app.classList.remove('fx-lift'), 4200); },
      strings() {
        const w = document.createElement('div'); w.className = 't2-strings'; w.setAttribute('aria-hidden', 'true');
        w.innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${4 + i * 6}%;--d:${(i % 5) * 0.08}s"></i>`).join('');
        document.body.appendChild(w); later(() => w.classList.add('cut'), 1100); later(() => w.remove(), 2600);
      },
      shake() { haptic(60); app.classList.add('fx-shake'); later(() => app.classList.remove('fx-shake'), 600); },
      rumble() { haptic([90, 50, 90, 50, 160, 60, 220]); app.classList.add('fx-rumble'); later(() => app.classList.remove('fx-rumble'), 5000); },
      shift() {
        const f = spawn('t2-flash', 0, null, 1000);
        f.innerHTML = '<svg viewBox="0 0 100 200" preserveAspectRatio="none"><path d="M60 0 30 90H52L28 200 78 70H54L74 0Z"/></svg>';
      },
      birds() { spawn('t2-birds', 9, (i) => `--y:${18 + (i * 29) % 50}vh;--d:${i * 0.18}s;--s:${3.2 + (i % 3) * .6}s`, 6500); },
      flames() { spawn('t2-flames', 0, null, 3600); },
      petals() { spawn('t2-petals', 26, (i) => `--x:${(i * 41) % 100}vw;--d:${(i % 9) * .25}s;--s:${3 + (i % 4) * .7}s`, 7000); },
      ripple() { spawn('t2-ripple', 4, (i) => `--d:${i * .35}s`, 3400); },
      sun() { app.classList.add('fx-sun'); later(() => app.classList.remove('fx-sun'), 3100); },
      tint() { app.classList.add('fx-tint'); later(() => app.classList.remove('fx-tint'), 4100); },
      legion() {
        haptic([50, 40, 50, 40, 120]);
        if (c.legion.fx && fx[c.legion.fx]) fx[c.legion.fx]();
        app.classList.add(c.legion.cls); banner(c.legion.banner, 5200);
        if (c.legion.cls === 'fx-legion') {
          const swarm = document.createElement('div'); swarm.className = 't2-swarm'; swarm.setAttribute('aria-hidden', 'true');
          swarm.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 90}%;--d:${(i % 7) * .15}s"></i>`).join('');
          document.body.appendChild(swarm); later(() => swarm.remove(), 5200);
        }
        later(() => app.classList.remove(c.legion.cls), 5200);
      }
    };

    /* ---------- terminal ---------- */
    const out = $('term-out'), input = $('term-in');
    on($('term'), 'submit', (e) => {
      e.preventDefault();
      const raw = input.value.trim().toLowerCase(); input.value = '';
      if (!raw) return;
      const pub = { help: 'Commands: help, dossier, schedule, tracks, quests, register, clear. Others exist.', dossier: '#dossier', schedule: '#protocol', tracks: '#units', quests: '#quests', register: '#register' };
      let msg;
      if (raw === 'clear') msg = '';
      else if (pub[raw] && pub[raw][0] === '#') { document.querySelector(pub[raw]).scrollIntoView({ behavior: 'smooth' }); msg = `Opening ${raw}…`; }
      else if (pub[raw]) msg = pub[raw];
      else if (c.commands[raw]) {
        const cmd = c.commands[raw]; msg = cmd.say;
        if (cmd.fx && fx[cmd.fx]) fx[cmd.fx]();
        if (cmd.quest) complete(cmd.quest);
      } else if (raw === 'sudo' || raw.startsWith('sudo ')) msg = 'Nice try. Privilege is not something you type.';
      else if (raw === 'ls') msg = 'dossier/  protocol/  units/  quests/  .secrets (permission denied)';
      else msg = `Unknown command: ${raw}`;
      out.innerHTML = esc(msg);
    });

    /* ---------- portrait: 3 taps ---------- */
    let taps = [];
    on($('figure'), 'click', () => {
      const now = Date.now(); taps = taps.filter((x) => now - x < 1500); taps.push(now);
      if (taps.length >= 3) { taps = []; (fx[c.figureFx] || fx.eyes)(); toast(c.eyeMsg); complete('figure'); }
    });

    /* ---------- redactions ---------- */
    on(app, 'click', (e) => {
      const r = e.target.closest('.redact'); if (!r) return;
      r.classList.add('open'); r.setAttribute('aria-label', 'Revealed'); complete('redact');
    });

    /* ---------- dossier seen ---------- */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { complete('dossier'); io.disconnect(); } }, { threshold: .4 });
      io.observe($('dossier')); offs.push(() => io.disconnect());
    }

    /* ---------- cipher ---------- */
    on($('cipher'), 'submit', (e) => {
      e.preventDefault();
      const v = $('cipher-in').value.trim().toUpperCase().replace(/\s+/g, '');
      const o = $('cipher-out');
      if (v === c.cipherAnswer) { o.textContent = 'Correct. The seal breaks.'; complete('cipher'); }
      else if (v) haptic(120);
      else o.textContent = v ? 'Not quite. Check every letter.' : 'Type your answer first.';
    });

    /* ---------- konami (keyboard) / sigil taps (touch) ---------- */
    const seq = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    let pos = 0;
    const legion = () => { fx.legion(); complete('konami'); };
    on(document, 'keydown', (e) => {
      if (e.target.matches('input,select,textarea')) return;
      const k = e.key.toLowerCase(); pos = k === seq[pos] ? pos + 1 : (k === seq[0] ? 1 : 0);
      if (pos === seq.length) { pos = 0; legion(); }
    });
    let sig = [];
    on($('sigil'), 'click', (e) => {
      e.preventDefault(); const now = Date.now(); sig = sig.filter((x) => now - x < 3000); sig.push(now);
      if (sig.length >= 7) { sig = []; legion(); }
    });

    /* ---------- tab away + console ---------- */
    const baseTitle = document.title;
    on(document, 'visibilitychange', () => { document.title = document.hidden ? c.tabAway : baseTitle; });
    try { console.log(`%c${c.consoleMsg}`, `font:600 14px monospace;color:${t.vars.acc};background:${t.vars.bg};padding:8px 12px`); } catch (e) {}

    /* ---------- barcode ---------- */
    let x = hash(t.id), bars = '';
    for (let k = 0; k < 48; k++) { x = Math.imul(x ^ (x >>> 13), 2654435761) >>> 0; bars += `<i style="width:${1 + (x % 4)}px"></i>`; }
    document.querySelector('.t2-barcode').innerHTML = bars;

    /* ---------- registration ---------- */
    const updatePass = () => {
      const name = $('r-name').value.trim(), i = +$('r-track').value;
      $('p-name').textContent = name || 'Your name';
      $('p-track').textContent = `${t.personas[i]} · ${S.tracks[i].track}`;
      $('p-mode').textContent = document.querySelector('input[name=mode]:checked').value;
      $('p-college').textContent = $('r-college').value.trim() || '—';
      $('p-id').textContent = 'No. ' + t.id.slice(0, 3).toUpperCase() + '-' + String(hash(name + '|' + $('r-email').value) % 10000).padStart(4, '0');
    };
    on($('form'), 'input', updatePass); updatePass();
    on($('form'), 'submit', async (e) => {
      e.preventDefault();
      const err = $('err'), ok = $('ok'), btn = $('r-submit'); ok.hidden = true;
      const miss = [];
      if (!$('r-name').value.trim()) miss.push('name');
      if (!/^\S+@\S+\.\S+$/.test($('r-email').value)) miss.push('a valid email');
      if (!$('r-college').value.trim()) miss.push('college');
      if (!$('r-ok').checked) miss.push('agreement to the code of conduct');
      if (miss.length) { err.textContent = 'Add your ' + miss.join(', ') + '.'; err.hidden = false; return; }
      err.hidden = true;
      const i = +$('r-track').value;
      const data = { passId: $('p-id').textContent, name: $('r-name').value.trim(), email: $('r-email').value.trim(), college: $('r-college').value.trim(),
        track: S.tracks[i].track, mode: document.querySelector('input[name=mode]:checked').value, theme: t.id, quests: done.size, submittedAt: new Date().toISOString() };
      if (!S.formEndpoint) { ok.textContent = `${c.passTitle} sealed (${data.passId}). Demo mode: nothing was sent. Set formEndpoint in content.js.`; ok.hidden = false; return; }
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        ok.textContent = `You're registered. Your ID is ${data.passId}.`; ok.hidden = false;
      } catch (x2) { err.textContent = 'Registration did not go through. Check your connection and try again.'; err.hidden = false; }
      finally { btn.disabled = false; btn.textContent = 'Seal it'; }
    });

    /* ---------- reflex trial ---------- */
    let state = 'idle', gT, litAt, best = +store.get('ev-best') || null;
    const g = $('game'), gb = $('g-btn'), gm = $('g-msg');
    if (best) gm.textContent = `Your best: ${best} ms`;
    gb.onclick = () => {
      if (state === 'idle') { state = 'wait'; gb.textContent = 'Wait for it…'; gm.textContent = ''; gT = setTimeout(() => { state = 'lit'; litAt = performance.now(); g.classList.add('lit'); gb.textContent = 'TAP!'; }, 1200 + Math.random() * 2800); }
      else if (state === 'wait') { clearTimeout(gT); state = 'idle'; gb.textContent = 'Try again'; gm.textContent = 'Too soon. The light was still off.'; }
      else {
        const ms = Math.round(performance.now() - litAt); g.classList.remove('lit'); state = 'idle'; gb.textContent = 'Play again';
        if (!best || ms < best) { best = ms; store.set('ev-best', ms); }
        gm.textContent = `${ms} ms. Best: ${best} ms`;
        if (ms < 300) complete('reflex');
      }
    };

    /* ---------- videos: autoplay + sound that follows the screen ----------
       • Every video plays (muted) while ≥25% on screen and pauses when it leaves.
       • Of the videos that have a sound button, the one taking up the most of the screen is the
         "focus": it plays WITH sound. Scroll to another video and the sound moves there.
       • When no sound video is on screen, the last one keeps playing, so the audio runs under the page.
       • Browsers block sound until the visitor's first click / tap / key press (scrolling doesn't count),
         so until then everything plays muted and a small "tap for sound" hint shows.
       • Videos below the hero download only when they get near the screen (data-src → src).
       • Data Saver / reduced motion: nothing autoplays; the ♪ buttons still work. */
    const vids = [...document.querySelectorAll('.t2-autovid')];
    const auto = !device.reduce && !device.saveData;
    const sounders = vids.filter((vd) => document.querySelector(`.t2-sound[data-vid="${vd.id}"]`));
    const ratio = new Map(); /* video → visible fraction */
    const ensureSrc = (vd) => { if (!vd.getAttribute('src') && vd.dataset.src) { vd.src = vd.dataset.src; vd.preload = 'auto'; } };
    const play = (vd) => { ensureSrc(vd); return vd.play(); };
    const visible = (vd) => (ratio.get(vd) || 0) >= 0.25;
    const wantSound = () => store.get('ev-sound') !== '0';
    let unlocked = navigator.userActivation ? navigator.userActivation.hasBeenActive : false;
    let audible = null, manual = null; /* manual: a video the visitor picked with its ♪ button */
    vids.forEach((vd) => { vd.muted = true; });

    /* theme soundtrack (theme.audio = { src, volume, loop }): one track under the whole page.
       When a theme has one, the videos stay muted and every ♪ button controls the track instead. */
    const ta = t.audio && t.audio.src ? t.audio : null;
    let track = null, trackOn = false, fadeRaf = 0;
    if (ta) {
      track = document.createElement('audio');
      track.id = 'theme-audio'; track.src = ta.src; track.loop = ta.loop !== false;
      track.preload = device.saveData ? 'none' : 'auto'; track.volume = 0;
      document.body.appendChild(track);
    }
    const fade = (to, ms, done) => { /* volume is fixed at 1 on iPhones; the fade just has no effect there */
      cancelAnimationFrame(fadeRaf); const from = track.volume, t0 = performance.now();
      const f = (now) => { const p = Math.max(0, Math.min(1, (now - t0) / ms)); track.volume = Math.max(0, Math.min(1, from + (to - from) * p)); if (p < 1) fadeRaf = requestAnimationFrame(f); else if (done) done(); };
      fadeRaf = requestAnimationFrame(f);
    };
    const trackSet = (want) => {
      if (!track) return;
      if (want && !trackOn) {
        trackOn = true;
        track.play().then(() => fade(ta.volume !== undefined ? ta.volume : 0.8, 1500))
          .catch((err) => { trackOn = false; if (err && err.name === 'NotAllowedError') unlocked = false; syncButtons(); });
      } else if (!want && trackOn) { trackOn = false; fade(0, 400, () => track.pause()); }
    };

    const syncButtons = () => {
      document.querySelectorAll('.t2-sound').forEach((b) => {
        const onNow = track ? trackOn : !!audible && audible.id === b.dataset.vid;
        b.setAttribute('aria-pressed', String(onNow)); b.textContent = onNow ? '♪ Sound on' : '♪ Sound off';
      });
      hint.classList.toggle('on', !!(track || sounders.length) && auto && wantSound() && !unlocked && !(track ? trackOn : audible));
      helpers.onAudio && helpers.onAudio();
    };

    /* the sound video taking most of the screen right now (null if none is ≥25% visible) */
    const focus = () => {
      let best = null, r = 0.25;
      sounders.forEach((vd) => { const x = ratio.get(vd) || 0; if (x >= r) { best = vd; r = x; } });
      return best;
    };

    /* decide who plays and who is heard */
    const update = () => {
      trackSet(wantSound() && unlocked);
      const f = (manual && visible(manual) ? manual : focus()) || audible || manual;
      const heard = !track && wantSound() && unlocked ? f : null;
      vids.forEach((vd) => {
        const should = vd === heard || (auto && visible(vd) && !document.hidden);
        if (vd !== heard) vd.muted = true;
        if (should) { if (vd.paused) play(vd).catch(() => {}); }
        else if (!vd.paused) vd.pause();
      });
      if (heard && heard !== audible) {
        heard.muted = false;
        play(heard).then(() => { audible = heard; syncButtons(); })
          .catch((err) => {
            if (err && err.name !== 'NotAllowedError') return; /* e.g. interrupted by a pause(); not a permission problem */
            heard.muted = true; audible = null; unlocked = false; syncButtons(); if (auto && visible(heard)) play(heard).catch(() => {});
          });
      } else if (!heard) audible = null;
      if (heard === audible || !heard) syncButtons();
    };

    /* hint pill shown until sound is allowed */
    const hint = document.createElement('button');
    hint.type = 'button'; hint.className = 't2-soundhint mono'; hint.textContent = '🔊 Tap anywhere for sound';
    document.body.appendChild(hint); offs.push(() => hint.remove());

    if ('IntersectionObserver' in window) {
      const vio = new IntersectionObserver((es) => { es.forEach((e) => ratio.set(e.target, e.isIntersecting ? e.intersectionRatio : 0)); update(); },
        { threshold: [0, .25, .5, .75, 1] });
      /* start downloading a video a screen-and-a-half before it scrolls in */
      const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { ensureSrc(e.target); near.unobserve(e.target); } }),
        { rootMargin: '150% 0px' });
      vids.forEach((vd) => { vio.observe(vd); if (!device.saveData) near.observe(vd); });
      offs.push(() => { vio.disconnect(); near.disconnect(); });
    } else { vids.forEach((vd) => ratio.set(vd, 1)); }

    /* first real gesture unlocks sound */
    const GEST = ['pointerdown', 'keydown', 'touchend'];
    const gesture = (e) => {
      if (e.target.closest && e.target.closest('.t2-sound, #tbar [data-act="sound"]')) return; /* those buttons decide for themselves */
      unlocked = true; update();
    };
    GEST.forEach((ev) => document.addEventListener(ev, gesture, true));
    offs.push(() => GEST.forEach((ev) => document.removeEventListener(ev, gesture, true)));

    const setWant = (w) => { store.set('ev-sound', w ? '1' : '0'); unlocked = true; };
    if (track) helpers.audio = { on: () => trackOn, toggle: () => { setWant(!trackOn); update(); } };
    else if (sounders.length) {
      helpers.audio = {
        on: () => !!audible,
        toggle: () => {
          const w = !audible; setWant(w);
          if (w) manual = focus() || sounders[0]; /* nothing on screen: play the first one in the background */
          else { manual = null; if (audible) audible.muted = true; audible = null; }
          update();
        }
      };
    }
    document.querySelectorAll('.t2-sound').forEach((b) => on(b, 'click', () => {
      const vd = $(b.dataset.vid); if (!vd) return;
      haptic(10);
      if (track) { setWant(!trackOn); update(); return; }
      if (audible === vd) { setWant(false); manual = null; vd.muted = true; audible = null; }
      else { setWant(true); manual = vd; }
      update();
    }));
    /* tab hidden: silent videos pause; the audible one keeps playing like music would */
    on(document, 'visibilitychange', update);
    offs.push(() => { vids.forEach((vd) => { vd.muted = true; vd.pause(); }); audible = null; });
    offs.push(() => { if (track) { cancelAnimationFrame(fadeRaf); track.pause(); track.removeAttribute('src'); track.load(); track.remove(); } });
    update();

    /* ---------- countdown + nav ---------- */
    const target = new Date(S.event.start).getTime();
    const tick = () => { const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      $('cd-d').textContent = pad(Math.floor(s / 86400)); $('cd-h').textContent = pad(Math.floor(s % 86400 / 3600)); $('cd-m').textContent = pad(Math.floor(s % 3600 / 60)); $('cd-s').textContent = pad(s % 60); };
    tick(); const clock = setInterval(tick, 1000);
    const nav = $('nav'), burger = $('burger');
    burger.onclick = () => burger.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
    document.querySelectorAll('#links a').forEach((a) => (a.onclick = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

    return () => {
      offs.forEach((f) => f()); timers.forEach(clearTimeout); clearInterval(clock); clearTimeout(gT);
      document.querySelectorAll('.t2-banner,.t2-strings,.t2-swarm,.t2-fxl').forEach((n) => n.remove());
      app.classList.remove('fx-eyes', 'fx-scan', 'fx-lift', 'fx-annex', 'fx-legion', 'fx-shake', 'fx-rumble', 'fx-sun', 'fx-tint', 'fx-flames');
      toastEl.classList.remove('on');
    };
  }

  window.LAYOUTS = window.LAYOUTS || {};
  window.LAYOUTS.type2 = { label: 'Type 2', name: 'Character-led page', render, mount };
})();
