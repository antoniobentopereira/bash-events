/*
 * Shots 4 to 6, B8.1 to B16.1 (14.8 to 30.4 s), on one festa canvas and one camera, no cut:
 *   4, "Bash plans it": the swarm's red cursors ride the line as it draws Ana's festa in wireframe, a part a bar
 *      (the hall; the dance floor and DJ stage; the tables and bar; the cake table and light rig), while the card
 *      counts the 14 suppliers Bash books, one a beat; then the camera dives in and the wipe turns the wireframe
 *      into the 3D Studio's view (the realistic hall);
 *   5, "See it before you pay": the Studio at a guest's eye height by the bar, its checks ticking on the beats, the
 *      sound check amber until the speakers turn 15°; then the camera rises to the high three-quarter view;
 *   6, "Pack": from above, the room runs back to wireframe, the guests become their dots, the wireframe fades and
 *      the 250 dots spiral into one point on the pickup (B15.4), which bursts on the drop (Drop.tsx).
 * The world's clock is the film's (the dancers bob on the track's beat).
 */
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { BAR, bar } from "../beats";
import { toScreen } from "../festa/cameras";
import { placeCrowd, pose } from "../festa/crowd";
import { Guests } from "../festa/Guests";
import { Hall, SPEAKER_TURN_FOR } from "../festa/Hall";
import { FestaContext, HUE, makeFesta } from "../festa/kit";
import { crowdSpec, FLOOR, piece } from "../festa/layout";
import { Lights } from "../festa/Lights";
import { useAssets } from "../festa/materials";
import { drawnCount, wipe, WIPE_FROM, WIPE_TO, type RevealTiming } from "../festa/reveal";
import { Sparklers } from "../festa/Sparklers";
import { edges, PARTS, Wireframe } from "../festa/Wireframe";
import { ShotCamera, World } from "../festa/World";
import { clamp, easeInOut, easeOut, lerp } from "../motion";
import { C, CROWD, FONT } from "../theme";
import { BookingCard, BOOKING_CARD } from "../ui/BookingCard";
import { Cursor } from "../ui/Cursor";
import { StudioChecks, StudioLabel, STUDIO_CHECKS } from "../ui/StudioChecks";
import { Title } from "../ui/Title";
import { booked, festaCamera, PACK_AT, packed, spiral, SUPPLIERS } from "./timeline";

/** The festa's canvas is on screen from the hats to the drop. */
export const FESTA_FROM = bar(8);
export const FESTA_TO = bar(16);

/** No cake in the middle of the film: the sparklers are shot 20's. */
const NO_CAKE = 600;

/**
 * The reveal on the film's clock: a part a bar from B8.1; the wipe crosses in one bar from B11.3 as the camera dives
 * (the Studio's view is real by B12.3); shot 6 runs it back to wireframe and fades it before the pack.
 */
export const FESTA_REVEAL: RevealTiming = {
  drawFrom: bar(8),
  perPart: BAR,
  parts: 4,
  wipeFrom: bar(11, 3),
  wipeFor: BAR,
  unwipeFrom: bar(15),
  unwipeFor: 0.7,
  fadeFrom: bar(15) + 0.55,
  fadeFor: 0.75,
};

/** The crowd (no cake in the middle of the film). */
const SPEC = crowdSpec(NO_CAKE);

/** When the sound check goes amber, and when the speakers have turned and it goes green. */
const CHECKS = { exits: bar(12, 3), floor: bar(13, 1), sound: bar(13, 3), soundFixed: bar(14, 1) };
const SPEAKERS_TURN_AT = bar(14, 1) - SPEAKER_TURN_FOR;

/** The canvas fades as the pack closes in (the dots carry on alone on night blue). */
const CANVAS_OUT = { from: PACK_AT - 0.55, to: PACK_AT - 0.1 };

