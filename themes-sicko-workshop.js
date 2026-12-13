/* =====================================================================
   SICKO-WORKSHOP DESIGNS — "beat switch" pages: one page, three eras, and two
   scroll-driven transitions between them (old tech → new tech).
   Rendered by layouts/sicko-workshop.js. Art is drawn in code; nothing here is
   copied from the inspiration images.

   AUDIO
   media.track  a song file you supply (e.g. assets/sicko/track.mp3).
                It is git-ignored on purpose: do not commit or deploy a
                song you do not hold the rights to. It is the only music:
                if the file is missing, the page stays silent (the visuals
                still pulse on their own clock).
   media.cues   one segment per era, in seconds. While a visitor is in an
                era, that segment loops; crossing a beat switch jumps to the
                next segment with a tape-stop effect. The values below were
                measured from the local track (see the note next to them).
   media.video  optional muted clip (your own or licensed) shown in the
                monitor section instead of the code-drawn visualizer.
   ===================================================================== */
(function () {
  const F = (q) => 'https://fonts.googleapis.com/css2?' + q + '&display=swap';

  window.THEMES.push({
    id: 'sicko', layout: 'sicko-workshop', label: 'Sicko Mode', name: ['SICKO', 'MODE'],
    tagline: 'A two-day workshop on rebuilding old tech with new tools.',
    glyphs: ['⏻'],
    fonts: F('family=Archivo:wdth,wght@62..125,400..900&family=VT323&family=JetBrains+Mono:wght@400;600'),
    tex: 'grain',
    vars: {
      bg: '#0D0912', bg2: '#08060C', fg: '#F3ECDD', muted: '#A79FB0', acc: '#FF5A36', accfg: '#120A10', hi: '#FFD400',
      card: '#E9E2D0', cardfg: '#2A0F1F', ink: '#08060C', line: 'rgba(243,236,221,.14)', artbg: '#08060C',
      display: "'Archivo',sans-serif", body: "'Archivo',sans-serif", mono: "'JetBrains Mono',monospace",
      r: '0px', rb: '0px', bw: '2px', sh: 'none', shs: 'none', dcase: 'uppercase', dtrack: '-.02em'
    },

    media: {
      track: 'assets/sicko/track.mp3',
      /* Measured from assets/sicko/track.mp3 (bass envelope + onsets): beat switch 1 is the first
         bass hit at 60.8 s after a near-silent gap (59.6–60.5 s); beat switch 2 is the hit at 165.8 s
         after the breakdown (bass drops out at 154.2 s). Each era loops its own part, ending just before
         the gap, and crossing a switch on the page tape-stops straight onto the song's new beat.
         Different file? Re-measure, or tune by ear with the time readout in the sound dock. */
      cues: [
        { start: 0, end: 59.5 },       /* era I   · beige:   intro + first beat */
        { start: 60.75, end: 153.8 },  /* era II  · thermal: from the first switch to the breakdown */
        { start: 165.8, end: 310 }     /* era III · signal:  from the second switch to the fade-out */
      ],
      volume: 0.85,
      video: null                  /* e.g. { src: 'assets/sicko/amv.mp4', poster: 'assets/sicko/amv.jpg' } */
    },

    workshop: {
      kicker: 'Workshop showcase · 2 days · 3 eras',
      pitch: 'Bring a dead idea from 1997. Leave with it running on 2026 hardware. Two days of hands-on sessions, then a showcase night where every team demos its rebuild.',
      rotate: [['floppy', 'cloud'], ['dial-up', 'realtime'], ['pixels', 'shaders'], ['Clippy', 'agents'], ['breadboard', 'ESP32'], ['CRT', 'computer vision']],
      stats: [['2', 'Days'], ['6', 'Rebuilds'], ['60', 'Seats'], ['1', 'Showcase night']],

      eras: [
        { n: 'I', year: '1997', name: 'Beige', line: 'Beige boxes, floppy disks, a modem that screams.' },
        { n: 'II', year: '2009', name: 'Thermal', line: 'Everything gets a sensor. Everything gets hot.' },
        { n: 'III', year: '2026', name: 'Signal', line: 'Models, microcontrollers and light.' }
      ],

      about: [
        { k: 'The idea', t: 'Old to new', p: 'Each module takes one piece of old technology, shows how it worked, and rebuilds it with today’s tools.' },
        { k: 'The format', t: 'Hands-on', p: 'Short talks, then long build blocks. Mentors walk the room. Laptops open the whole time.' },
        { k: 'The finish', t: 'Showcase night', p: 'Every team demos on stage. Visitors walk the floor, vote, and play with what you built.' }
      ],

      modules: [
        { old: 'Pixels', neo: 'Shaders', what: 'Draw an 8-bit sprite by hand, then rebuild it as a GPU shader that runs at 120 fps.', who: 'Graphics', heat: 38.4, hrs: 3 },
        { old: 'Floppy', neo: 'Cloud', what: 'Ship a site the way it shipped on disk, then deploy it worldwide in one command.', who: 'Web', heat: 34.1, hrs: 2 },
        { old: 'Dial-up', neo: 'Realtime', what: 'Hear a modem handshake, then build a live multiplayer cursor with WebSockets.', who: 'Networks', heat: 36.9, hrs: 3 },
        { old: 'Clippy', neo: 'Agents', what: 'Script a 1997 help assistant, then give it tools and a language model.', who: 'AI', heat: 39.2, hrs: 4 },
        { old: 'Breadboard', neo: 'ESP32', what: 'Blink an LED with wires and resistors, then make it report to your phone over Wi-Fi.', who: 'Hardware', heat: 35.6, hrs: 3 },
        { old: 'CRT', neo: 'Vision', what: 'Learn how a CRT drew images, then use a camera and a small model to see the room.', who: 'Computer vision', heat: 37.7, hrs: 3 }
      ],

      sides: [
        { side: 'A', day: 'Day 1', title: 'Old', items: [
          ['09:30', 'Boot sequence', 'Check-in, badges, coffee.'],
          ['10:00', 'Keynote: how it used to work', 'A tour of beige hardware.'],
          ['11:00', 'Module block 1', 'Pixels · Floppy · Breadboard.'],
          ['13:00', 'Lunch', 'Swap ideas with other teams.'],
          ['14:00', 'Module block 2', 'Dial-up · Clippy · CRT.'],
          ['17:30', 'Team matching', 'Pick the rebuild you will ship.']
        ] },
        { side: 'B', day: 'Day 2', title: 'New', items: [
          ['09:30', 'Warm boot', 'Stand-up with your mentor.'],
          ['10:00', 'Build block', 'Five hours, mentors on the floor.'],
          ['15:00', 'Code freeze', 'Last commit. Rehearse the demo.'],
          ['16:00', 'Showcase night', 'Doors open to visitors.'],
          ['18:00', 'Demos on stage', 'Three minutes per team.'],
          ['19:30', 'Awards + closing', 'Votes counted live.']
        ] }
      ],

      showcase: [
        { k: '01', t: 'Demo slot', p: 'Every team gets three minutes on stage and a table on the floor.' },
        { k: '02', t: 'People’s vote', p: 'Visitors vote by scanning the code at your table.' },
        { k: '03', t: 'Certificate', p: 'A certificate for every participant who demos.' },
        { k: '04', t: 'Best rebuild', p: 'A jury award for the most surprising old-to-new idea.' }
      ],

      faq: [
        ['Do I need experience?', 'No. Each module starts from zero, and mentors pair beginners with experienced students.'],
        ['What should I bring?', 'A laptop and charger. Hardware kits are provided for the ESP32 module.'],
        ['Can I come for one day only?', 'Day 1 works on its own. To demo at the showcase, you need to attend Day 2 as well.'],
        ['Is it free?', 'Yes, for students. Seats are limited, so register early.'],
        ['Can visitors come to the showcase?', 'Yes. The showcase floor on Day 2 is open to everyone on campus from 16:00.']
      ],

      outro: ['OLD TOOLS.', 'NEW TRICKS.']
    }
  });
})();
