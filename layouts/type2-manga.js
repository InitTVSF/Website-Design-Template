/* =====================================================================
   TYPE 2 · TEMPLATE "manga" — manga-volume page
   Used by Type 2 characters with character.template = 'manga'.
   Same quest / terminal / easter-egg engine as Type 2 (mount in type2.js),
   so it keeps the same element ids; only the markup and look differ:
   book spine, panel-grid hero, radar dossier + numbered detail panels,
   chapter table of contents, opening video, character roster, collage archive,
   trading-card pass.
   ===================================================================== */
(function () {
  function radar(stats, esc) {
    const n = stats.length, cx = 150, cy = 150, R = 100;
    const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const poly = (r) => stats.map((_, i) => pt(i, r).map((x) => x.toFixed(1)).join(',')).join(' ');
    const rings = [.25, .5, .75, 1].map((f) => `<polygon class="rg" points="${poly(R * f)}"/>`).join('');
    const axes = stats.map((_, i) => { const [x, y] = pt(i, R); return `<line class="rg" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('');
    const val = stats.map(([, v], i) => pt(i, R * v / 100).map((x) => x.toFixed(1)).join(',')).join(' ');
    const labels = stats.map(([k, v], i) => {
      const [x, y] = pt(i, R + 24), anchor = x < cx - 5 ? 'end' : x > cx + 5 ? 'start' : 'middle';
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}">${esc(k)} <tspan class="rn">${v}</tspan></text>`;
    }).join('');
    return `<svg viewBox="-60 0 420 300" role="img" aria-label="Character analysis chart">${rings}${axes}<polygon class="rv" points="${val}"/>${labels}</svg>`;
  }

  function render(t, S, { esc, pad }, { redact }) {
    const c = t.character, im = t.images || {}, nm = t.name.join(' ');
    let n = 0;
    const L = (txt) => `<p class="mono kick">${esc(t.sec)} ${pad(++n)} // ${esc(txt)}</p>`;
    const sound = (id) => `<button type="button" class="t2-sound mono" data-vid="${id}" aria-pressed="false">♪ Sound off</button>`;
    const bg = (src, x, y, z) => `background-image:url('${esc(src)}');background-position:${x}% ${y}%;background-size:${z}%`;
    let ch = 0;

    return `
<nav class="nav g" id="nav">
  <div class="in">
    <button type="button" class="sigil disp" id="sigil" aria-label="Sigil">${esc(t.glyphs[0])}</button><a class="logo disp" href="#top">${esc(nm)}</a>
    <div class="links" id="links"><a href="#dossier">Dossier</a><a href="#protocol">Chapters</a><a href="#units">Roster</a><a href="#archive">Archive</a><a href="#quests">Missions</a><a href="#faq">FAQ</a></div>
    <a class="btn" href="#register">Enlist</a>
    <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="links" aria-label="Menu">☰</button>
  </div>
</nav>

<div class="mg mg-${esc(t.id)}">
  <aside class="mg-spine" aria-hidden="true">
    <span class="mg-jp">${esc(c.jp)}</span>
    <span class="mg-spine-word">${esc(c.spine)}</span>
    <span class="mg-vol">${esc(c.vol)}</span>
    <div class="t2-barcode"></div>
  </aside>

  <div class="mg-main">
    <header class="t2hero mg-hero g tex" id="top">
      <div class="mg-panels">
        <div class="mg-p p-title">
          <p class="mono kick">${esc(c.kicker)}</p>
          <h1><span class="mg-giant${im.title ? ' fill' : ''}"${im.title ? ` style="--fill:url('${esc(im.title)}')"` : ''}>${esc(c.giant)}</span><span class="mg-name">${esc(nm)}</span></h1>
          <p class="tag">${esc(t.tagline)}</p>
        </div>
        <div class="mg-p p-hero">
          ${im.heroVideo ? `<video id="vid-hero" class="t2-autovid" src="${esc(im.heroVideo.src)}" autoplay muted loop playsinline preload="auto"></video><div class="mg-tone"></div>${sound('vid-hero')}` : `<img src="${esc(im.hero)}" alt="">`}
          <span class="mg-chip mono">Ch. 00 · ${esc(S.event.dates)}</span>
        </div>
        <figure class="mg-p p-fig t2-figure" id="figure"><img src="${esc(im.hero)}" alt="${esc(t.label)} key art" style="object-position:${esc(im.heroPos || '50% 50%')}"></figure>
        <div class="mg-p p-copy">
          <p class="t2-heavy">${c.heavy.map((w) => `<span>${esc(w)}</span>`).join('')}</p>
          <p class="t2-text">${esc(c.manifesto)}</p>
        </div>
        <div class="mg-p p-count">
          <p class="mono">${esc(c.countLabel)} · ${esc(S.event.where)}</p>
          <div class="t2-count" aria-label="${esc(c.countLabel)}"><b id="cd-d">00</b><i>:</i><b id="cd-h">00</b><i>:</i><b id="cd-m">00</b><i>:</i><b id="cd-s">00</b></div>
          <div class="ctas"><a class="btn" href="#register">${esc(c.brief)}</a><a class="btn alt" href="#dossier">Read the file</a></div>
        </div>
        <div class="mg-p p-quote">
          ${im.panelVideo ? `<video id="vid-panel" class="t2-autovid" src="${esc(im.panelVideo)}" autoplay muted loop playsinline preload="metadata"></video>` : ''}
          <span class="mg-qjp">${esc(c.quoteJp)}</span><span class="mg-qen">${esc(c.quoteEn)}<small class="mono">${esc(c.briefText)}</small></span>
        </div>
      </div>
    </header>

    <section class="t2term g" aria-label="Terminal">
      <form class="in" id="term" autocomplete="off">
        <label for="term-in" class="mono">${esc(t.id)}@hq:~$</label>
        <input id="term-in" placeholder="${esc(c.termPrompt)}" spellcheck="false" autocapitalize="off">
        <output id="term-out" class="mono" aria-live="polite">Type <b>help</b>. Some orders are not listed.</output>
      </form>
    </section>

    <section class="sec g" id="dossier">
      <div class="in">
        <div class="sec-head"><div>${L('Dossier')}<h2 class="disp">Character analysis</h2></div><p>${esc(c.file)}</p></div>
        <div class="mg-dossier">
          <div class="mg-p mg-radar">${radar(c.stats, esc)}</div>
          <div class="t2-file">
            <p class="mono t2-filehead">File no. ${esc(t.id.toUpperCase())}-0001</p>
            <dl>${c.fields.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${redact(v, esc)}</dd>`).join('')}</dl>
            <p class="t2-trans"><span class="mono">Intercepted</span>${redact(c.transmission, esc)}</p>
          </div>
          <figure class="mg-p mg-dimg"><img src="${esc(im.dossier)}" alt="" loading="lazy"><figcaption class="mono">Exhibit A</figcaption></figure>
        </div>
        <div class="mg-details">${(im.details || []).map(([src, pos, label, jp], i) => `
          <figure class="mg-d"><img src="${esc(src)}" alt="" loading="lazy" style="object-position:${esc(pos)}"><b class="disp">${pad(i + 1)}</b><figcaption><span class="mono">${esc(label)}</span><span class="mg-djp">${esc(jp)}</span></figcaption></figure>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec g tex alt-bg" id="protocol">
      <div class="in">
        <div class="sec-head"><div>${L('Schedule')}<h2 class="disp">${esc(c.tocTitle)}</h2></div><p>The whole event, laid out like the contents page of a volume. All times IST.</p></div>
        <div class="mg-toc">${S.timeline.map((d) => `
          <div><h3 class="disp">${esc(d.label)} · ${esc(d.title)}<small class="mono">${esc(d.date)}</small></h3>
            <ol>${d.items.map(([tm, b, note]) => `<li><span class="mono mg-ch">${esc(c.tocWord || 'Ch.')} ${pad(++ch)}</span><span class="mg-tt"><b>${esc(b)}</b><small>${esc(note)}</small></span><i class="mg-dots"></i><time class="disp">${esc(tm)}</time></li>`).join('')}</ol>
          </div>`).join('')}
        </div>
      </div>
    </section>

    ${im.video ? `
    <section class="mg-opening" id="transmission" aria-label="${esc(im.video.label)}">
      <figure class="mg-letter">
        <video id="vid-tx" class="t2-autovid" src="${esc(im.video.src)}" autoplay muted loop playsinline preload="metadata"></video>
        <figcaption class="g"><span class="mono">▶ Opening · ${esc(im.video.label)}</span>${sound('vid-tx')}</figcaption>
      </figure>
    </section>` : ''}

    <section class="sec g" id="units">
      <div class="in">
        <div class="sec-head"><div>${L('Tracks')}<h2 class="disp">${esc(c.unitsTitle)}</h2></div><p>Choose one when you enlist. Each has its own prize.</p></div>
        <div class="mg-roster">${S.tracks.map((tr, i) => { const r = (im.roster || [])[i]; return `
          <article class="mg-ro"><div class="mg-ro-img"${r ? ` style="${bg(r[0], r[1], r[2], r[3])}"` : ''}><span class="mg-ro-tag">${esc(t.glyphs[i])}</span></div>
            <div class="mg-ro-body"><span class="mono">${esc(c.unitWord)} ${pad(i + 1)} · ${esc(tr.team)}</span><h3 class="disp">${esc(t.personas[i])}</h3><p class="t2-tr">${esc(tr.track)}</p><p class="t2-stack">${esc(tr.stack)}</p><b class="t2-prize">${esc(tr.bounty)}</b></div></article>`; }).join('')}
        </div>
      </div>
    </section>

    <section class="sec g tex alt-bg" id="spoils">
      <div class="in">
        <div class="sec-head"><div>${L('Prizes')}<h2 class="disp">${esc(c.spoilsTitle)}</h2></div><p>${esc(S.prizeIntro)}</p></div>
        <div class="t2-spoils mg-spoils">
          <div class="t2-big"><span class="mono">Total</span><b class="disp">${esc(S.prizeTitle.split(' ')[0])}</b></div>
          ${S.prizes.map((p) => `<div><span class="mono">${esc(p.who)}</span><b class="disp">${esc(p.amount)}</b><p>${esc(p.note)}</p></div>`).join('')}
          ${S.specials.map(([a, l]) => `<div class="sm"><b class="disp">${esc(a)}</b><p>${esc(l)}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec g" id="archive">
      <div class="in">
        <div class="sec-head"><div>${L('Archive')}<h2 class="disp">Collected pages</h2></div><p>Key art, laid out like a spread.</p></div>
        <div class="mg-collage">${(im.gallery || []).map(([src, cap], i) => `
          <figure><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy"><figcaption class="mono">P.${pad(i + 1)} · ${esc(cap)}</figcaption></figure>`).join('')}
        </div>
      </div>
    </section>

    <section class="sec g tex alt-bg" id="quests">
      <div class="in">
        <div class="sec-head"><div>${L('Side quests')}<h2 class="disp">${esc(c.questsTitle)}</h2></div><p>Seven hidden missions. Each one you clear gets stamped.</p></div>
        <div class="t2-qbar"><div class="t2-bar"><i id="q-fill" style="--v:0%"></i></div><b class="mono" id="q-count">0 / ${c.quests.length}</b></div>
        <ol class="t2-quests mg-quests" id="q-list">${c.quests.map((q) => `
          <li data-q="${q.id}"><span class="t2-qs" aria-hidden="true"></span><div><b>${esc(q.title)}</b><p>${esc(q.hint)}</p></div><span class="mono t2-qstate">Open</span></li>`).join('')}
        </ol>
        <form class="t2-cipher" id="cipher" autocomplete="off">
          <label for="cipher-in">${esc(c.cipherPrompt)}</label>
          <div><input id="cipher-in" spellcheck="false" autocapitalize="characters" placeholder="Your answer"><button class="btn" type="submit">Submit</button></div>
          <output id="cipher-out" aria-live="polite"></output>
        </form>
        <div class="t2-reward" id="reward" hidden><p class="mono kick">Reward unlocked</p><b class="disp" id="reward-code"></b><p>${esc(c.reward)}</p></div>
      </div>
    </section>

    <section class="sec g" id="register">
      <div class="in">
        <div class="sec-head"><div>${L('Register')}<h2 class="disp">Enlist</h2></div><p>Your ${esc(c.passTitle.toLowerCase())} fills in as you type.</p></div>
        <div class="reg">
          <form id="form" novalidate>
            <div class="f"><label for="r-name">Full name</label><input id="r-name" autocomplete="name" placeholder="Aanya Rawat"></div>
            <div class="f"><label for="r-email">Email</label><input id="r-email" type="email" autocomplete="email" placeholder="you@college.edu"></div>
            <div class="f"><label for="r-college">College</label><input id="r-college" placeholder="Your college"></div>
            <div class="f"><label for="r-track">${esc(c.unitWord)}</label><select id="r-track">${S.tracks.map((tr, i) => `<option value="${i}">${esc(t.personas[i])} · ${esc(tr.track)}</option>`).join('')}</select></div>
            <fieldset class="f full"><legend>How will you join?</legend>
              <div class="seg"><label><input type="radio" name="mode" id="m-campus" value="On campus" checked>On campus</label><label><input type="radio" name="mode" id="m-remote" value="Remote">Remote</label></div></fieldset>
            <label class="check full" for="r-ok"><input type="checkbox" id="r-ok">I agree to the code of conduct.</label>
            <p class="err full" id="err" hidden></p><p class="ok full" id="ok" hidden></p>
            <button class="btn full" type="submit" id="r-submit">Seal it</button>
          </form>
          <aside class="mg-card" aria-label="Pass preview">
            <div class="mg-card-img" style="background-image:url('${esc(im.dossier)}')"><span class="mono">${esc(c.passRank)}</span><b class="mg-card-jp">${esc(t.glyphs[0])}</b></div>
            <div class="mg-card-body">
              <p class="mono">${esc(c.passTitle)} · ${esc(c.passLabel)}</p>
              <h3 class="disp" id="p-name">Your name</h3>
              <dl><dt>${esc(c.unitWord)}</dt><dd id="p-track"></dd><dt>Mode</dt><dd id="p-mode"></dd><dt>College</dt><dd id="p-college"></dd></dl>
              <p class="mono t2-pid" id="p-id"></p>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="sec g tex alt-bg" id="faq">
      <div class="in">
        <div class="sec-head"><div>${L('Questions')}<h2 class="disp">Before you enlist</h2></div></div>
        <div class="faq">${S.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
      </div>
    </section>

    <footer class="g">
      <div class="in">
        <div class="foot">
          <div><a class="logo disp" href="#top">${esc(nm)}</a><p>${esc(t.tagline)}</p></div>
          <div><h4>Volume</h4><ul><li><a href="#dossier">Dossier</a></li><li><a href="#protocol">${esc(c.tocTitle)}</a></li><li><a href="#units">Roster</a></li><li><a href="#archive">Archive</a></li></ul></div>
          <div><h4>Help</h4><ul><li><a href="#quests">Missions</a></li><li><a href="#register">Enlist</a></li><li><a href="#faq">FAQ</a></li></ul></div>
          <div class="game" id="game"><h4>Reflex trial</h4><p>Press start, then tap the moment the light turns on.</p>
            <div class="game-stage"><div class="bulb" aria-hidden="true"></div><button type="button" id="g-btn">Start</button></div>
            <p class="game-msg" id="g-msg" aria-live="polite"></p></div>
        </div>
        <div class="legal"><span>© 2026 ${esc(S.org)}</span><span>${esc(c.disclaimer)}</span></div>
      </div>
    </footer>
  </div>
</div>`;
  }

  window.T2_TEMPLATES = window.T2_TEMPLATES || {};
  window.T2_TEMPLATES.manga = render;
})();
