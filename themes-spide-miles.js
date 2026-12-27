/* =====================================================================
   SPIDE MILES — the Aarambh 4.0 Spider-Verse fest page (Mk-D-01/Spide-Miles)
   ported into the template. Rendered by layouts/spide-miles.js, styled by
   styles-spide-miles.css. Event facts (dates, tracks, timeline, prizes,
   FAQ, form endpoint) come from content.js; this file holds the look,
   the copy and the six spider personas.

   SPIDERS
   spiders[] pairs with SITE.tracks by position (track 1 = first spider).
     key      short id, used in the tabs and the register form
     hello    name on the "Hello my name is" sticker
     alias    hero name on the banner
     earth    dimension pill
     icon     emoji on the pass and in the tabs
     power    superpower line on the stage
     img      stage picture (any file under assets/)
     pos      object-position for that picture
     zoom     scale the picture around origin to crop in on the figure
     origin   point to zoom around, e.g. '86% 45%'
     look     stage palette: red | blue | noir | pink | violet | ham

   MEDIA
   media.video / media.audio are committed, compressed files (see
   assets/spidey/README.md). Bump ?v= whenever you replace one, so phones
   and caches fetch the new file instead of an old copy.
   Without them the "Now playing" card shows its poster and the theme bar
   has no sound button.
   Images in assets/placeholder/spidey are third-party art for internal
   review only. Replace them before deploying publicly.
   ===================================================================== */
(function () {
  const F = (q) => 'https://fonts.googleapis.com/css2?' + q + '&display=swap';
  const P = 'assets/placeholder/spidey/';

  window.THEMES.push({
    id: 'spidey', layout: 'spide-miles', label: 'Spide Miles', name: ['AARAMBH', '4.0'],
    tagline: 'With great power comes great code.',
    glyphs: ['🕷'],
    fonts: F('family=Bangers&family=Anton&family=Allura&family=Permanent+Marker&family=JetBrains+Mono:wght@400;700&family=Outfit:wght@400;600;800;900'),
    tex: 'halftone',
    vars: {
      bg: '#07070A', bg2: '#050608', fg: '#F4F4F5', muted: '#A1A1AA', acc: '#E11D48', accfg: '#FFFFFF', hi: '#38BDF8',
      card: '#13141F', cardfg: '#F8F9FA', ink: '#050608', line: 'rgba(248,249,250,.12)', artbg: '#050608',
      display: "'Bangers','Impact',sans-serif", body: "'Outfit',system-ui,sans-serif", mono: "'JetBrains Mono',ui-monospace,monospace",
      r: '6px', rb: '4px', bw: '3px', sh: '5px 5px 0 #E11D48, 9px 9px 0 #00F3FF', shs: '3px 3px 0 #000', dcase: 'uppercase', dtrack: '.04em'
    },

    brand: 'Codev',
    issue: 'VOL. IV // ISSUE #001',

    images: {
      hero: P + 'hero-figure.jpg', /* poster-arms-crossed, upscaled, with the baked-in red lettering darkened */
      /* section cards (the now-playing carousel uses these pictures) */
      rail: [
        { src: P + 'collage-fit.jpg', label: 'The verse', href: '#about', pos: '45% 28%' },
        { src: P + 'spiderverse-hero.jpg', label: 'Spiders', href: '#tracks', pos: '62% 40%' },
        { src: P + 'poster-spiderman.jpg', label: 'Timeline', href: '#schedule', pos: '50% 62%' },
        { src: P + 'poster-arms-crossed.jpg', label: 'Bounty', href: '#prizes', pos: '50% 30%' }
      ],
      collage: { top: P + 'poster-arms-crossed.jpg', mid: P + 'spiderverse-hero.jpg', fig: P + 'collage-fit.jpg', side: P + 'poster-spiderman.jpg' },
      city: P + 'poster-spiderman.jpg',
      bounty: P + 'poster-arms-crossed.jpg',
      now: P + 'spiderverse-hero.jpg'
    },

    media: {
      video: { src: 'assets/spidey/leap-of-faith.mp4?v=2', poster: P + 'spiderverse-hero.jpg' },
      audio: { src: 'assets/spidey/theme.mp3?v=2', volume: 0.6, title: "What's up danger" }
    },

    copy: {
      status: 'Portal open',
      mask: '“Can anyone wear the mask?”',
      sticker: "Codev's flagship tech festival",
      leapQuote: ['"When will I know I\'m ready?"', "You won't.", "It's a leap of faith."],
      nowTitle: 'Leap of Faith',
      nowSub: 'Into the Aarambh-verse',
      aboutScript: ['The fest is', 'Simple'],
      aboutKicker: 'Own the moment',
      aboutBig: 'With great code',
      aboutCaption: 'When you build something real, the whole night makes sense.',
      motto: 'No one can win every battle, but no hero should ever give up without a struggle.',
      tags: ['#CODEV', '#AARAMBH4', '#SPIDERVERSE'],
      timeTitle: 'Timeline',
      serial: 'SPD01',
      timeQuote: ['"With great power', 'comes great', 'responsibility"'],
      bountyWord: 'Bounty',
      passTitle: 'Spider-Pass',
      footer: 'Made for Earth-1610 and all dimensions beyond.',
      marquee: "CAN'T STOP ME NOW // WHAT'S UP DANGER // WITH GREAT POWER COMES GREAT CODE"
    },

    spiders: [
      { key: 'miles', hello: 'Miles Morales', alias: 'Spider-Man', earth: 'Earth-1610', icon: '🕷️', power: 'Venom strike: rapid deployment', img: P + 'spiderverse-hero.jpg', pos: '50% 50%', zoom: 1.9, origin: '86% 45%', look: 'red' },
      { key: 'peni', hello: 'Peni Parker', alias: 'SP//dr', earth: 'Earth-14512', icon: '🤖', power: 'Psychic link with the machine', img: P + 'collage-fit.jpg', pos: '50% 0%', zoom: 2, origin: '54% 13%', look: 'violet' },
      { key: 'peter', hello: 'Peter B. Parker', alias: 'Spider-Sense', earth: 'Earth-616', icon: '💻', power: 'Split-second reflexes', img: P + 'poster-spiderman.jpg', pos: '50% 75%', zoom: 1.15, origin: '50% 30%', look: 'blue' },
      { key: 'noir', hello: 'Peter Parker', alias: 'Spider-Noir', earth: 'Earth-90214', icon: '🕵️', power: 'Sees in black and white, finds every flaw', img: P + 'poster-arms-crossed.jpg', pos: '50% 25%', look: 'noir' },
      { key: 'gwen', hello: 'Gwen Stacy', alias: 'Spider-Gwen', earth: 'Earth-65', icon: '🎨', power: 'Rhythm, timing, a perfect drop', img: P + 'collage-fit.jpg', pos: '50% 100%', zoom: 2.8, origin: '91% 72%', look: 'pink' },
      { key: 'ham', hello: 'Peter Porker', alias: 'Spider-Ham', earth: 'Earth-8311', icon: '🐷', power: 'Cartoon physics, real circuits', img: P + 'banner-aarambh.jpg', pos: '50% 50%', zoom: 1.3, origin: '50% 40%', look: 'ham' }
    ]
  });
})();
