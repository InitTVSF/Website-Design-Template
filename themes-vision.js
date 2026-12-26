/* =====================================================================
   VISION × WANDA DESIGN — a 48-hour hackathon page built around Vision
   (logic) and Wanda (chaos magic). Rendered by layouts/vision.js with
   styles-vision.css. Open with ?theme=vision.

   fonts  loads the page's own fonts (Big Shoulders, Inter, JetBrains Mono)
          plus the alternate-reality fonts the warp effect switches to
   vars   colours and fonts for the shared chrome: theme bar swatches and
          the entry screen. The page itself keeps its own palette.
   images.hero  backdrop of the entry screen
   ===================================================================== */
(function () {
  const F = (q) => 'https://fonts.googleapis.com/css2?' + q + '&display=swap';

  window.THEMES.push({
    id: 'vision', layout: 'vision', label: 'Vision × Wanda', name: ['Vision ×', 'Wanda'],
    tagline: 'Two forces, one weekend. Build something that rewrites reality in 48 hours.',
    glyphs: ['✦'],
    fonts: F('family=Big+Shoulders:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700'
      + '&family=Unbounded:wght@900&family=Orbitron:wght@900&family=Syne:wght@400;800&family=Chakra+Petch:wght@400;700'
      + '&family=Space+Mono:wght@400;700&family=VT323&family=Rubik+Glitch&family=Monoton&family=Major+Mono+Display&family=Bungee'),
    tex: 'grain',
    vars: {
      bg: '#100B13', bg2: '#0B070D', fg: '#EEE9DF', muted: '#AAA0A5', acc: '#E51D4D', accfg: '#FFFFFF', hi: '#F45B83',
      card: '#EEE9DF', cardfg: '#100B13', ink: '#100B13', line: 'rgba(238,233,223,.22)', artbg: '#0B070D',
      display: "'Big Shoulders',sans-serif", body: "Inter,system-ui,sans-serif", mono: "'JetBrains Mono',ui-monospace,monospace",
      r: '0px', rb: '0px', bw: '1px', sh: 'none', shs: 'none', dcase: 'uppercase', dtrack: '0em'
    },
    images: { hero: 'assets/placeholder/vision/scarlet-orbit.jpg' }
  });
})();
