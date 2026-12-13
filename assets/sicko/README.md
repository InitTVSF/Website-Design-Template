# Sicko Mode theme · media

Put the soundtrack here as `track.mp3` (or change `media.track` in `themes-sicko-workshop.js`).

- Audio and video files in this folder are git-ignored. Use a file you have the rights to play,
  and don't commit or deploy a commercial recording.
- This file is the only music. Without it the page is silent; the visuals still pulse on their own clock.
- Set `media.cues` to the start and end (in seconds) of each era's part of the song. The sound dock
  (bottom-left) shows the current playback time while the track plays, so you can find the beat switches by ear.
- Serve the site over http (for example `npx serve .`) for the full effect. Opening `index.html` straight
  from disk still plays the track, but the browser blocks the audio analyser, so the visuals follow their own
  clock instead of the song's kicks.
