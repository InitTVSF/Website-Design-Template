/* =====================================================================
   DESIGN TYPE 1 — long-scroll fest page
   Sections: nav, hero + art card, marquee, about panels, tracks + ID card,
   timeline tabs, prizes, registration + live pass, FAQ, footer + reflex game.
   Every theme with layout: 'type1' in themes.js renders through this file.
   ===================================================================== */
(function () {
  const ui = { track: 0, day: 0 };
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  function render(t, S, { esc, pad }) {
    const L = (i, txt) => `<p class="mono kick">${esc(t.sec)} ${roman[i]} // ${esc(txt)}</p>`;
    const nm = t.name.join(' ');
    return `
<nav class="nav g" id="nav">
  <div class="in">
    <a class="logo disp" href="#top"><i></i>${esc(nm)}</a>
    <div class="links" id="links"><a href="#about">About</a><a href="#tracks">Tracks</a><a href="#timeline">Timeline</a><a href="#prizes">Prizes</a><a href="#faq">FAQ</a></div>
    <a class="btn" href="#register">Get your pass</a>
    <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="links" aria-label="Menu">☰</button>
  </div>
</nav>

<header class="hero g tex" id="top">
  <div class="in">
    <div class="hero-copy">
      <p class="mono kick">${esc(S.event.dates)} · ${esc(S.event.where)} · ${esc(S.event.price)}</p>
      <h1 class="disp">${esc(t.name[0])} <span>${esc(t.name[1])}</span></h1>
      <p class="tag">${esc(t.tagline)}</p>
      <p class="pitch">${esc(S.event.pitch)}</p>
      <div class="count" aria-label="Time until the event starts">
        <div><b class="disp" id="cd-d">00</b><small>DAYS</small></div><div><b class="disp" id="cd-h">00</b><small>HRS</small></div>
        <div><b class="disp" id="cd-m">00</b><small>MIN</small></div><div><b class="disp" id="cd-s">00</b><small>SEC</small></div>
      </div>
      <div class="ctas"><a class="btn" href="#register">Get your pass</a><a class="btn alt" href="#tracks">See the tracks</a></div>
      <div class="chips">${S.stats.map(([b, s]) => `<div><b class="disp">${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>
    </div>
    <figure class="poster">
      <div class="art">${t.art}</div>
      <figcaption class="mono"><span>Issue 01</span><span>${esc(S.event.dates)}</span></figcaption>
    </figure>
  </div>
</header>

<div class="band disp" aria-hidden="true"><div>${[...S.band, ...S.band].map((w) => `<span>${esc(w)}</span>`).join('')}</div></div>

<section class="sec g" id="about">
  <div class="in">
    <div class="sec-head"><div>${L(0, 'About')}<h2 class="disp">${esc(S.about.title)}</h2></div><p>${esc(S.about.intro)}</p></div>
    <div class="panels">${S.about.panels.map((p, i) => `
      <article class="panel"><span class="k disp" aria-hidden="true">${esc(t.glyphs[i])}</span><p class="mono">Panel ${pad(i + 1)} · ${esc(p.label)}</p>
        ${p.quote ? `<blockquote class="disp">“${esc(p.quote)}”</blockquote>` : `<h3 class="disp">${esc(p.title)}</h3><p>${esc(p.text)}</p>`}</article>`).join('')}
    </div>
  </div>
</section>

<section class="sec g tex alt-bg" id="tracks">
  <div class="in">
    <div class="sec-head"><div>${L(1, 'Tracks')}<h2 class="disp">Pick your track</h2></div><p>Six tracks, each with its own prize and stack.</p></div>
    <div class="tracks">
      <div class="picker" id="picker" role="group" aria-label="Choose a track">${S.tracks.map((tr, i) => `
        <button type="button" data-i="${i}" aria-pressed="${i === ui.track}"><i class="disp">${esc(t.glyphs[i])}</i><span>${esc(t.personas[i])}<small>${esc(tr.track)}</small></span></button>`).join('')}
      </div>
      <article class="idcard" aria-live="polite">
        <div class="id-l"><span class="hello disp">HELLO, I RUN WITH</span><span class="mono" id="t-no"></span><span class="glyph disp" id="t-glyph"></span></div>
        <div class="id-r">
          <div class="status"><i></i><span>OPEN FOR REGISTRATION</span></div>
          <h3 class="disp" id="t-name"></h3>
          <p class="role" id="t-role"></p>
          <p id="t-power" style="margin:0"></p>
          <dl><dt>Team</dt><dd id="t-team"></dd><dt>Prize</dt><dd id="t-bounty"></dd><dt>Stack</dt><dd id="t-stack"></dd></dl>
          <a class="btn" href="#register" id="t-cta">Choose this track →</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="sec g" id="timeline">
  <div class="in">
    <div class="sec-head"><div>${L(2, 'Schedule')}<h2 class="disp">Timeline</h2></div><p>All times IST. Remote teams get the same deadlines.</p></div>
    <div class="tabs" role="tablist">${S.timeline.map((d, i) => `
      <button role="tab" type="button" data-d="${i}" aria-selected="${i === ui.day}" aria-controls="tl"><small>${esc(d.label)} · ${esc(d.date)}</small>${esc(d.title)}</button>`).join('')}
    </div>
    <ol class="tl" id="tl" role="tabpanel"></ol>
  </div>
</section>

<section class="sec g tex alt-bg" id="prizes">
  <div class="in">
    <div class="sec-head"><div>${L(3, 'Prizes')}<h2 class="disp">${esc(S.prizeTitle)}</h2></div><p>${esc(S.prizeIntro)}</p></div>
    <div class="prize-grid">${S.prizes.map((p) => `<div class="pz"><span class="mono">${esc(p.who)}</span><b class="disp">${esc(p.amount)}</b><h3>${esc(p.title)}</h3><p>${esc(p.note)}</p></div>`).join('')}</div>
    <div class="special">${S.specials.map(([a, l]) => `<div><b class="disp">${esc(a)}</b><span>${esc(l)}</span></div>`).join('')}</div>
  </div>
</section>

<section class="sec g" id="register">
  <div class="in">
    <div class="sec-head"><div>${L(4, 'Register')}<h2 class="disp">Claim your pass</h2></div><p>Your pass updates as you type. Show it on your phone at check-in.</p></div>
    <div class="reg">
      <form id="form" novalidate>
        <div class="f"><label for="r-name">Full name</label><input id="r-name" name="name" autocomplete="name" required placeholder="Aanya Rawat"></div>
        <div class="f"><label for="r-email">Email</label><input id="r-email" name="email" type="email" autocomplete="email" required placeholder="you@college.edu"></div>
        <div class="f"><label for="r-phone">Phone</label><input id="r-phone" name="phone" type="tel" autocomplete="tel" placeholder="+91 98xxx xxxxx"></div>
        <div class="f"><label for="r-college">College</label><input id="r-college" name="college" required placeholder="Your college"></div>
        <div class="f"><label for="r-track">Track</label><select id="r-track" name="track">${S.tracks.map((tr, i) => `<option value="${i}">${esc(t.personas[i])} · ${esc(tr.track)}</option>`).join('')}</select></div>
        <div class="f"><label for="r-team">Team name</label><input id="r-team" name="team" placeholder="Leave blank if solo"></div>
        <fieldset class="f full"><legend>How will you join?</legend>
          <div class="seg"><label><input type="radio" name="mode" id="m-campus" value="On campus" checked>On campus</label><label><input type="radio" name="mode" id="m-remote" value="Remote">Remote</label></div>
        </fieldset>
        <label class="check full" for="r-ok"><input type="checkbox" id="r-ok" required>I agree to the code of conduct and to share my name with judges.</label>
        <p class="err full" id="err" hidden></p>
        <p class="ok full" id="ok" hidden></p>
        <button class="btn full" type="submit" id="r-submit">Create my pass</button>
      </form>
      <aside class="pass" aria-label="Pass preview">
        <div class="pass-top"><b class="disp">${esc(nm)}</b><span class="mono" id="p-id">PASS-0000</span></div>
        <div class="pass-body">
          <div style="min-width:0"><span class="mono" style="opacity:.6">Event pass</span><h3 class="disp" id="p-name">Your name</h3>
            <dl><dt>TRACK</dt><dd id="p-track"></dd><dt>MODE</dt><dd id="p-mode"></dd><dt>TEAM</dt><dd id="p-team"></dd><dt>COLLEGE</dt><dd id="p-college"></dd></dl></div>
          <span class="glyph disp" id="p-glyph" aria-hidden="true"></span>
        </div>
        <div class="pass-foot"><div class="bars" id="p-bars" aria-hidden="true"></div><div class="admit disp">ADMIT<br>ONE<small>${esc(S.event.dates)}</small></div></div>
      </aside>
    </div>
  </div>
</section>

<section class="sec g tex alt-bg" id="faq">
  <div class="in">
    <div class="sec-head"><div>${L(5, 'Questions')}<h2 class="disp">FAQ</h2></div></div>
    <div class="faq">${S.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>

<footer class="g">
  <div class="in">
    <div class="foot">
      <div><a class="logo disp" href="#top"><i></i>${esc(nm)}</a><p>${esc(t.tagline)}</p></div>
      <div><h4>Event</h4><ul><li><a href="#about">About</a></li><li><a href="#tracks">Tracks</a></li><li><a href="#timeline">Timeline</a></li><li><a href="#prizes">Prizes</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="#faq">FAQ</a></li><li><a href="#register">Register</a></li><li><a href="#top">Back to top</a></li></ul></div>
      <div class="game" id="game"><h4>Reflex test</h4><p>Press start, then tap the moment the light turns on.</p>
        <div class="game-stage"><div class="bulb" aria-hidden="true"></div><button type="button" id="g-btn">Start</button></div>
        <p class="game-msg" id="g-msg" aria-live="polite"></p></div>
    </div>
    <div class="legal"><span>© 2026 ${esc(S.org)}</span><span>${esc(S.event.dates)} · ${esc(S.event.where)}</span></div>
  </div>
</footer>`;
  }

  /* Wires up the interactive parts after render. Returns a cleanup function. */
  function mount(t, S, { $, esc, pad, store }) {
    const showTrack = (i) => {
      ui.track = i;
      const tr = S.tracks[i];
      document.querySelectorAll('#picker button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
      $('t-no').textContent = `TRACK ${pad(i + 1)} OF ${pad(S.tracks.length)}`;
      $('t-glyph').textContent = t.glyphs[i];
      $('t-name').textContent = t.personas[i];
      $('t-role').textContent = tr.track;
      $('t-power').textContent = tr.power;
      $('t-team').textContent = tr.team;
      $('t-bounty').textContent = tr.bounty;
      $('t-stack').textContent = tr.stack;
    };
    const showDay = (d) => {
      ui.day = d;
      document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.d === d)));
      $('tl').innerHTML = S.timeline[d].items.map(([tm, b, s]) => `<li><time class="disp">${esc(tm)}</time><div><b>${esc(b)}</b><span>${esc(s)}</span></div></li>`).join('');
    };

    const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
    const updatePass = () => {
      const name = $('r-name').value.trim(), email = $('r-email').value.trim(), i = +$('r-track').value;
      $('p-name').textContent = name || 'Your name';
      $('p-track').textContent = `${t.personas[i]} · ${S.tracks[i].track}`;
      $('p-glyph').textContent = t.glyphs[i];
      $('p-mode').textContent = document.querySelector('input[name=mode]:checked').value;
      $('p-team').textContent = $('r-team').value.trim() || 'Solo';
      $('p-college').textContent = $('r-college').value.trim() || '—';
      const h = hash(name + '|' + email);
      $('p-id').textContent = t.id.slice(0, 3).toUpperCase() + '-' + String(h % 10000).padStart(4, '0');
      let x = h || 7, bars = '';
      for (let k = 0; k < 34; k++) { x = Math.imul(x ^ (x >>> 13), 2654435761) >>> 0; bars += `<i style="width:${1 + (x % 3)}px"></i>`; }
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
      if (miss.length) { err.textContent = 'Add your ' + miss.join(', ') + ' to create the pass.'; err.hidden = false; return; }
      err.hidden = true;
      const i = +$('r-track').value;
      const data = {
        passId: $('p-id').textContent, name: $('r-name').value.trim(), email: $('r-email').value.trim(), phone: $('r-phone').value.trim(),
        college: $('r-college').value.trim(), track: S.tracks[i].track, team: $('r-team').value.trim(),
        mode: document.querySelector('input[name=mode]:checked').value, theme: t.id, submittedAt: new Date().toISOString()
      };
      if (!S.formEndpoint) {
        ok.textContent = `Pass ${data.passId} created. Demo mode: nothing was sent. Set formEndpoint in content.js to collect registrations.`;
        ok.hidden = false; return;
      }
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        ok.textContent = `You're registered. Your pass ID is ${data.passId}. Take a screenshot of the pass for check-in.`;
        ok.hidden = false;
      } catch (x) {
        err.textContent = 'Registration did not go through. Check your connection and try again.'; err.hidden = false;
      } finally { btn.disabled = false; btn.textContent = 'Create my pass'; }
    };

    /* reflex game */
    let state = 'idle', gameTimer, litAt, best = +store.get('ev-best') || null;
    const g = $('game'), gBtn = $('g-btn'), gMsg = $('g-msg');
    if (best) gMsg.textContent = `Your best: ${best} ms`;
    gBtn.onclick = () => {
      if (state === 'idle') {
        state = 'wait'; gBtn.textContent = 'Wait for it…'; gMsg.textContent = '';
        gameTimer = setTimeout(() => { state = 'lit'; litAt = performance.now(); g.classList.add('lit'); gBtn.textContent = 'TAP!'; }, 1200 + Math.random() * 2800);
      } else if (state === 'wait') {
        clearTimeout(gameTimer); state = 'idle'; gBtn.textContent = 'Try again'; gMsg.textContent = 'Too soon. The light was still off.';
      } else {
        const ms = Math.round(performance.now() - litAt);
        g.classList.remove('lit'); state = 'idle'; gBtn.textContent = 'Play again';
        if (!best || ms < best) { best = ms; store.set('ev-best', ms); }
        gMsg.textContent = `${ms} ms. ${ms < 250 ? 'Very fast.' : ms < 400 ? 'Quick hands.' : 'A bit slow tonight.'} Best: ${best} ms`;
      }
    };

    /* countdown */
    const target = new Date(S.event.start).getTime();
    const tick = () => {
      const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      $('cd-d').textContent = pad(Math.floor(s / 86400)); $('cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
      $('cd-m').textContent = pad(Math.floor(s % 3600 / 60)); $('cd-s').textContent = pad(s % 60);
    };
    tick();
    const clock = setInterval(tick, 1000);

    /* nav + events */
    const nav = $('nav'), burger = $('burger');
    burger.onclick = () => burger.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
    document.querySelectorAll('#links a').forEach((a) => (a.onclick = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
    $('picker').onclick = (e) => { const b = e.target.closest('button'); if (b) showTrack(+b.dataset.i); };
    $('t-cta').onclick = () => { $('r-track').value = ui.track; updatePass(); };
    document.querySelector('.tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) showDay(+b.dataset.d); };
    $('form').addEventListener('input', updatePass);
    $('form').addEventListener('submit', submit);
    showTrack(ui.track); showDay(ui.day); updatePass();

    return () => { clearInterval(clock); clearTimeout(gameTimer); };
  }

  window.LAYOUTS = window.LAYOUTS || {};
  window.LAYOUTS.type1 = { label: 'Type 1', name: 'Long-scroll fest page', render, mount };
})();
