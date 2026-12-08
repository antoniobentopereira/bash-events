import { useEffect, useRef, useState } from "react";
import { Hourglass, Play } from "lucide-react";
import poster from "../assets/film/film-poster.webp";
import { Band } from "./blocks";

/*
 * The film band (Home, ticket 50). The brand film is bundled from src/assets/film/ (see the README there):
 * the glob only knows the files' URLs, so the mp4 is fetched when the visitor presses play, never before.
 * Until the file exists the poster says "Film coming soon" and there is no player at all.
 * The poster is a frame from the film's last scene, the Guardian at the festa (critique F19: no second neon
 * wordmark; the play button and its line in the picture's left half, clear of her face).
 */
const FILM: (() => Promise<string>) | undefined = Object.values(import.meta.glob<string>("../assets/film/bash-film.mp4", { query: "?url", import: "default" }))[0];
const CAPTIONS: (() => Promise<string>) | undefined = Object.values(import.meta.glob<string>("../assets/film/bash-film.en.vtt", { query: "?url", import: "default" }))[0];

type Sources = { film: string; captions?: string };

export function FilmBand() {
  const [sources, setSources] = useState<Sources | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  async function play() {
    if (!FILM) return;
    try {
      const [film, captions] = await Promise.all([FILM(), CAPTIONS?.()]);
      setSources({ film, captions });
    } catch {
      // The film's address could not be loaded (offline): the poster stays, and pressing again retries.
    }
  }

  // The player takes the poster's place, so focus follows it there.
  useEffect(() => {
    if (sources) videoRef.current?.focus();
  }, [sources]);

  return (
    <Band tone="paper" align="end" title="Bash in under 90 seconds" className="band-film">
      <div className="film-frame">
        {sources ? (
          <video
            ref={videoRef}
            className="film-video"
            src={sources.film}
            poster={poster}
            controls
            autoPlay
            playsInline
            aria-label="Bash in under 90 seconds"
          >
            {sources.captions && <track kind="captions" src={sources.captions} srcLang="en" label="English" default />}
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
                Play the film (1:26)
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
    </Band>
  );
}
