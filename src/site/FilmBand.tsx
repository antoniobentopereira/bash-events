import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Hourglass, Play } from "lucide-react";
import poster from "../assets/film/film-poster.webp";
import { Band } from "./blocks";

/*
 * The film band (Home, ticket 50). The brand film is bundled from src/assets/film/ (see the README there):
 * the glob only knows the files' URLs (eager: the URL strings, not the files), so the mp4 is fetched when the
 * visitor presses play, never before. Until the file exists the poster says "Film coming soon" and there is no
 * player at all.
 * Safari on iPhone plays a film with sound only if play() is called inside the tap itself: so the click mounts the
 * player synchronously (flushSync) and calls play() at once, with no await before it and no autoPlay.
 * The captions are a real .vtt file (no-inline): Vite would otherwise inline the small file as a data: URL.
 * The poster is a frame from the film (Film 2.0, ticket 85): the festa's cake as its sparklers blaze, just before
 * the wordmark (critique F19: no second neon wordmark; the play button and its line in the picture's left part,
 * clear of the cake). The voice is credited under the frame, as the film credits it on its last card.
 */
const FILM: string | undefined = Object.values(import.meta.glob<string>("../assets/film/bash-film.mp4", { query: "?url&no-inline", import: "default", eager: true }))[0];
const CAPTIONS: string | undefined = Object.values(import.meta.glob<string>("../assets/film/bash-film.en.vtt", { query: "?url&no-inline", import: "default", eager: true }))[0];

/** The band's title, also the player's name: Film 2.0 runs 94.9 s. */
const TITLE = "Bash in 95 seconds";

export function FilmBand() {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function play() {
    if (!FILM) return;
    // Mount the player now, inside the tap, then start it from the same tap.
    flushSync(() => setStarted(true));
    const video = videoRef.current;
    if (!video) return;
    // The player takes the poster's place, so focus follows it there.
    video.focus();
    // If the browser still refuses to start it, the player's own controls are there to press.
    video.play().catch(() => {});
  }

  return (
    <Band tone="paper" align="end" title={TITLE} className="band-film">
      <div className="film-frame">
        {started && FILM ? (
          <video
            ref={videoRef}
            className="film-video"
            src={FILM}
            poster={poster}
            controls
            playsInline
            preload="auto"
            aria-label={TITLE}
          >
            {CAPTIONS && <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />}
          </video>
        ) : (
          <div className="film-poster">
            <img className="film-poster-frame" src={poster} alt="" loading="lazy" decoding="async" />
            <p className="film-poster-line">From a 15th birthday to a stadium, one place to make it real.</p>
            {FILM ? (
              <button type="button" className="film-play" onClick={play}>
                <span className="film-play-disc" aria-hidden="true">
                  <Play size={28} />
                </span>
                Play the film (1:35)
              </button>
            ) : (
              <p className="site-soon-pill film-soon">
                <Hourglass size={16} aria-hidden="true" />
                Film coming soon
              </p>
            )}
          </div>
        )}
      </div>
      <p className="film-credit">Voice: ElevenLabs</p>
    </Band>
  );
}
