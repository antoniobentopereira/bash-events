import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Pause, Play } from "lucide-react";
import { HeroStage, STAGE } from "../HeroStage";
import { cursorAt, planBuild, type PlanLine, type Point } from "./buildPlan";
import { drawWorld, makeCrowd, readPalette, type View, type WorldState } from "./draw";
import { pieceDistance, project, SCENES, zoomAbout, type Scene } from "./scene";
import { fineGridOpacity, FloorGrid, gridTransform } from "./FloorGrid";
import { ScenePieces } from "./ScenePieces";

/*
 * The Hero world (stage 7): the Site Home hero's living picture. Each scene runs its cycle in turn: the
 * organiser's Agents drop a brief, the red Bash swarm builds the venue in blueprint wireframe, the Guardian
 * gives the tick, the scene turns solid, the crowd streams in, a hold, and the scene clears while the camera
 * pulls back to the next, bigger floor. After the last scene a soft fade brings the first back at its scale.
 * The scene is SVG (ScenePieces), the cursors, the brief and the crowd are canvas (draw.ts), one GSAP
 * timeline drives both (ADR 0003). Loaded only with the Site Home (lazy in Home.tsx), so GSAP stays out
 * of the Platform and the other pages.
 *
 * Hero 2.0 (stage 8): the finished scene is a diorama (materials and props in ScenePieces) and plays its
 * signature moment on the canvas (moment.ts) for about 4 s more before it clears.
 *
 * Pauses while the hero is off screen, the tab is hidden, or the visitor pressed the pause button by the caption
 * (critique F3; remembered while the page is open). Reduced motion: the first scene finished, still, no button.
 * Phones: half the swarm and half the crowd.
 */

/** The visitor's pause, kept across visits to Home while the page is open (the world remounts each time). */
let pausedByVisitor = false;

/** The brief and the build, in seconds from the start of the cycle. */
const T = {
  agentsIn: 0.1,
  carry: 1.1,
  settle: 1.15,
  agentsOut: 1.55,
  swarmIn: 1.6,
  /** About when the first lines are drawn: the brief card fades from here. */
  build: 1.85,
  crowdFor: 1.7,
  // Ticket 61 (critique F8) had 1.6 s; Hero 2.0 gives the finished event about 3 s more to play out its moment
  // (scenes about 17 s, stage 8 decisions).
  hold: 4.6,
  /** The signature moment fades in over this as the crowd starts, and out as the scene clears. */
  momentFade: 0.6,
};

/**
 * The beats after the build, timed from when the swarm's last line is drawn (`buildFor` s after it comes in, see
 * BUILD). A cycle is about 16 to 17 s. The Guardian's line ("Checked by ...") stays up 2.6 s before "Confirmed"
 * takes its place, so it can be read (critique F2: at least about 2.2 s).
 */
function cycle(buildFor: number) {
  const built = T.swarmIn + buildFor;
  const guardianIn = built + 0.05;
  const press = guardianIn + 0.7;
  const crowd = guardianIn + 1.55;
  const clear = crowd + T.crowdFor + T.hold;
  // The clear takes 1.3 s: the scene fades back to wireframe and away while the camera moves (CAMERA).
  const ring = press + SOLID.ringAfterPress;
  return {
    built,
    guardianIn,
    press,
    ring,
    solid: ring + SOLID.afterRing,
    guardianOut: guardianIn + 1.55,
    confirmed: guardianIn + 2.6,
    crowd,
    clear,
    end: clear + 1.3,
  };
}

/**
 * Turning solid, from the tick outward: a piece starts as the Guardian's ring reaches it (up to `spread` s after
 * the first), fades in over `fade` s, and its wireframe fades out once the solid has mostly arrived, so a piece
 * "pours" solid rather than the whole scene ghosting. The clear runs the other way, far pieces first.
 */
const SOLID = {
  /** The ring goes out just after the press, runs `ring` s, and reaches `reachPast` metres beyond the farthest piece. */
  ringAfterPress: 0.1,
  ring: 0.9,
  reachPast: 2,
  /** The first piece turns solid just after the ring sets off. */
  afterRing: 0.05,
  spread: 0.5,
  fade: 0.45,
  wireAfter: 0.3,
  wireFade: 0.35,
  clearSpread: 0.3,
};

