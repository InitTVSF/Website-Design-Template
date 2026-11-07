/* =====================================================================
   SITE CONTENT — edit this file to change event details.
   Designs (themes.js) change the look, event name and track personas.
   ===================================================================== */
window.SITE = {
  /* Theme shown on first visit. One of the ids in themes.js
     (hyakki, treasure, escape, hanami, onictf, paper, render, archive, robo, prompt, cipher).
     A visitor can also open a theme directly with ?theme=render */
  defaultTheme: 'hyakki',

  /* Floating theme bar. Set to false for a final single-theme deployment.
     ?bar=0 in the URL hides it too. */
  showThemeBar: true,

  /* "Press to enter" screen shown when the page opens. Its click is what lets the
     browser play sound. Per-theme text and animation: gates.js.
     'always' = every page load · 'session' = once per browser tab · false = never.  ?gate=0 skips it too. */
  gate: 'always',


  /* Where the registration form sends data (JSON POST).
     Works with Formspree (https://formspree.io), a Google Apps Script web app, or your own API.
     Leave empty and the form runs in demo mode: it builds the pass but sends nothing. */
  formEndpoint: '',

  org: 'Your Club',

  event: {
    dates: '12–13 Dec 2026',
    start: '2026-12-12T10:00:00+05:30',   // countdown target (ISO, with timezone)
    where: 'On campus + remote',
    price: 'Free for students',
    pitch: '24 hours, six tracks, one rule: ship something that works before sunrise.'
  },

  stats: [['₹75,000', 'Prize pool'], ['6', 'Tracks'], ['800+', 'Builders'], ['24 hrs', 'Non-stop']],

  band: ['Ship before sunrise', 'Six tracks', '₹75,000 in prizes', '12–13 Dec', '800 builders', 'Free for students'],

  about: {
    title: 'What is this?',
    intro: 'One night, one campus, a few hundred students building things that work by morning.',
    panels: [
      { label: 'The night', title: '24 hours, one campus', text: 'Hack in the main hall or join remotely. Mentors stay up with you and the hall stays open all night.' },
      { label: 'The rule', quote: 'Judges see a working demo, not slides.' },
      { label: 'The crew', title: 'Come with a team or find one', text: 'Teams of up to four, or join a solo track. Beginners get a mentor in the first hour.' }
    ]
  },

  tracks: [
    { track: 'Web & App', team: '2–4 people', bounty: '₹15,000', stack: 'React, Next.js, Flutter, Firebase', power: 'Turns one idea into an interface on every screen.' },
    { track: 'AI & ML', team: '2–4 people', bounty: '₹15,000', stack: 'PyTorch, LLM APIs, computer vision', power: 'Teaches machines something useful in 24 hours.' },
    { track: 'Competitive coding', team: 'Solo', bounty: '₹8,000', stack: 'C++, Java, Python · 3-hour contest', power: 'Solves the problem before it finishes loading.' },
    { track: 'Cybersecurity CTF', team: '1–3 people', bounty: '₹8,000', stack: 'Web, pwn, crypto, forensics', power: 'Finds the door nobody meant to leave open.' },
    { track: 'Game dev', team: '1–4 people', bounty: '₹7,000', stack: 'Unity, Godot, Phaser', power: 'Builds a game you play once, then again.' },
    { track: 'Hardware & IoT', team: '2–4 people', bounty: '₹7,000', stack: 'ESP32, Arduino, sensors · kit provided', power: 'Makes physical things light up, move and report back.' }
  ],

  timeline: [
    { label: 'Day 1', date: '12 Dec', title: 'The start', items: [
      ['08:30', 'Check-in', 'Collect your badge at Gate 2.'],
      ['09:00', 'Team matching', 'Solo? Find a crew here.'],
      ['10:00', 'Hacking starts', 'The clock starts.'],
      ['13:00', 'Lunch + mentor round 1', 'Mentors visit every table.'],
      ['16:00', 'Coding contest', '3-hour solo round.'],
      ['20:00', 'CTF opens', 'Flags go live on the board.'],
      ['23:00', 'Midnight food', 'Dinner and 5-minute lightning talks.']
    ]},
    { label: 'Day 2', date: '13 Dec', title: 'The finish', items: [
      ['03:00', 'Mid-point check', 'Show your mentor a working build.'],
      ['07:00', 'Breakfast', 'Chai on the terrace.'],
      ['10:00', 'Code freeze', 'Final commit. Push before the bell.'],
      ['10:30', 'Judging', 'Table rounds, 5 minutes per team.'],
      ['14:00', 'Finals on stage', 'Top 2 per track demo live.'],
      ['16:00', 'Awards + closing', 'Prizes, photos, sleep.']
    ]}
  ],

  prizes: [
    { who: 'Tracks 1 + 2', amount: '₹15,000', title: 'Each, Web & AI', note: '₹10,000 winner, ₹5,000 runner-up.' },
    { who: 'Tracks 3 + 4', amount: '₹8,000', title: 'Each, Coding & CTF', note: '₹5,000 winner, ₹3,000 runner-up.' },
    { who: 'Tracks 5 + 6', amount: '₹7,000', title: 'Each, Games & Hardware', note: '₹5,000 winner, ₹2,000 runner-up.' }
  ],
  prizeTitle: '₹75,000 in prizes',
  prizeIntro: '₹60,000 across the six tracks plus ₹15,000 in special awards. Every finalist gets a certificate.',
  specials: [['₹5,000', 'Best first-time team'], ['₹4,000', 'Best design'], ['₹4,000', 'Social impact'], ['₹2,000', '3 AM hustle award']],

  faq: [
    ['Who can join?', 'Any student enrolled in a college or university, in any year and any branch. You do not need to have done a hackathon before.'],
    ['Does it cost anything?', 'No. Registration, food and the overnight hall are free for selected participants.'],
    ['Do I need a team?', 'Teams can have up to four people. Competitive coding is solo. If you come alone, team matching at 09:00 on Day 1 will find you a crew.'],
    ['How does remote participation work?', 'Remote teams watch the opening and judging on the stream, submit through the same portal, and present their demo over a video call.'],
    ['What should I bring?', 'A laptop and charger, your college ID, and anything you need to stay comfortable overnight. Hardware teams get a starter kit at check-in.']
  ]
};
