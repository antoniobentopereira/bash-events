import { Composition } from "remotion";
import { FPS, toFrame } from "./beats";
import { Opening, OPENING_END } from "./opening/Opening";
import { LookTest, LOOK_TEST_SECONDS } from "./festa/LookTest";

/*
 * The film's compositions. "Opening" is ticket 77a's tracer (0 to 15 s); "LookTest" is ticket 78's realistic
 * festa (the look every realistic world follows); the whole film (BashFilm, 76.7 s) is put together in tickets
 * 83 to 85.
 */
export const Root = () => (
  <>
    <Composition id="Opening" component={Opening} durationInFrames={toFrame(OPENING_END)} fps={FPS} width={1280} height={720} />
    <Composition id="LookTest" component={LookTest} durationInFrames={toFrame(LOOK_TEST_SECONDS)} fps={FPS} width={1280} height={720} />
  </>
);