const SWARM = { desktop: 10, phone: 5 };

/**
 * The build: each Bash cursor draws whole lines on its own (`buildPlan.ts`), the plan fitted to 5.2 to 6.2 s
 * whatever the scene's line count (Antonio: 4.2 to 5.2 s was too fast). The cursor with the "Bash" label moves
 * and draws at a third of the others' pace, so its label can be read. Each line is sampled at `samples` points
 * for the cursor's tip to follow.
 */
const BUILD = { budget: [5.2, 6.2] as [number, number], leaderPace: 3, samples: 32 };

/** Where the swarm waits off stage: off the right edge at mid-height, clear of the caption above the back corner. */
const SWARM_HOME: Point = { x: STAGE.width + 100, y: STAGE.height * 0.35 };

/** A wireframe line's outline in stage units, from where its dash starts drawing. */
function sampleLine(el: SVGGeometryElement, samples: number): PlanLine {
  const length = el.getTotalLength();
  return {
    points: Array.from({ length: samples + 1 }, (_, i) => {
      const p = el.getPointAtLength((length * i) / samples);
      return [p.x, p.y] as [number, number];
    }),
  };
}

/** Which corners of the brief card the Agents carry it by: bottom left, top right (their labels fall off the paper). */
const HOLDS = [
  { hx: -1, hy: 1 },
  { hx: 1, hy: -1 },
];

/** How far below the canvas's top edge the carried card's centre stays, in stage units (half a card and a margin). */
const CARD_CLEARANCE = 80;

/** Between scenes: the camera pulls back while the scene clears; after the last scene, a soft fade to the first. */
const CAMERA = { pull: 1.1, fadeOut: 0.5, fadeIn: 0.6 };

/**
 * The whole world plays this much faster than the times above (Antonio: scenes took too long). Everything on the
 * canvas reads the timeline's time, so it all speeds up together: a 17 s scene plays in about 14.8 s.
 */
const PLAYBACK_SPEED = 1.15;

