# The brand film

Home's film band (`src/site/FilmBand.tsx`) plays the brand film (Film 2.0, 94.9 s; ticket 85) from this folder. Until the file is here, the band shows a "Film coming soon" poster and no player.

- `bash-film.mp4`: the film, H.264 and AAC, under 25 MiB. It is fetched only when the visitor presses play. Made from `film/out/film.mp4` (`npm run render:film` in `film/`) by a two-pass x264 encode at 1,850 kbit/s, AAC 128 kbit/s, `+faststart` (Remotion's own ffmpeg).
- `bash-film.en.vtt`: English captions (WebVTT), on by default. Required: ship it with the film (without it the film would play with no captions).
- `film-poster.webp`: the poster and the player's `poster`, the film's frame at 90.8 s (the cake's sparklers at full burst), 1280x720.

Drop the files in with these exact names and run `npm run build`; nothing else changes.
