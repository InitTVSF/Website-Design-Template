/* =====================================================================
   PAPER GLOBE DESIGNS — the whole site is one paper dot globe. A curved
   wheel beside it lists every page (about, info, each track, schedule,
   prizes, FAQ, other designs, register). Turning the wheel spins the globe
   to that page's city; the city's country turns red and lifts off, a pin
   drops in, and the leaf on the right shows the page.
   Rendered by layouts/globe.js. Event details come from content.js.

   STOPS
   Each stop has a city that fits its theme:
     city   name shown on the globe and in the leaf
     c      [longitude, latitude] of the city
     iso    ISO 3166-1 numeric code of the country that lifts off
            (the map's country ids, e.g. '356' India)
     why    one line on why this city fits the page
     short  (tracks only) shorter wheel label
   tracks[] pairs with SITE.tracks by position. A track without an entry
   here sits at the home city.
   ===================================================================== */
(function () {
  const F = (q) => 'https://fonts.googleapis.com/css2?' + q + '&display=swap';

  /* home = your campus. Change it to your own city. */
  const home = { city: 'Dehradun', c: [78.03, 30.32], iso: '356' };

  window.THEMES.push({
    id: 'globe', layout: 'globe', label: 'Paper Globe', name: ['Paper Globe', 'Hack'],
    tagline: 'Every stop on this paper world is part of the hackathon.',
    glyphs: ['◍'],
    fonts: F('family=Figtree:wght@400;500;600&family=Fraunces:opsz,wght@9..144,500;9..144,600'),
    tex: 'none',
    jazz: 'assets/globe/jazz.mp3', /* background jazz: your own file, loops and starts by itself */
    vars: {
      bg: '#25160F', bg2: '#180D08', fg: '#F4EADB', muted: '#CDB89D', acc: '#CF3723', accfg: '#FFFFFF', hi: '#F1E7D6',
      card: '#F1E7D6', cardfg: '#2B1A12', ink: '#180D08', line: 'rgba(244,234,219,.16)', artbg: '#180D08',
      display: "'Fraunces',Georgia,serif", body: "'Figtree',system-ui,sans-serif", mono: 'ui-monospace,monospace',
      r: '16px', rb: '10px', bw: '1px', sh: 'none', shs: 'none', dcase: 'none', dtrack: '0em'
    },
    globe: {
      about:    { ...home, why: 'Home base: the campus where the hall stays open all night.' },
      info:     { city: 'Greenwich', c: [0, 51.48], iso: '826', why: 'Greenwich sits on the prime meridian, so it keeps the clock.' },
      tracks: [
        { city: 'San Francisco', c: [-122.42, 37.77], iso: '840', short: 'Web & App', why: 'The Bay Area, where much of the web was built and shipped.' },
        { city: 'Montreal', c: [-73.57, 45.5], iso: '124', short: 'AI & ML', why: 'Home of Mila, one of the labs where deep learning grew up.' },
        { city: 'Saint Petersburg', c: [30.32, 59.94], iso: '643', short: 'Coding', why: 'ITMO University here has won the ICPC world finals more times than any other team.' },
        { city: 'Las Vegas', c: [-115.14, 36.17], iso: '840', short: 'CTF', why: 'DEF CON meets here every summer, with one of the best-known CTF finals.' },
        { city: 'Tokyo', c: [139.69, 35.69], iso: '392', short: 'Game dev', why: 'The heart of Japan’s game industry.' },
        { city: 'Shenzhen', c: [114.06, 22.54], iso: '156', short: 'Hardware', why: 'Its electronics markets sell almost any part you can name.' }
      ],
      schedule: { city: 'Bern', c: [7.45, 46.95], iso: '756', why: 'Einstein worked out special relativity here in 1905. Time matters.' },
      prizes:   { city: 'Stockholm', c: [18.07, 59.33], iso: '752', why: 'Where most Nobel Prizes are handed out.' },
      faq:      { city: 'Alexandria', c: [29.92, 31.2], iso: '818', why: 'Its ancient library set out to collect every answer.' },
      designs:  { city: 'Milan', c: [9.19, 45.46], iso: '380', why: 'A capital of design, for the other looks this event can wear.' },
      register: { ...home, why: 'Back home: sign up and come to campus.' }
    }
  });
})();
