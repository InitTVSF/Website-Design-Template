# Spide Miles theme · media

Both files are committed, compressed so they load fast:

- `leap-of-faith.mp4`: the Leap of Faith clip played by the cinema (nav "Leap of faith" button and the "Now playing" card). 1280×720, 30 fps, H.264 High@4.0 (CRF 28, 4 reference frames, so every phone decoder plays it) + AAC 96 kbps, faststart, about 3.7 MB.
- `theme.mp3`: the soundtrack behind the page, toggled by the theme bar's ♪ button. MP3 96 kbps, about 1.9 MB.

To swap one, keep it small with the same settings, then bump `?v=` on its `src` in `themes-spide-miles.js`:

```
ffmpeg -i in.mp4 -vf "scale=1280:-2:flags=lanczos,fps=30" -c:v libx264 -preset veryslow -crf 28 -tune animation -profile:v high -level:v 4.0 -x264-params ref=4 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart leap-of-faith.mp4
ffmpeg -i in.mp3 -c:a libmp3lame -b:a 96k -map_metadata -1 theme.mp3
```

Both are third-party media (film footage and a commercial recording), like the placeholder art: for internal review only.
Without them the page still works: the cinema shows the leap quote instead and the theme bar hides its sound button.
Change the paths in `media` in `themes-spide-miles.js`.