function FestaCanvas({ t, frame }: { t: number; frame: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const festa = useMemo(() => (assets ? makeFesta(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const out = easeInOut(clamp((t - CANVAS_OUT.from) / (CANVAS_OUT.to - CANVAS_OUT.from)));
  return (
    <AbsoluteFill style={{ background: HUE.night, opacity: 1 - out }}>
      {festa && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 34, near: 0.1, far: 300 }}>
          <FestaContext.Provider value={festa}>
            <World t={t} frame={frame} fps={fps} focus={focus}>
              <ShotCamera camera={festaCamera} focus={focus} />
              <Lights cakeAt={NO_CAKE} />
              <Hall speakersTurnAt={SPEAKERS_TURN_AT} />
              <Guests spec={SPEC} />
              <Sparklers cakeAt={NO_CAKE} />
              <Wireframe timing={FESTA_REVEAL} />
            </World>
          </FestaContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

/* ---------- Shot 4: the swarm's cursors ---------- */

/** The festa's parts as the Wireframe draws them (same order): every segment, and each part's count. */
const WIRE = (() => {
  const parts = PARTS.map((names) => names.flatMap((name) => piece(name).shapes.flatMap((s) => edges(s, name === "hall"))));
  return { segs: parts.flat(), sizes: parts.map((p) => p.length) };
})();

/** Three red cursors: the lead on the pen, two others behind it along the line (the swarm spread along it). */
const SWARM = [
  { lag: 0, label: "Bash" },
  { lag: 34, label: undefined },
  { lag: 80, label: undefined },
];
const SWARM_IN = 0.45;
const SWARM_OUT = bar(11, 4);
/** Where the opening's line left the frame (its head running off to the right, level with the brief). */
const LINE_EXIT: [number, number] = [1320, 352];

function Swarm({ t }: { t: number }) {
  const { width, height } = useVideoConfig();
  if (t > SWARM_OUT + 0.3) return null;
  const count = drawnCount(FESTA_REVEAL, WIRE.sizes, t);
  const key = festaCamera(t);
  return (
    <>
      {SWARM.map((s, i) => {
        const at = Math.max(0, Math.min(WIRE.segs.length - 1, count - 1 - s.lag));
        const p = toScreen(key, WIRE.segs[at][1], width, height);
        // They come in along the opening's line, a little apart, and settle onto the line's pen.
        const arrive = easeOut(clamp((t - FESTA_FROM - i * 0.12) / SWARM_IN));
        const x = lerp(LINE_EXIT[0] + i * 40, p.x, arrive);
        const y = lerp(LINE_EXIT[1] + i * 26, p.y, arrive);
        const o = clamp((t - FESTA_FROM - i * 0.12) / 0.1) * (1 - clamp((t - SWARM_OUT - i * 0.06) / 0.2));
        return p.front ? <Cursor key={i} x={x} y={y} colour={C.red} label={s.label} opacity={o} scale={1.5} /> : null;
      })}
    </>
  );
}

/* ---------- Shot 6: the guests become dots and pack ---------- */

const CENTRE: [number, number] = [640, 360];
const GUESTS = placeCrowd(SPEC).filter((f) => f.role !== "staff");

function Pack({ t }: { t: number }) {
  const { width, height } = useVideoConfig();
  if (t < FESTA_REVEAL.unwipeFrom! || t >= FESTA_TO) return null;
  const key = festaCamera(t);
  const s = wipe(FESTA_REVEAL, t, WIPE_FROM, WIPE_TO);
  const u = packed(t);
  const point = clamp((t - PACK_AT + 0.05) / 0.05);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {point < 1 &&
        GUESTS.map((f, i) => {
          const p = pose(f, SPEC, t);
          if (!p.present) return null;
          // A guest becomes a dot as the wipe runs back past them (their figure is clipped away there).
          const shown = clamp((p.x + p.y - s) / 1.5);
          if (shown <= 0) return null;
          const q = toScreen(key, [p.x, FLOOR + 1.25, p.y], width, height);
          const [x, y] = spiral([q.x, q.y], CENTRE, u);
          return <circle key={i} cx={x} cy={y} r={lerp(3.4, 2.4, u)} style={{ fill: CROWD[f.tone % CROWD.length], opacity: shown }} />;
        })}
      {point > 0 && <circle cx={CENTRE[0]} cy={CENTRE[1]} r={6 + 1.5 * Math.sin(Math.min(1, (t - PACK_AT) / 0.4) * Math.PI)} style={{ fill: C.white }} />}
    </svg>
  );
}

/** "250", small Switzer, under the pack once it has nearly closed in. */
function PackFigure({ t }: { t: number }) {
  const from = bar(15, 3);
  if (t < from || t >= FESTA_TO) return null;
  const k = easeOut(clamp((t - from) / 0.3));
  return (
    <div style={{ position: "absolute", left: 0, width: 1280, top: CENTRE[1] + 30, textAlign: "center", font: `600 40px/48px ${FONT.numbers}`, color: C.white, opacity: k, transform: `translateY(${(1 - k) * 10}px)`, fontVariantNumeric: "tabular-nums" }}>
      250
    </div>
  );
}

/* ---------- The shots ---------- */

export function FestaShots({ t, frame }: { t: number; frame: number }) {
  return (
    <AbsoluteFill>
      {t < CANVAS_OUT.to + 0.05 && <FestaCanvas t={t} frame={frame} />}
      <Swarm t={t} />
      <BookingCard t={t} x={1280 - BOOKING_CARD.w - 40} y={40} appear={bar(8, 2)} leave={bar(11, 4)} count={booked(t)} total={SUPPLIERS} />
      <StudioLabel t={t} appear={bar(12)} leave={bar(14, 4)} />
      <StudioChecks t={t} x={1280 - STUDIO_CHECKS.w - 40} y={40} appear={bar(12) + 0.1} leave={bar(14, 4)} {...CHECKS} />
      <Title t={t} from={bar(10)} to={bar(12)} text="Bash plans it." />
      <Title t={t} from={bar(12)} to={bar(14)} text="See it before you pay." />
      <Pack t={t} />
      <PackFigure t={t} />
    </AbsoluteFill>
  );
}

/** When the Studio's checks change (the film's sound ticks and chimes on them). */
export const STUDIO_CHECK_TIMES = CHECKS;
