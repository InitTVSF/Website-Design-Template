# Sicko Mode theme · media

Put the soundtrack here as `track.mp3` (or change `media.track` in `themes-sicko-workshop.js`).

- Audio and video files in this folder are git-ignored. Use a file you have the rights to play,
  and don't commit or deploy a commercial recording.
- Without a file, the page plays its own synthesized beat.
- Set `media.cues` to the start and end (in seconds) of each era's part of the song. The sound dock
  (bottom-left) shows the current playback time while the track plays, so you can find the beat switches by ear.
- Serve the site over http (for example `npx serve .`). Opening `index.html` straight from disk
  blocks the audio analyser, so the page falls back to the synthesized beat.
