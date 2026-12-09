import { Composition } from "remotion";
import { FPS, toFrame } from "./beats";
import { Opening, OPENING_END } from "./opening/Opening";

/*
 * The film's compositions. "Opening" is ticket 77a's tracer (0 to 15 s); the whole film (BashFilm, 76.7 s)
 * is put together in tickets 83 to 85.
 */
export const Root = () => (
  <Composition id="Opening" component={Opening} durationInFrames={toFrame(OPENING_END)} fps={FPS} width={1280} height={720} />
);
