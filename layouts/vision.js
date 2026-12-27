/* =====================================================================
   VISION × WANDA — a 48-hour hackathon page built around Vision (logic)
   and Wanda (chaos magic). Listed under Type 2. Open with ?theme=vision.
   Ported from the inspo/vision prototype; issue #17.

   The page is self-contained, so it renders inside a shadow root:
   its CSS (styles-vision.css) and class names cannot clash with the
   shared styles or the other designs, and the core's generic scroll
   reveals (app.js motion()) leave it alone.

   Motion (all off with reduced motion):
   - images draw in as an ink sketch behind a scan line, then colour in
   - letter / word / decode text reveals, self-drawing borders, count-ups
   - reveals replay in both scroll directions (from above when scrolling up)
   - scroll-linked ticker, lean, parallax, progress bar; sparks, cursor
   - reality warp: hovering a heading glitches its letters through other
     fonts; every 4–5 movements (or on click / R) the page shifts, from the pointer, into another
     reality's fonts, then restores Earth-616

   Everything it starts (listeners, timers, loops, observers, the
   document-level CSS) is torn down by the cleanup mount() returns.
   ===================================================================== */
(function () {
  const KEY = 'vision';
  const IMG = 'assets/placeholder/vision/';

  /* rules that only work in the document, not in a shadow root */
  const GLOBAL_CSS = `@property --a{syntax:'<angle>';inherits:false;initial-value:0deg}
html.vt-warp::view-transition-old(root),html.vt-warp::view-transition-new(root){animation:none;mix-blend-mode:normal}
html.vt-warp::view-transition-new(root){animation:vwRiftIn 1.4s cubic-bezier(.7,0,.2,1) both}
html.vt-warp::view-transition-old(root){animation:vwRiftOut 1.4s ease both}
@keyframes vwRiftIn{0%{clip-path:circle(0 at var(--wx,50%) var(--wy,50%));filter:hue-rotate(-130deg) saturate(3.2) contrast(1.6) brightness(1.3)}45%{filter:hue-rotate(60deg) saturate(2) contrast(1.3)}75%{filter:hue-rotate(-15deg) saturate(1.3)}100%{clip-path:circle(160vmax at var(--wx,50%) var(--wy,50%));filter:none}}
.vw-ring{position:fixed;z-index:2147483000;width:160px;height:160px;margin:-80px 0 0 -80px;border-radius:50%;pointer-events:none;border:3px solid var(--rc,#f45b83);box-shadow:0 0 30px var(--rg,#e51d4d),inset 0 0 30px var(--rg,#e51d4d);view-transition-name:vw-ring;will-change:transform,opacity;animation:vwRing 1.2s cubic-bezier(.2,.7,.2,1) forwards}
.vw-ring:after{content:'';position:absolute;inset:18px;border-radius:50%;border:2px solid var(--rp,#eee9df);opacity:.6}
@keyframes vwRing{0%{transform:scale(.1);opacity:1}70%{opacity:.75}100%{transform:scale(9);opacity:0}}
html.vt-warp::view-transition-group(vw-ring),html.vt-warp::view-transition-new(vw-ring),html.vt-warp::view-transition-old(vw-ring){animation:none}
@media(prefers-reduced-motion:reduce){.vw-ring{display:none}}
@keyframes vwRiftOut{to{filter:blur(10px) hue-rotate(110deg) brightness(.45) saturate(2);transform:scale(1.14) rotate(-1.5deg)}}`;

  const markup = () => `<div class="grain"></div><div class="curtain" aria-hidden="true"><i></i><i></i><div><b>✦</b>BOOTING REALITY · 48:00:00</div></div>
<div class="progress" aria-hidden="true"></div><canvas id="sparks" aria-hidden="true"></canvas>
<div class="cursor" aria-hidden="true"></div><div class="cursor-dot" aria-hidden="true"></div><div class="touch-mark" aria-hidden="true"></div>
<header class="wrap topbar"><a class="brand" href="#home"><span class="sigil">✦</span> VISION × WANDA / HACK 01</a><nav class="nav" id="nav"><a class="active" href="#home">01 — Home</a><a href="#story">About</a><a href="#collection">Tracks</a><a href="#duo">How it works</a></nav><button class="menu" id="menu" aria-label="Toggle navigation">MENU +</button></header>
<main>
<section class="wrap hero" id="home"><div class="hero-copy"><div class="eyebrow">48-hour hackathon / Season 01</div><h1><span class="outline">VISION</span><span>× WANDA</span><span class="outline">REALITY</span></h1><p>Two forces, one weekend. Bring Vision’s logic and Wanda’s chaos, team up, and build something that rewrites reality in 48 hours.</p><div class="actions"><a class="btn" href="#duo">Register your team ↗</a><a class="text-link" href="#collection">Explore the tracks</a></div><div class="scroll-note">SCROLL TO ENTER THE HEX &nbsp; ↓</div></div><div class="hero-art"><img src="${IMG}scarlet-portrait.jpg" alt="Scarlet Witch surrounded by crimson and violet energy"><div class="orbit"><i></i></div><div class="float-label"><b>HEX / 48H</b>TEAMS: 2–4 MEMBERS<br>REGISTRATION: OPEN</div></div></section>
<div class="ticker" aria-hidden="true"><div class="ticker-track"><span>48 hours <em>✦</em> 4 tracks <em>✦</em> Build <em>✦</em> Break <em>✦</em> Rewrite reality <em>✦</em> Mentors all night <em>✦</em> Demo day <em>✦</em></span><span>48 hours <em>✦</em> 4 tracks <em>✦</em> Build <em>✦</em> Break <em>✦</em> Rewrite reality <em>✦</em> Mentors all night <em>✦</em> Demo day <em>✦</em></span></div></div>
<section class="split" id="story"><div class="wrap split-inner"><div class="split-visual"><img src="${IMG}scarlet-orbit.jpg" alt="Scarlet Witch casting cosmic magic"></div><div class="split-copy"><div class="eyebrow">Chapter 01 / The anomaly</div><h2>About the <span>Hack.</span></h2><p>Vision is built from logic; Wanda bends the rules of existence. This hackathon asks you to be both: engineer it properly, then imagine it wildly. First-timers and veterans are welcome. Form a team, pick a track and ship a working prototype before the clock runs out.</p><div class="facts"><div class="fact"><b>48</b><small>Hours of non-stop building</small></div><div class="fact"><b>04</b><small>Tracks to choose from</small></div><div class="fact"><b>2–4</b><small>Members per team</small></div><div class="fact"><b>01</b><small>Demo to change minds</small></div></div></div></div></section>
<section class="collection" id="collection"><div class="wrap"><div class="section-head"><div><div class="micro">Choose your power / 04 tracks</div><h2>The <span>Tracks</span></h2></div><p>Every track is a power. Pick one, or combine two and break the rules on purpose.</p></div><div class="cards"><a class="card" href="#duo"><img src="${IMG}vision-quest.jpg" alt="Vision in a futuristic portrait"><div class="card-meta"><b>Mind Stone</b><span>AI · ML ↗</span></div></a><a class="card" href="#duo"><img src="${IMG}scarlet-tarot.jpg" alt="Scarlet Witch in a tarot-inspired illustration"><div class="card-meta"><b>Chaos Magic</b><span>GAMES · XR ↗</span></div></a><a class="card" href="#duo"><img src="${IMG}vision-awakening.jpg" alt="Vision surrounded by radiant energy"><div class="card-meta"><b>Synthezoid</b><span>HARDWARE · IOT ↗</span></div></a><a class="card" href="#duo"><img src="${IMG}vision-and-wanda.jpg" alt="Vision and Wanda together in a vintage painted portrait"><div class="card-meta"><b>Westview</b><span>SOCIAL IMPACT ↗</span></div></a></div></div></section>
<section class="duo" id="duo"><div class="wrap duo-grid"><div class="duo-image"><img src="${IMG}editorial-duo.jpg" alt="Illustrated close-up of Wanda and Vision"></div><div class="duo-copy"><div class="micro">Chapter 02 / How it works</div><h2>Ship the<br><span>impossible</span><br>together.</h2><p>Register as a team of two to four. Pick a track when the hack opens, build for 48 hours with mentors on call through the night, then demo a working prototype to the judges.</p><ol class="steps"><li><b>01</b>Register your team</li><li><b>02</b>Pick a track at kickoff</li><li><b>03</b>Build for 48 hours</li><li><b>04</b>Demo to the judges</li></ol><a class="btn" href="#home">Register your team ↗</a></div></div></section>
</main><footer class="wrap footer"><span>© 2027 / VISION × WANDA HACK</span><span>AN UNOFFICIAL FAN-MADE CONCEPT</span><strong>MADE OF MIND & MAGIC ✦</strong></footer>`;

  function render() {
    return '<div id="vw-host" class="vw-host"></div>';
  }

  function mount(t, S, h) {
    const hostEl = document.getElementById('vw-host');
    if (!hostEl) return () => {};
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sr = hostEl.attachShadow({ mode: 'open' });
    /* hide until the stylesheet is in, so the page never flashes unstyled */
    hostEl.style.visibility = 'hidden';
    sr.innerHTML = `<link rel="stylesheet" href="styles-vision.css"><div class="vw${reduce ? '' : ' anim'}">${markup()}</div>`;
    const css = sr.querySelector('link');
    css.onload = css.onerror = () => { hostEl.style.visibility = ''; };

    const html = document.documentElement;
    const gstyle = document.createElement('style');
    gstyle.id = 'vw-global'; gstyle.textContent = GLOBAL_CSS;
    document.head.appendChild(gstyle);

    /* ---- lifecycle: everything below registers through these so cleanup can undo it ---- */
    const ac = new AbortController(), sig = ac.signal;
    let alive = true;
    const tms = new Set(), ivs = new Set(), obs = [], muts = [];
    const addEventListener = (type, fn, o) => window.addEventListener(type, fn, Object.assign({}, typeof o === 'object' ? o : {}, { signal: sig }));
    const setTimeout = (fn, ms) => { const id = window.setTimeout(() => { tms.delete(id); if (alive) fn(); }, ms); tms.add(id); return id; };
    const clearTimeout = (id) => { tms.delete(id); window.clearTimeout(id); };
    const setInterval = (fn, ms) => { const id = window.setInterval(() => { if (alive) fn(); }, ms); ivs.add(id); return id; };
    const clearInterval = (id) => { ivs.delete(id); window.clearInterval(id); };
    const requestAnimationFrame = (fn) => (alive ? window.requestAnimationFrame(fn) : 0);
    class IntersectionObserver extends window.IntersectionObserver { constructor(cb, o) { super(cb, o); obs.push(this); } }

    const root = sr.querySelector('.vw');
    const $ = (s, c = sr) => c.querySelector(s), $$ = (s, c = sr) => [...c.querySelectorAll(s)];
    const fine = matchMedia('(pointer:fine)').matches;
    const mk = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

    /* ---- nav menu (phones) ---- */
    (() => {
      const menu=sr.getElementById('menu'),nav=sr.getElementById('nav');menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'CLOSE −':'MENU +'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.textContent='MENU +'}));
    })();

    /* ---- in-page links: ids live in the shadow root, where the browser's #hash jump can't see them ---- */
    sr.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      const el = sr.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
      e.preventDefault(); el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      /* a reality warp resizes every heading, so if one lands mid-scroll the target moves:
         once the scroll settles, re-aim (up to 3 times) */
      let tries = 0, st = 0;
      const check = () => {
        const off = el.getBoundingClientRect().top, atEnd = scrollY >= document.documentElement.scrollHeight - innerHeight - 1;
        if (Math.abs(off) > 2 && !(off > 0 && atEnd) && ++tries < 4) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
        else window.removeEventListener('scroll', settle);
      };
      const settle = () => { clearTimeout(st); st = setTimeout(check, 180); };
      window.addEventListener('scroll', settle, { passive: true, signal: sig });
      settle();
    });

    if (!reduce) {
      /* ---- page motion ---- */
      try {
        const fine=matchMedia('(pointer:fine)').matches;
        const mk=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e};

        /* ---- text splitting (uses <i> so existing "h1 span" / "h2 span" rules don't match) ---- */
        function splitChars(el){let n=0;(function walk(node){[...node.childNodes].forEach(ch=>{
          if(ch.nodeType===3){const frag=document.createDocumentFragment();
            ch.textContent.split(/(\s+)/).forEach(part=>{if(!part)return;
              if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return}
              const w=mk('i','w');[...part].forEach(c=>{const s=mk('i','c');s.textContent=c;s.style.setProperty('--i',n++);w.appendChild(s)});frag.appendChild(w)});
            ch.replaceWith(frag)}
          else if(ch.nodeType===1&&ch.tagName!=='BR')walk(ch)})})(el);el.classList.add('split-h')}
        function splitWords(el){let n=0;el.innerHTML=el.textContent.split(/(\s+)/).map(p=>/^\s+$/.test(p)||!p?p:`<i class="wd" style="--i:${n++}">${p}</i>`).join('');el.classList.add('split-p')}

        const h1=$('.hero h1');splitChars(h1);h1.style.setProperty('--base','.08s');
        $$('h2').forEach(splitChars);
        $$('.hero-copy p,.split-copy p,.section-head p,.duo-copy p').forEach(p=>{splitWords(p);p.style.setProperty('--base',p.closest('.hero')?'.35s':'.12s')});

        /* ---- reveal targets ---- */
        const R=(el,d=0)=>{el.dataset.r='';el.style.setProperty('--d',d+'s')};
        $$('.eyebrow,.micro').forEach(e=>{R(e);e.dataset.scr=''});
        R($('.actions'),.5);R($('.scroll-note'),.7);R($('.duo-copy .btn'),.3);
        $$('.steps li').forEach((li,i)=>R(li,.18+i*.07));
        $$('.fact').forEach((f,i)=>{R(f,.15+i*.08);const b=$('b',f);b.dataset.scr='.2';if(/^\d+$/.test(b.textContent))b.dataset.count=''});
        $$('.footer>*').forEach((f,i)=>R(f,i*.08));
        $$('.nav a').forEach((a,i)=>a.style.setProperty('--i',i+2));$('.menu').style.setProperty('--i',2);
        $$('.card').forEach((c,i)=>{c.style.setProperty('--d',(i*.08)+'s');$('.card-meta span',c).dataset.scr='.55'});
        $('.float-label b').dataset.scr='.8';

        /* ---- drawing frames, scan lines, image clips ---- */
        const NS='http://www.w3.org/2000/svg';
        function frame(el){const s=document.createElementNS(NS,'svg');s.setAttribute('class','frame');s.setAttribute('aria-hidden','true');
          const r=document.createElementNS(NS,'rect');r.setAttribute('width','100%');r.setAttribute('height','100%');r.setAttribute('pathLength','1');s.appendChild(r);el.prepend(s)}
        $$('.hero-art,.split-visual,.card,.duo-image').forEach(c=>{
          const img=$('img',c);img.classList.add('draw');
          if(c.matches('.split-visual,.duo-image')){const w=mk('div','imgclip');img.replaceWith(w);w.appendChild(img);img.dataset.par=''}
          c.appendChild(mk('i','scan'));
          if(!c.matches('.hero-art'))frame(c)});
        $$('.fact').forEach(frame);

        const track=$('.ticker-track');track.innerHTML+=track.innerHTML;

        /* ---- scramble / decode ---- */
        const GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>*';
        // the real text is kept in data-orig so replays (and interrupted runs) never lose it
        const orig=el=>el.dataset.orig??(el.dataset.orig=el.textContent);
        function scramble(el,dur=900){const fin=orig(el),tok=el._tok=(el._tok||0)+1,st=performance.now();
          (function f(t){if(el._tok!==tok)return;const k=Math.min(1,(t-st)/dur);let s='';
            for(let i=0;i<fin.length;i++){const ch=fin[i];s+=(/\s/.test(ch)||i<k*fin.length)?ch:GL[Math.random()*GL.length|0]}
            el.textContent=s;if(k<1)requestAnimationFrame(f)})(st)}
        function countUp(el,dur=1200){const fin=orig(el),n=parseInt(fin,10),tok=el._tok=(el._tok||0)+1,st=performance.now();
          (function f(t){if(el._tok!==tok)return;const k=Math.min(1,(t-st)/dur),e=1-Math.pow(1-k,3);
            el.textContent=String(Math.round(n*e)).padStart(fin.length,'0');if(k<1)requestAnimationFrame(f)})(st)}
        function restore(el){if(el.dataset.orig!=null){el._tok=(el._tok||0)+1;el.textContent=el.dataset.orig}}

        /* ---- observer ---- */
        const delayOf=el=>parseFloat(getComputedStyle(el).getPropertyValue('--d'))||0;
        // reveals play only while you scroll down: an element resets once it is fully below the screen, so
        // scrolling back up finds everything above already in place. Anything first met while scrolling up
        // (say after reloading mid-page) appears already finished.
        let sdir=1,lastSY=scrollY;
        addEventListener('scroll',()=>{const y=scrollY;if(y!==lastSY){sdir=y<lastSY?-1:1;lastSY=y}},{passive:true});
        const timers=new WeakMap(),scrOf=el=>[el,...$$('[data-scr]',el)].filter(x=>x.dataset.scr!==undefined);
        const io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(!e.isIntersecting||el.classList.contains('in'))return;
          el.classList.add('in');
          if(sdir<0){finishNow(el);return}
          const d=delayOf(el),ts=[];
          scrOf(el).forEach(x=>{restore(x);ts.push(setTimeout(()=>(x.dataset.count!==undefined?countUp:scramble)(x),(d+(parseFloat(x.dataset.scr)||0))*1000))});
          if(el.matches('[data-r],.card'))ts.push(setTimeout(()=>el.classList.add('done'),(d+1.3)*1000));
          timers.set(el,ts)}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
        function finishNow(el){
          scrOf(el).forEach(restore);
          el.getAnimations({subtree:true}).forEach(a=>{const t=a.effect&&a.effect.getTiming();if(t&&t.iterations!==Infinity)try{a.finish()}catch(_){}});
          if(el.matches('[data-r],.card'))el.classList.add('done')}
        const out=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(e.isIntersecting||!el.classList.contains('in'))return;
          if(e.boundingClientRect.top<0)return; /* left over the top: stays finished */
          (timers.get(el)||[]).forEach(clearTimeout);scrOf(el).forEach(restore);el.classList.remove('in','done')}),{threshold:0});

        function start(){root.classList.add('ready');
          $$('.split-h,.split-p,[data-r],.hero-art,.split-visual,.card,.duo-image,.section-head').forEach(el=>{io.observe(el);out.observe(el)})}
        /* the site's entry screen ("press to enter") plays first when it is on: hold the intro until it
           lifts. Without it, the page's own curtain opens and the intro follows. */
        window.setTimeout(()=>{
          if(html.classList.contains('gated')){$('.curtain')?.remove();
            const mo=new MutationObserver(()=>{if(!html.classList.contains('gated')){mo.disconnect();setTimeout(start,150)}});
            mo.observe(html,{attributes:true,attributeFilter:['class']});muts.push(mo)}
          else{root.classList.add('curtain-on');setTimeout(start,600);setTimeout(()=>$('.curtain')?.remove(),1300)}},0);

        /* ---- active nav ---- */
        const links=$$('.nav a');
        const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
        $$('main section[id]').forEach(s=>navIO.observe(s));

        /* ---- scroll: progress + parallax ---- */
        const bar=$('.progress'),hero=$('.hero'),split=$('.split'),pars=$$('[data-par]');let ticking=false;
        function onScroll(){ticking=false;const y=scrollY,H=innerHeight,max=document.documentElement.scrollHeight-H;
          bar.style.transform=`scaleX(${max>0?y/max:0})`;
          const sr=split.getBoundingClientRect(),pr=pars.map(img=>img.parentNode.getBoundingClientRect());
          if(y<H*1.5)hero.style.setProperty('--sy',y.toFixed(1));
          if(sr.bottom>0&&sr.top<H)split.style.setProperty('--p',((sr.top+sr.height/2-H/2)/H).toFixed(3));
          pars.forEach((img,i)=>{const r=pr[i];if(r.bottom<0||r.top>H)return;
            const p=Math.max(-1,Math.min(1,(r.top+r.height/2-H/2)/H));img.style.translate=`0 ${(p*-45).toFixed(1)}px`})}
        addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
        addEventListener('resize',onScroll);onScroll();

        /* ---- scroll velocity: ticker follows your scroll speed and direction, blocks lean with it ---- */
        const tr=$('.ticker-track'),leaners=$$('.cards,.facts,.steps');
        let half=tr.scrollWidth/2,pos=0,vel=0,sv=0,prevY=scrollY,lastT=performance.now(),skew=0;
        addEventListener('resize',()=>half=tr.scrollWidth/2);document.fonts.ready.then(()=>half=tr.scrollWidth/2);
        (function loop(t){const dt=Math.min(50,t-lastT);lastT=t;
          const y=scrollY;vel=y-prevY;prevY=y;sv+=(vel-sv)*.12;
          pos=(pos+.085*dt+sv*.9)%half;if(pos<0)pos+=half;
          tr.style.transform=`translateX(${-pos.toFixed(1)}px)`;
          const k=Math.max(-4,Math.min(4,sv*.12));
          if(Math.abs(k-skew)>.01){skew=k;leaners.forEach(l=>l.style.transform=Math.abs(k)<.02?'':`skewY(${k.toFixed(2)}deg)`)}
          requestAnimationFrame(loop)})(lastT);

        /* ---- button ripple ---- */
        $$('.btn').forEach(b=>b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),s=mk('span','ripple');
          s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(()=>s.remove(),750)}));

        /* ---- pointer: hero tilt, cursor, magnetic buttons ---- */
        const mouse={x:innerWidth/2,y:innerHeight/2,in:false};
        addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.in=true},{passive:true});
        if(fine){
          const art=$('.hero-art'),aImg=$('img',art),orb=$('.orbit',art),cur=$('.cursor'),dot=$('.cursor-dot');
          let tx=0,ty=0,cx=mouse.x,cy=mouse.y;
          document.addEventListener('pointerleave',()=>{cur.classList.remove('on');dot.classList.remove('on')},{signal:sig});
          addEventListener('pointermove',()=>{cur.classList.add('on');dot.classList.add('on')},{passive:true,once:false});
          $$('a,button,.card').forEach(el=>{el.addEventListener('pointerenter',()=>cur.classList.add('hot'));el.addEventListener('pointerleave',()=>cur.classList.remove('hot'))});
          (function loop(){
            const hr=hero.getBoundingClientRect(),onHero=mouse.y>hr.top&&mouse.y<hr.bottom;
            const gx=onHero?(mouse.x/innerWidth-.5)*2:0,gy=onHero?((mouse.y-hr.top)/hr.height-.5)*2:0;
            tx+=(gx-tx)*.06;ty+=(gy-ty)*.06;
            if(hr.bottom>0){art.style.transform=`perspective(1100px) rotateY(${tx*6}deg) rotateX(${-ty*5}deg)`;
              aImg.style.translate=`${tx*-16}px ${ty*-10}px`;orb.style.translate=`${tx*34}px ${ty*22}px`}
            cx+=(mouse.x-cx)*.18;cy+=(mouse.y-cy)*.18;
            cur.style.translate=`${cx}px ${cy}px`;dot.style.translate=`${mouse.x}px ${mouse.y}px`;
            requestAnimationFrame(loop)})();
          $$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();
              b.style.translate=`${(e.clientX-r.left-r.width/2)*.3}px ${(e.clientY-r.top-r.height/2)*.4}px`});
            b.addEventListener('pointerleave',()=>b.style.translate='')});
          /* 3D tilt on track cards */
          $$('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
              c.style.transform=`perspective(800px) rotateX(${(-y*10).toFixed(2)}deg) rotateY(${(x*12).toFixed(2)}deg) translateY(-8px)`});
            c.addEventListener('pointerleave',()=>c.style.transform='')});
        } else {
          /* touch screens: a theme-coloured marker sits under your finger, follows it, and stays at the
             last spot you touched. Reality warps start from its centre. */
          const mk=$('.touch-mark');
          const put=(t)=>{mouse.x=t.clientX;mouse.y=t.clientY;mk.style.translate=`${t.clientX}px ${t.clientY}px`};
          addEventListener('touchstart',e=>{if(html.classList.contains('gated')||!e.touches[0])return;put(e.touches[0]);mk.classList.add('on','down')},{passive:true});
          addEventListener('touchmove',e=>{if(e.touches[0])put(e.touches[0])},{passive:true});
          addEventListener('touchend',()=>mk.classList.remove('down'),{passive:true});
          addEventListener('touchcancel',()=>mk.classList.remove('down'),{passive:true});
        }

        /* ---- spark field (runs only while hero or footer is on screen) ---- */
        const cv=$('#sparks'),g=cv.getContext('2d');let W,H,running=false;const P=[];
        function size(){const dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}
        size();addEventListener('resize',size);
        const COLS=['229,29,77','244,91,131','255,214,226','168,120,255'];
        for(let i=0;i<(W<700?40:80);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:.5+Math.random()*1.8,vx:(Math.random()-.5)*.25,vy:-.12-Math.random()*.5,ph:Math.random()*6.3,star:Math.random()<.14,c:COLS[Math.random()*COLS.length|0]});
        function sparkle(x,y,s){g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill()}
        function draw(t){if(!running)return;g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
          for(const p of P){const dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;
            if(mouse.in&&d2<16000){const f=(1-d2/16000)*1.6,d=Math.sqrt(d2)||1;p.x+=dx/d*f;p.y+=dy/d*f}
            p.x+=p.vx;p.y+=p.vy;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;
            const a=.25+.75*Math.abs(Math.sin(t*.0015+p.ph));
            if(p.star){g.fillStyle=`rgba(${p.c},${a})`;sparkle(p.x,p.y,p.r*4)}
            else{g.fillStyle=`rgba(${p.c},${a*.15})`;g.beginPath();g.arc(p.x,p.y,p.r*4,0,7);g.fill();
              g.fillStyle=`rgba(${p.c},${a})`;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}}
          g.globalCompositeOperation='source-over';requestAnimationFrame(draw)}
        const vis=new Set();
        const sIO=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));
          const want=vis.size>0&&!document.hidden;if(want&&!running){running=true;requestAnimationFrame(draw)}else if(!want){running=false;g.clearRect(0,0,W,H)}});
        [hero,$('.footer')].forEach(el=>sIO.observe(el));
        document.addEventListener('visibilitychange',()=>{if(document.hidden)running=false;else if(vis.size&&!running){running=true;requestAnimationFrame(draw)}},{signal:sig});
      } catch (err) { console.error(err); root.classList.remove('anim'); $('.curtain')?.remove(); }

      /* ---- film grain: a 160px noise tile drawn once (a live SVG noise filter re-renders on every frame) ---- */
      try {
        const g=document.createElement('canvas');g.width=g.height=160;const gx=g.getContext('2d'),im=gx.createImageData(160,160);
        for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255|0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=140}
        gx.putImageData(im,0,0);$('.grain').style.backgroundImage=`url(${g.toDataURL()})`;
      } catch (err) { console.error(err); }

      /* ---- reality warp ---- */
      try {
        const BASE={fd:'Big Shoulders',w:900,ds:.95,lhk:1.09};
        const REALITIES=[
          {id:'838',fd:'Unbounded',w:900,fb:'Syne',fm:'Space Mono'},
          {id:'1218',fd:'Orbitron',w:900,fb:'Chakra Petch',fm:'VT323'},
          {id:'10005',fd:'Rubik Glitch',w:400,fb:'Space Mono',fm:'Space Mono'},
          {id:'199999',fd:'Monoton',w:400,fb:'Syne',fm:'Major Mono Display'},
          {id:'2149',fd:'Bungee',w:400,fb:'Chakra Petch',fm:'VT323'}];
        const GLYPH_FONTS=['Unbounded','Orbitron','Rubik Glitch','Monoton','Bungee','VT323','Major Mono Display','Syne','Space Mono','Chakra Petch'];
        const TINTS=['var(--red)','var(--pink)','#2ee6ff','#ffffff'];
        /* colourways borrowed from the site's other themes; every warp pairs a font set with one of them */
        const PALETTES=[
          {name:'Sicko Mode',ink:'#0D0912',paper:'#F3ECDD',red:'#FF5A36',pink:'#FFD400'},
          {name:'Spide Miles',ink:'#07070A',paper:'#F4F4F5',red:'#E11D48',pink:'#38BDF8'},
          {name:'Doomsday',ink:'#0D100C',paper:'#E9E2CC',red:'#C9A45C',pink:'#8DB36A'},
          {name:'Demon Slayer',ink:'#140E0F',paper:'#F2E9DA',red:'#D12A2A',pink:'#F2B632'},
          {name:'Hyakki Hack',ink:'#15132B',paper:'#F2E6CC',red:'#E0452B',pink:'#F5B841'},
          {name:'Code Escape',ink:'#151B1C',paper:'#E8E1D6',red:'#F2E52B',pink:'#F2E52B'},
          {name:'Hanami Hack',ink:'#2A1E4A',paper:'#FFF4F6',red:'#F7B6C2',pink:'#FFB86B'},
          {name:'Robo Rōnin',ink:'#1A2233',paper:'#E9ECF4',red:'#E8485A',pink:'#FF8A7A'},
          {name:'Cipher Night',ink:'#1F2A4D',paper:'#F1E6D0',red:'#C7412F',pink:'#F2B39F'},
          {name:'Paper Globe',ink:'#25160F',paper:'#F4EADB',red:'#CF3723',pink:'#F1E7D6'},
          {name:'Ultron',ink:'#0A0A0B',paper:'#EDE6D6',red:'#E1141E',pink:'#E8C46A'}];
        const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
        const mixC=(a,b,k)=>`color-mix(in srgb,${a} ${k}%,${b})`;
        /* the rest of the page's colours follow from the four picked ones; a light accent gets dark text */
        function paletteVars(pl){const light=lum(pl.red)>.35;return{
          '--ink':pl.ink,'--paper':pl.paper,'--red':pl.red,'--pink':pl.pink,
          '--wine':mixC(pl.red,'#000',light?45:55),'--violet':mixC(pl.pink,pl.ink,30),
          '--muted':mixC(pl.paper,pl.ink,62),'--line':mixC(pl.paper,'transparent',22),
          '--on':light?pl.ink:'#fff','--tint':light?mixC(pl.ink,pl.red,85):mixC(pl.pink,'#fff',22),'--tint2':light?mixC(pl.ink,pl.red,75):mixC(pl.pink,'#fff',32),
          '--g1':light?mixC(pl.red,'#fff',82):mixC(pl.red,'#000',68),'--g3':light?mixC(pl.red,'#000',72):mixC(pl.red,pl.ink,45),
          '--card2':mixC(pl.red,'#000',light?88:82),'--hot':mixC(pl.red,'#fff',75),
          '--art1':pl.red,'--art2':mixC(pl.red,'#000',35),'--art3':pl.ink,
          /* light accents are too faint as text on the light Tracks section: it gets a deeper shade */
          '--red-deep':mixC(pl.red,pl.ink,45),'--pink-deep':mixC(pl.pink,pl.ink,50)}}
        const PAL_KEYS=Object.keys(paletteVars(PALETTES[0]));

        /* size each reality's headline so it keeps the layout (measured against Big Shoulders) */
        const cv=document.createElement('canvas').getContext('2d');
        const meas=(n,w)=>{cv.font=`${w} 100px '${n}', sans-serif`;const m=cv.measureText('VISION\u00d7WANDAREALITY');return{w:m.width,cap:cv.measureText('HXE').actualBoundingBoxAscent}};
        function fit(r){const b=meas(BASE.fd,BASE.w),a=meas(r.fd,r.w);r.ds=Math.max(.35,Math.min(1.1,BASE.ds*b.w/a.w));r.lhk=Math.max(1,Math.min(1.6,(a.cap*r.ds)/(b.cap*BASE.ds)));r.lsk=Math.max(0,Math.min(1,(r.ds-.6)/.3))}
        REALITIES.forEach(r=>{r.ds=.55;r.lhk=1.1;r.lsk=0});
        setTimeout(()=>Promise.all([BASE,...REALITIES].flatMap(r=>[document.fonts.load(`${r.w} 40px '${r.fd}'`),r.fb&&document.fonts.load(`40px '${r.fb}'`),r.fm&&document.fonts.load(`40px '${r.fm}'`)])).then(()=>REALITIES.forEach(fit)).catch(()=>{}),2500);

        /* liquid displacement filter */
        const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
        svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;width:0;height:0';
        svg.innerHTML='<filter id="warp" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
        root.appendChild(svg);
        const disp=svg.querySelector('feDisplacementMap');
        let wobbleEnd=0;
        function wobble(els,dur=900,peak=34){
          els.forEach(e=>e.style.filter='url(#warp)');
          const st=performance.now();wobbleEnd=st+dur;
          (function f(t){const k=Math.min(1,(t-st)/dur);
            disp.setAttribute('scale',(peak*Math.sin(Math.PI*Math.min(1,k*1.4))*(1-k)).toFixed(1));
            if(k<1)requestAnimationFrame(f);else if(performance.now()>=wobbleEnd-5){disp.setAttribute('scale','0');els.forEach(e=>e.style.filter='')}})(st)}

        /* letter glitch: each character flickers through other realities' fonts, widths locked so nothing reflows */
        function glitch(el,frames=13){
          if(el._g)return;el._g=true;
          const cs=$$('.c',el);if(!cs.length){el._g=false;return}
          cs.forEach(c=>c.style.width=c.offsetWidth+'px');el.classList.add('warping');wobble([el],frames*62,22);
          let f=0;const iv=setInterval(()=>{f++;
            const settle=f/frames;
            cs.forEach(c=>{if(Math.random()>settle*.9&&Math.random()<.6){c.style.fontFamily=`'${GLYPH_FONTS[Math.random()*GLYPH_FONTS.length|0]}'`;c.style.color=Math.random()<.25?TINTS[Math.random()*TINTS.length|0]:''}else{c.style.fontFamily='';c.style.color=''}});
            if(f>=frames){clearInterval(iv);cs.forEach(c=>{c.style.fontFamily='';c.style.color='';c.style.width=''});el.classList.remove('warping');el._g=false}},62)}
        $$('h1,h2').forEach(h=>h.addEventListener('pointerenter',()=>glitch(h)));
        const h1=$('.hero h1');
        setInterval(()=>{const r=h1.getBoundingClientRect();if(!document.hidden&&!busy&&r.bottom>0&&r.top<innerHeight&&h1.classList.contains('in'))glitch(h1,16)},7000);

        /* whole-page reality shift */
        const hud=document.createElement('div');hud.className='warp-hud';hud.setAttribute('role','status');root.appendChild(hud);
        const hint=document.createElement('div');hint.className='warp-hint';hint.innerHTML='<b>✦</b> Reality shifts as you move<span class="k"> · click empty space or press R to warp now</span>';root.appendChild(hint);
        let busy=false,last=null,lastPal=null,warped=false;
        addEventListener('scroll',()=>hint.classList.toggle('gone',warped||scrollY>innerHeight*.6),{passive:true});
        function setReality(r,pl){
          const s=root.style;
          if(pl)Object.entries(paletteVars(pl)).forEach(([k,v])=>s.setProperty(k,v));else PAL_KEYS.forEach(k=>s.removeProperty(k));
          if(r){s.setProperty('--fd',`'${r.fd}', sans-serif`);s.setProperty('--fb',`'${r.fb}', sans-serif`);s.setProperty('--fm',`'${r.fm}', monospace`);s.setProperty('--ds',r.ds.toFixed(3));s.setProperty('--lhk',(r.lhk*BASE.lhk).toFixed(3));s.setProperty('--lsk',r.lsk.toFixed(2))}
          else['--fd','--fb','--fm','--ds','--lhk','--lsk'].forEach(p=>s.removeProperty(p));
          root.classList.toggle('lightacc',!!pl&&lum(pl.red)>.35);
          root.classList.toggle('shifted',!!r)}
        /* keep your reading position: the new fonts resize every heading, so pin whatever block is at the
           top of the screen and scroll by however far it moved */
        const ANCHORS='.hero-copy>*,.hero-art,.ticker,.split-visual,.split-copy>*,.section-head,.card,.duo-image,.duo-copy>*,.footer';
        function keepPlace(fn){
          const a=$$(ANCHORS).find(e=>e.getBoundingClientRect().bottom>0),before=a&&a.getBoundingClientRect().top;
          fn();
          if(a){const d=a.getBoundingClientRect().top-before;if(Math.abs(d)>.5)window.scrollTo({top:scrollY+d,behavior:'instant'})}}
        async function transition(fn,x,y){
          html.style.setProperty('--wx',x+'px');html.style.setProperty('--wy',y+'px');
          const fl=document.createElement('div');fl.className='warp-flash';root.appendChild(fl);setTimeout(()=>fl.remove(),1250);
          /* shockwave ring: lives outside the page, in its own transition layer, so the rift's mask doesn't clip it */
          const burst=()=>{const cs=getComputedStyle(root),ring=document.createElement('div');ring.className='vw-ring';
            ring.style.cssText=`left:${x}px;top:${y}px;--rc:${cs.getPropertyValue('--pink')};--rg:${cs.getPropertyValue('--red')};--rp:${cs.getPropertyValue('--paper')}`;
            document.body.appendChild(ring);setTimeout(()=>ring.remove(),1300)};
          $$('h1.in,h2.in').filter(e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).forEach(h=>glitch(h,20));
          if(document.startViewTransition){html.classList.add('vt-warp');try{await document.startViewTransition(()=>{keepPlace(fn);burst()}).finished}catch(e){}html.classList.remove('vt-warp')}
          else{keepPlace(fn);burst()}
          wobble($$('h1.in,h2.in').filter(e=>{const r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}),1500,75)}
        async function shift(x=innerWidth/2,y=innerHeight/2,auto=false){
          if(busy)return;busy=true;if(!auto){warped=true;hint.classList.add('gone')}
          const pool=REALITIES.filter(r=>r!==last),r=pool[Math.random()*pool.length|0];last=r;
          const pp=PALETTES.filter(q=>q!==lastPal),pl=pp[Math.random()*pp.length|0];lastPal=pl;
          charge();
          await transition(()=>setReality(r,pl),x,y);
          for(let n=auto?2:3;n>0;n--){hud.innerHTML=`⟲ Reality <b>${r.id}</b> · ${pl.name} · 616 in ${n}`;hud.classList.add('on');await new Promise(res=>setTimeout(res,1000))}
          /* don't snap back mid-scroll either: the restore resizes the headings too */
          while(performance.now()-lastUserScroll<600&&!html.classList.contains('autoscrolling'))await new Promise(res=>setTimeout(res,200));
          hud.innerHTML='⟲ Restoring <b>Earth-616</b>';
          await transition(()=>setReality(null),x,y);
          hud.classList.remove('on');busy=false}
        addEventListener('click',e=>{
          if(e.button!==0||e.pointerType==='touch'||html.classList.contains('gated')||e.composedPath().some(n=>n.matches&&n.matches('a,button,input,select,textarea,label,.card,.nav,.menu,#tbar,#gate')))return;
          if(String(getSelection())!=='')return;shift(e.clientX,e.clientY)});
        /* warps start from the pointer: the mouse cursor, or the marker under your finger */
        const ptr={x:innerWidth/2,y:innerHeight*.45};
        addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY},{passive:true});
        addEventListener('touchstart',e=>{const t=e.touches[0];if(t){ptr.x=t.clientX;ptr.y=t.clientY}},{passive:true});
        addEventListener('touchmove',e=>{const t=e.touches[0];if(t){ptr.x=t.clientX;ptr.y=t.clientY}},{passive:true});
        const marks=[$('.cursor'),$('.touch-mark')].filter(Boolean);
        function charge(){marks.forEach(m=>{m.classList.remove('charge');void m.offsetWidth;m.classList.add('charge');setTimeout(()=>m.classList.remove('charge'),800)})}
        /* every 4 or 5 movements the page warps: a mouse sweep that comes to rest counts as one, and so
           does each touch. It waits while the page is scrolling, so text doesn't reflow under you. */
        let lastUserScroll=0;addEventListener('scroll',()=>lastUserScroll=performance.now(),{passive:true});
        const need=()=>4+(Math.random()<.5?0:1);
        let moves=0,goal=need(),pending=false,travel=0,lx=null,ly=null,restT=0;
        function count(){
          if(busy||pending||document.hidden||!root.classList.contains('ready')||html.classList.contains('gated'))return;
          if(++moves<goal)return;
          moves=0;goal=need();pending=true;fire()}
        async function fire(){
          while(document.hidden||(performance.now()-lastUserScroll<500&&!html.classList.contains('autoscrolling')))await new Promise(res=>setTimeout(res,150));
          pending=false;await shift(ptr.x,ptr.y,true)}
        addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;
          if(lx!=null)travel+=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;
          clearTimeout(restT);restT=setTimeout(()=>{if(travel>=120)count();travel=0},220)},{passive:true});
        addEventListener('touchstart',()=>count(),{passive:true});
        addEventListener('keydown',e=>{if((e.key==='r'||e.key==='R')&&!html.classList.contains('gated')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))shift(ptr.x,ptr.y)});
      } catch (err) { console.error(err); }
    }

    return () => {
      alive = false; ac.abort();
      tms.forEach((id) => window.clearTimeout(id)); ivs.forEach((id) => window.clearInterval(id));
      obs.forEach((o) => o.disconnect()); muts.forEach((o) => o.disconnect());
      gstyle.remove();
      html.classList.remove('vt-warp');
      html.style.removeProperty('--wx'); html.style.removeProperty('--wy'); document.querySelectorAll('.vw-ring').forEach((n) => n.remove());
    };
  }

  window.LAYOUTS = window.LAYOUTS || {};
  /* fetched in the background by app.js so switching to this design is instant */
  const prefetch = ['styles-vision.css', ...['scarlet-portrait', 'scarlet-orbit', 'vision-quest', 'scarlet-tarot', 'vision-awakening', 'vision-and-wanda', 'editorial-duo'].map((n) => IMG + n + '.jpg')];
  window.LAYOUTS[KEY] = { label: 'Vision × Wanda', type: 'Type 2', name: 'Vision × Wanda hackathon page: ink-sketch image reveals, reversible scroll motion, reality warp', prefetch, render, mount };
})();