export default function HeroWorld({ scenes = SCENES }: { scenes?: Scene[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(pausedByVisitor);
  const [moving, setMoving] = useState(false);
  // The world's run / stop check, set by the effect below, so the button can ask for it.
  const updateRef = useRef<() => void>(undefined);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    pausedByVisitor = paused;
    updateRef.current?.();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const caption = captionRef.current;
    // The scene's box: the stage's SVG and the canvas over it (the caption sits beside it, see `.hw-view`).
    const root = canvas?.parentElement;
    const svg = root?.querySelector("svg");
    const grid = svg?.querySelector<SVGGElement>(".hw-grid");
    const fineGrid = grid?.querySelector<SVGGElement>(".hw-grid-fine");
    const ctx = canvas?.getContext("2d");
    const eventLine = caption?.querySelector<HTMLParagraphElement>(".hw-event");
    const beat = caption?.querySelector<HTMLParagraphElement>(".hw-beat");
    // The caption's words fade between beats; the pause button beside them stays put.
    const captionText = caption?.querySelector<HTMLDivElement>(".hw-caption-text");
    if (!canvas || !caption || !captionText || !eventLine || !beat || !root || !svg || !grid || !fineGrid || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 59.99rem)").matches;
    const colours = readPalette(root);
    const swarmCount = phone ? SWARM.phone : SWARM.desktop;
    // Each cursor's own spot off stage, spread a little so they don't come in stacked.
    const homes: Point[] = Array.from({ length: swarmCount }, (_, i) => ({ x: SWARM_HOME.x + (i % 3) * 24, y: SWARM_HOME.y + (i - swarmCount / 2) * 14 }));
    const swarm = homes.map((h) => ({ ...h }));

    // The camera: the floor size it frames, in metres, and which scene the canvas draws.
    const camera = { floor: scenes[0].floor, scene: 0 };

    // The caption changes with a short fade: the beat line alone, or both lines when a new scene starts.
    // The fade is paused and killed with the world.
    let fade: gsap.core.Timeline | undefined;
    const setCaption = (event: string, text: string, instant = false) => {
      fade?.kill();
      // A new scene, or a caption that faded out whole as the last scene cleared (see `clearCaption`).
      const newScene = eventLine.textContent !== event || Number(gsap.getProperty(captionText, "opacity")) < 1;
      if (instant || (!newScene && beat.textContent === text)) {
        eventLine.textContent = event;
        beat.textContent = text;
        gsap.set([captionText, beat], { opacity: 1, y: 0 });
        return;
      }
      // A new scene fades the whole caption; its fade (0.65 s) ends long before the next beat line (1.6 s).
      const target = newScene ? captionText : beat;
      fade = gsap
        .timeline()
        .to(target, { opacity: 0, y: -4, duration: newScene ? 0.3 : 0.18, ease: "power1.in" })
        .call(() => {
          eventLine.textContent = event;
          beat.textContent = text;
          // The beat line faded out as the last scene cleared; it comes back with the caption.
          if (newScene) gsap.set(beat, { opacity: 1, y: 0 });
        })
        .fromTo(target, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    };
    // As a scene clears: the beat line fades out (the whole caption after the last scene), so "Confirmed" never
    // sits over an empty floor. Outside the main timeline, like `setCaption`: a tween inside it would be rewound
    // when the loop repeats, flashing the old caption back.
    const clearCaption = (whole: boolean) => {
      fade?.kill();
      fade = gsap.timeline().to(whole ? captionText : beat, { opacity: 0, duration: 0.4, ease: "power1.in" });
    };

    const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power2.inOut" } }).timeScale(PLAYBACK_SPEED);
    // Each loop starts on the first scene's floor with the grid showing.
    tl.set(camera, { floor: scenes[0].floor }, 0).set(grid, { opacity: 1 }, 0);

    // Each scene is one segment of the timeline, one after the other.
    let offset = 0;
    const worlds = scenes.map((scene, index) => {
      const group = svg.querySelector<SVGGElement>(`[data-scene="${index}"]`)!;
      const pieces = scene.pieces.map((piece) => {
        const el = group.querySelector<SVGGElement>(`[data-piece="${piece.name}"]`)!;
        return {
          wire: el.querySelector<SVGGElement>(".hw-wire")!,
          lines: Array.from(el.querySelectorAll<SVGElement>(".hw-wire > *")),
          solid: el.querySelector<SVGGElement>(".hw-solid")!,
        };
      });
      const allLines = pieces.flatMap((p) => p.lines);
      const wires = pieces.map((p) => p.wire);
      const solids = pieces.map((p) => p.solid);
      const dots = makeCrowd(scene, phone ? Math.round(scene.crowd.count / 2) : scene.crowd.count);

      const brief = scene.brief;
      const [briefX, briefY] = project(scene.floor, (brief.x0 + brief.x1) / 2, (brief.y0 + brief.y1) / 2);
      // The swarm's work plan: every line of the scene, in build order (pieces back to front), shared out.
      const lines = allLines.map((el) => sampleLine(el as SVGGeometryElement, BUILD.samples));
      const pace = Array.from({ length: swarmCount }, (_, i) => (i === 0 ? BUILD.leaderPace : 1));
      // The cursor with the "Bash" label starts on the brief, where the Agents left it (at its slow pace it
      // would otherwise spend its first second flying in from off stage); the others come in from off stage.
      const sceneHomes = homes.map((h, i) => (i === 0 ? { x: briefX, y: briefY } : h));
      const plan = planBuild(lines, sceneHomes, { budget: BUILD.budget, pace });
      // The card is carried in from the upper left, but never from above the canvas's top edge (a brief near
      // the back of the floor, as in the convention, is carried in level instead).
      const carryTop = -STAGE.headroom + CARD_CLEARANCE;
      const carryTo = { x: briefX, y: Math.max(briefY - 150, carryTop) };
      const carryFrom = { x: carryTo.x - 260, y: Math.max(carryTo.y - 140, carryTop) };
      // How far each piece is from the tick, for the solid turn; the ring goes a little past the farthest.
      const distances = scene.pieces.map((piece) => pieceDistance(piece, scene.tick.x, scene.tick.y));
      const farthest = Math.max(...distances, 1);
      const [tickX, tickY] = project(scene.floor, scene.tick.x, scene.tick.y, 0.4);
      const C = cycle(plan.end);
      const start = offset;
      offset += C.end;

      const state: WorldState = {
        card: { x: 0, y: 0, flat: 0, opacity: 0 },
        agents: scene.agents.map((_, i) => ({ x: 0, y: 0, opacity: 0, press: 0, ...HOLDS[i % HOLDS.length] })),
        swarm: { opacity: 0 },
        guardian: { x: 0, y: 0, opacity: 0, press: 0, tick: 0, badge: 0, ring: 0, reach: 0 },
        crowd: { t: 0, opacity: 0 },
        moment: { t: 0, opacity: 0 },
      };

      // Reset at the start of the loop: an empty floor, every line undrawn and hidden (a dash at offset 1 still
      // leaves a sliver, so a line stays at opacity 0 until its cursor starts drawing it). Then, at the scene's
      // own start, everyone off stage and the camera on this scene.
      tl.set(allLines, { attr: { "stroke-dashoffset": 1 }, opacity: 0 }, 0)
        .set(wires, { opacity: 1 }, 0)
        .set(solids, { opacity: 0 }, 0)
        .set(camera, { scene: index }, start)
        .set(state.card, { ...carryFrom, flat: 0, opacity: 0 }, start)
        .set(state.swarm, { opacity: 0 }, start)
        .set(state.guardian, { x: tickX + 240, y: tickY - 200, opacity: 0, press: 0, tick: 0, badge: 0, ring: 0, reach: farthest + SOLID.reachPast }, start)
        .set(state.crowd, { t: 0, opacity: 1 }, start)
        .set(state.moment, { opacity: 0 }, start)
        .call(() => setCaption(scene.event, scene.beats.brief), [], start + 0.01);

      // Brief: the Agents carry the card in from the upper left (each by a corner, see HOLDS), then it settles
      // flat on the floor.
      state.agents.forEach((agent, i) => {
        tl.set(agent, { x: carryFrom.x, y: carryFrom.y, opacity: 0, press: 0 }, start)
          .to(agent, { opacity: 1, duration: 0.3, ease: "none" }, start + T.agentsIn)
          .to(agent, { x: carryTo.x, y: carryTo.y, duration: T.carry, ease: "power3.out" }, start + T.agentsIn)
          .to(agent, { press: 1, duration: 0.12, yoyo: true, repeat: 1 }, start + T.settle)
          .to(agent, { x: `-=${i ? -120 : 140}`, y: "-=120", opacity: 0, duration: 0.7, ease: "power2.in" }, start + T.agentsOut);
      });
      tl.to(state.card, { opacity: 1, duration: 0.3, ease: "none" }, start + T.agentsIn)
        .to(state.card, { x: carryTo.x, y: carryTo.y, duration: T.carry, ease: "power3.out" }, start + T.agentsIn)
        .to(state.card, { flat: 1, duration: 0.55, ease: "power2.inOut" }, start + T.settle)
        .to(state.card, { opacity: 0, duration: 0.6, ease: "none" }, start + T.build + 0.3);

      // Build: each line draws in while its cursor traces it (`cursorAt` in `paint`).
      tl.to(state.swarm, { opacity: 1, duration: 0.35, ease: "none" }, start + T.swarmIn).call(
        () => setCaption(scene.event, scene.beats.build),
        [],
        start + T.swarmIn,
      );
      for (const stroke of plan.strokes) {
        const el = allLines[stroke.line];
        const at = start + T.swarmIn + stroke.drawStart;
        tl.set(el, { opacity: 1 }, at).to(el, { attr: { "stroke-dashoffset": 0 }, duration: stroke.drawEnd - stroke.drawStart, ease: "none" }, at);
      }
      tl.to(state.swarm, { opacity: 0, duration: 0.5, ease: "power1.in" }, start + C.built + 0.2);

      // Tick: the Guardian arrives, presses, the check draws in and a ring goes out across the floor; the scene
      // turns solid from the tick outward, each piece as the ring reaches it.
      tl.call(() => setCaption(scene.event, scene.beats.tick), [], start + C.guardianIn)
        .to(state.guardian, { opacity: 1, duration: 0.3, ease: "none" }, start + C.guardianIn)
        .to(state.guardian, { x: tickX, y: tickY, duration: 0.7, ease: "power3.out" }, start + C.guardianIn)
        .to(state.guardian, { press: 1, duration: 0.1, yoyo: true, repeat: 1 }, start + C.press)
        .to(state.guardian, { badge: 1, duration: 0.15, ease: "none" }, start + C.press + 0.05)
        .to(state.guardian, { tick: 1, duration: 0.35, ease: "power2.out" }, start + C.press + 0.1)
        .to(state.guardian, { ring: 1, duration: SOLID.ring, ease: "none" }, start + C.ring);
      pieces.forEach((piece, i) => {
        const at = start + C.solid + SOLID.spread * (distances[i] / farthest);
        tl.to(piece.solid, { opacity: 1, duration: SOLID.fade, ease: "power1.out" }, at).to(
          piece.wire,
          { opacity: 0, duration: SOLID.wireFade, ease: "power1.out" },
          at + SOLID.wireAfter,
        );
      });
      tl.to(state.guardian, { x: "+=180", y: "-=160", opacity: 0, badge: 0, duration: 0.7, ease: "power2.in" }, start + C.guardianOut).call(
        () => setCaption(scene.event, scene.beats.confirmed),
        [],
        start + C.confirmed,
      );

      // Crowd: the dots come in through the gates and fill the floor; hold; then the scene clears (the solids far
      // pieces first) and the caption's beat line fades.
      tl.to(state.crowd, { t: 1, duration: T.crowdFor, ease: "none" }, start + C.crowd)
        .to(state.moment, { opacity: 1, duration: T.momentFade, ease: "none" }, start + C.crowd)
        .to(state.crowd, { opacity: 0, duration: 0.5, ease: "none" }, start + C.clear)
        .to(state.moment, { opacity: 0, duration: 0.5, ease: "none" }, start + C.clear)
        .to(wires, { opacity: 1, duration: 0.4, ease: "none" }, start + C.clear)
        .call(() => clearCaption(index === scenes.length - 1), [], start + C.clear);
      pieces.forEach((piece, i) => {
        tl.to(piece.solid, { opacity: 0, duration: 0.4, ease: "power1.in" }, start + C.clear + SOLID.clearSpread * (1 - distances[i] / farthest));
      });
      tl.to(wires, { opacity: 0, duration: 0.45, ease: "none" }, start + C.clear + 0.5);

      // The camera, while the scene clears: it pulls back to the next scene's bigger floor, or, after the last
      // scene, the floor grid fades out and back in at the first scene's scale.
      const next = scenes[index + 1];
      if (next) {
        tl.to(camera, { floor: next.floor, duration: CAMERA.pull, ease: "power2.inOut" }, start + C.clear + 0.1);
      } else {
        // The scene fades with the grid, so nothing of it is left when the camera jumps (6 times closer).
        tl.set(group, { opacity: 1 }, 0)
          .to([grid, group], { opacity: 0, duration: CAMERA.fadeOut, ease: "power1.in" }, start + C.clear)
          .set(camera, { floor: scenes[0].floor }, start + C.clear + CAMERA.fadeOut)
          .to(grid, { opacity: 1, duration: CAMERA.fadeIn, ease: "power1.out" }, start + C.clear + CAMERA.fadeOut);
      }
      tl.set({}, {}, start + C.end);

      return { scene, group, state, dots, lines, plan, homes: sceneHomes, start, C, tickPoint: { x: tickX, y: tickY } };
    });

    // The SVG follows the camera: the floor grid and every scene, zoomed about the floor's centre.
    let framedFloor = Number.NaN;
    const frame = () => {
      if (camera.floor === framedFloor) return;
      framedFloor = camera.floor;
      grid.setAttribute("transform", gridTransform(camera.floor));
      fineGrid.setAttribute("opacity", String(fineGridOpacity(camera.floor)));
      for (const w of worlds) w.group.setAttribute("transform", zoomAbout(w.scene.floor, camera.floor));
    };

    // Canvas size follows the world's box, at the screen's pixel density.
    const view: View = { ctx, width: 0, height: 0, dpr: 1 };
    let clock = 0;
    const paint = (dt: number) => {
      frame();
      const w = worlds[camera.scene];
      // The swarm's cursors, from the plan at the timeline's time (they move only while it plays).
      const t = tl.time() - w.start - T.swarmIn;
      swarm.forEach((c, i) => Object.assign(c, cursorAt(w.plan, w.lines, i, w.homes[i], t)));
      // The moment runs on the timeline's clock too, so it stops with the world.
      w.state.moment.t = tl.time() - w.start - w.C.crowd;
      drawWorld(view, colours, w.scene, w.state, swarm, w.dots, clock, w.scene.floor / camera.floor);
    };
    const resize = () => {
      view.dpr = Math.min(window.devicePixelRatio || 1, 2);
      view.width = canvas.width = Math.round(canvas.clientWidth * view.dpr);
      view.height = canvas.height = Math.round(canvas.clientHeight * view.dpr);
      paint(0);
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);

    if (reduce) {
      // The first scene finished, still: solid, with its crowd, and the Guardian's tick on it, so the still
      // shows who answers for it.
      const first = worlds[0];
      tl.seek(first.C.crowd + T.crowdFor + 0.1, true);
      Object.assign(first.state.guardian, { ...first.tickPoint, opacity: 1, press: 0, badge: 1, tick: 1, ring: 0 });
      setCaption(first.scene.event, first.scene.beats.tick, true);
      resize();
      return () => {
        sizes.disconnect();
        tl.kill();
      };
    }

    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs, 100) / 1000;
      clock += dt;
      paint(dt);
    };

    // Runs only while the hero is on screen and the tab is visible; resumes where it stopped.
    let onScreen = false;
    let running = false;
    const update = () => {
      const run = onScreen && document.visibilityState === "visible" && !pausedRef.current;
      if (run === running) return;
      running = run;
      if (run) {
        tl.resume();
        fade?.resume();
        gsap.ticker.add(tick);
      } else {
        tl.pause();
        fade?.pause();
        gsap.ticker.remove(tick);
      }
    };
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    seen.observe(root);
    document.addEventListener("visibilitychange", update);
    updateRef.current = update;
    setMoving(true);
    // In development only: the timeline, so a scene can be looked at in headless Chrome (`__heroWorld.seek(t)`).
    if (import.meta.env.DEV) Object.assign(window, { __heroWorld: { tl, starts: worlds.map((w) => w.start), moments: worlds.map((w) => w.start + w.C.crowd) } });

    return () => {
      updateRef.current = undefined;
      seen.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange", update);
      gsap.ticker.remove(tick);
      fade?.kill();
      tl.kill();
    };
  }, [scenes]);

  const largestFloor = Math.max(...scenes.map((s) => s.floor));
  return (
    <>
      <div className="hw-view">
        <HeroStage grid={false}>
          <FloorGrid largestFloor={largestFloor} />
          {scenes.map((scene, i) => (
            <ScenePieces key={scene.event} scene={scene} index={i} />
          ))}
        </HeroStage>
        <canvas ref={canvasRef} className="hw-canvas" aria-hidden="true" />
      </div>
      <div className="hw-caption" ref={captionRef}>
        <div className="hw-caption-text" aria-hidden="true">
          <p className="hw-event">{scenes[0].event}</p>
          <p className="hw-beat">{scenes[0].beats.brief}</p>
        </div>
        {moving && (
          <button
            type="button"
            className="hw-pause"
            aria-label={paused ? "Play the hero animation" : "Pause the hero animation"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        )}
      </div>
    </>
  );
}
