import { Composition } from "remotion";
import { FPS, toFrame } from "./beats";
import { Opening, OPENING_END } from "./opening/Opening";
import { C5End, C5Start, LookTest, LOOK_TEST_SECONDS } from "./festa/LookTest";
import { C1End, C1Start, TennisTest, TENNIS_TEST_SECONDS } from "./tennis/TennisTest";
import { C3End, C3Start } from "./convention/Convention";
import { ConventionTest, CONVENTION_TEST_SECONDS } from "./convention/ConventionTest";
import { C2End, C2Start } from "./wedding/Wedding";
import { WeddingTest, WEDDING_TEST_SECONDS } from "./wedding/WeddingTest";
import { BashFilm } from "./film/BashFilm";
import { FILM_END } from "./film/timeline";
import { CityTest, CITY_TEST_SECONDS } from "./city/CityTest";

/*
 * The film's compositions. "Opening" is ticket 77a's tracer (0 to 15 s); "LookTest" is ticket 78's realistic
 * festa (the look every realistic world follows); "TennisTest" is ticket 79a's tennis open, and "C1Start" and
 * "C1End" its real clip's two frames; "C5Start" and "C5End" are the festa's dance-floor clip's two frames (79e); "C3Start" and "C3End" the convention's (82b, its main hall blocked out); "C2Start" and "C2End" the garden wedding's (81b); "WeddingTest" is ticket 80a's garden wedding (shots 11 and 12, clip C2 cut in); "BashFilm" is the whole film, put
 * together in tickets 83 and 84 (0 to 76.7 s).
 */
export const Root = () => (
  <>
    <Composition id="BashFilm" component={BashFilm} durationInFrames={toFrame(FILM_END)} fps={FPS} width={1280} height={720} />
    <Composition id="Opening" component={Opening} durationInFrames={toFrame(OPENING_END)} fps={FPS} width={1280} height={720} />
    <Composition id="LookTest" component={LookTest} durationInFrames={toFrame(LOOK_TEST_SECONDS)} fps={FPS} width={1280} height={720} />
    <Composition id="TennisTest" component={TennisTest} durationInFrames={toFrame(TENNIS_TEST_SECONDS)} fps={FPS} width={1280} height={720} />
    <Composition id="C1Start" component={C1Start} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="C1End" component={C1End} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="C5Start" component={C5Start} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="C5End" component={C5End} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="C3Start" component={C3Start} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="C3End" component={C3End} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="ConventionTest" component={ConventionTest} durationInFrames={toFrame(CONVENTION_TEST_SECONDS)} fps={FPS} width={1280} height={720} />
    <Composition id="WeddingTest" component={WeddingTest} durationInFrames={toFrame(WEDDING_TEST_SECONDS)} fps={FPS} width={1280} height={720} />
    <Composition id="C2Start" component={C2Start} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="C2End" component={C2End} durationInFrames={1} fps={FPS} width={1280} height={720} />
    <Composition id="CityTest" component={CityTest} durationInFrames={toFrame(CITY_TEST_SECONDS)} fps={FPS} width={1280} height={720} />
  </>
);
