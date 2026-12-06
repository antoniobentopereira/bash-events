# The brand film

Home's film band (`src/site/FilmBand.tsx`) plays the 90 s brand film from this folder. Until the file is here, the band shows a "Film coming soon" poster and no player.

- `bash-film.mp4`: the film, H.264 and AAC, under 25 MiB. It is fetched only when the visitor presses play.
- `bash-film.en.vtt`: English captions (WebVTT), on by default. Required: ship it with the film (without it the film would play with no captions).

Drop the files in with these exact names and run `npm run build`; nothing else changes.
