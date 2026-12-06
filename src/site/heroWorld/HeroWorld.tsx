import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { HeroStage, STAGE } from "../HeroStage";
import { drawWorld, makeCrowd, makeSwarm, readPalette, stepSwarm, type View, type WorldState } from "./draw";
import { FESTA, pieceSpots, project, type Scene, type Spot } from "./scene";
import { ScenePieces } from "./ScenePieces";

/*
 * The Hero world (stage 7): the Site Home hero's living picture. One scene runs its cycle on a loop:
 * the organiser's Agents drop a brief, the red Bash swarm builds the venue in blueprint wireframe, the
 * Guardian gives the tick, the scene turns solid, the crowd streams in, a hold, and the scene clears.
 * The scene is SVG (ScenePieces), the cursors, the brief and the crowd are canvas (draw.ts), one GSAP
 * timeline drives both (ADR 0003). Loaded only with the Site Home (lazy in Home.tsx), so GSAP stays out
 * of the Platform and the other pages.
 *
 * Pauses while the hero is off screen or the tab is hidden. Reduced motion: the finished scene, still.
 * Phones: half the swarm and half the crowd.
 */

/** The brief and the build, in seconds from the start of the cycle. */
const T = {
  agentsIn: 0.1,
  carry: 1.1,
  settle: 1.15,
  agentsOut: 1.55,
  swarmIn: 1.6,
  build: 1.85,
  travel: 0.2,
  dwell: 0.42,
  crowdFor: 2.1,
  hold: 2,
};

/**
 * The beats after the build, timed from when the scene's last piece is built (so a scene with more pieces
 * simply runs longer). Scene 1's seven pieces make a cycle of about 12.8 s.
 */
function cycle(pieceCount: number) {
  const built = T.build + pieceCount * (T.travel + T.dwell);
  const guardianIn = built + 0.05;
  const crowd = guardianIn + 1.55;
  const clear = crowd + T.crowdFor + T.hold;
  return { built, guardianIn, press: guardianIn + 0.7, solid: guardianIn + 1, confirmed: guardianIn + 1.35, crowd, clear, end: clear + 1 };
}

const SWARM = { desktop: 10, phone: 5 };

export default function HeroWorld({ scene = FESTA }: { scene?: Scene }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beatRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const beat = beatRef.current;
    const root = canvas?.parentElement;
    const svg = root?.querySelector("svg");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !beat || !root || !svg || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 59.99rem)").matches;
    const colours = readPalette(root);
    const swarm = makeSwarm(phone ? SWARM.phone : SWARM.desktop);
    const dots = makeCrowd(scene, phone ? Math.round(scene.crowd.count / 2) : scene.crowd.count);
    const pieces = scene.pieces.map((piece) => {
      const el = svg.querySelector<SVGGElement>(`[data-piece="${piece.name}"]`)!;
      return {
        wire: el.querySelector<SVGGElement>(".hw-wire")!,
        lines: Array.from(el.querySelectorAll<SVGElement>(".hw-wire > *")),
        solid: el.querySelector<SVGGElement>(".hw-solid")!,
      };
    });
    const allLines = pieces.flatMap((p) => p.lines);
    const wires = pieces.map((p) => p.wire);
    const solids = pieces.map((p) => p.solid);

    // Where things come from and go to, in stage units. The swarm's route: in from the upper right, one stop
    // per piece, out to the upper right.
    const offStage: Spot[] = [{ x: STAGE.width * 0.82, y: -STAGE.headroom - 80, rx: 90, ry: 40 }];
    const route: Spot[][] = [offStage, ...scene.pieces.map((piece) => pieceSpots(scene, piece)), offStage];
    const brief = scene.brief;
    const [briefX, briefY] = project(scene.floor, (brief.x0 + brief.x1) / 2, (brief.y0 + brief.y1) / 2);
    const carryTo = { x: briefX, y: briefY - 150 };
    const carryFrom = { x: carryTo.x - 260, y: carryTo.y - 140 };
    const [tickX, tickY] = project(scene.floor, scene.tick.x, scene.tick.y, 0.4);
    const C = cycle(pieces.length);

    const state: WorldState = {
      card: { x: 0, y: 0, flat: 0, opacity: 0 },
      agents: scene.agents.map(() => ({ x: 0, y: 0, opacity: 0, press: 0 })),
      swarm: { stop: 0, opacity: 0 },
      guardian: { x: 0, y: 0, opacity: 0, press: 0, tick: 0, badge: 0 },
      crowd: { t: 0, opacity: 0 },
    };

    // The caption's second line changes with a short fade (paused and killed with the world).
    let fade: gsap.core.Timeline | undefined;
    const setBeat = (text: string, instant = false) => {
      fade?.kill();
      if (instant || beat.textContent === text) {
        beat.textContent = text;
        gsap.set(beat, { opacity: 1, y: 0 });
        return;
      }
      fade = gsap
        .timeline()
        .to(beat, { opacity: 0, y: -4, duration: 0.18, ease: "power1.in" })
        .call(() => {
          beat.textContent = text;
        })
        .fromTo(beat, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    };

    const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power2.inOut" } });

    // Reset: an empty floor, every piece unbuilt, everyone off stage.
    tl.set(allLines, { attr: { "stroke-dashoffset": 1 } }, 0)
      .set(wires, { opacity: 1 }, 0)
      .set(solids, { opacity: 0 }, 0)
      .set(state.card, { ...carryFrom, flat: 0, opacity: 0 }, 0)
      .set(state.swarm, { stop: 0, opacity: 0 }, 0)
      .set(state.guardian, { x: tickX + 240, y: tickY - 200, opacity: 0, press: 0, tick: 0, badge: 0 }, 0)
      .set(state.crowd, { t: 0, opacity: 1 }, 0)
      .call(() => setBeat(scene.beats.brief), [], 0.01);

    // Brief: the Agents carry the card in from the upper left, then it settles flat on the floor.
    const holds = [
      { dx: -58, dy: -36 },
      { dx: 50, dy: 30 },
    ];
    state.agents.forEach((agent, i) => {
      const hold = holds[i % holds.length];
      tl.set(agent, { x: carryFrom.x + hold.dx, y: carryFrom.y + hold.dy, opacity: 0, press: 0 }, 0)
        .to(agent, { opacity: 1, duration: 0.3, ease: "none" }, T.agentsIn)
        .to(agent, { x: carryTo.x + hold.dx, y: carryTo.y + hold.dy, duration: T.carry, ease: "power3.out" }, T.agentsIn)
        .to(agent, { press: 1, duration: 0.12, yoyo: true, repeat: 1 }, T.settle)
        .to(agent, { x: `-=${i ? -120 : 140}`, y: "-=120", opacity: 0, duration: 0.7, ease: "power2.in" }, T.agentsOut);
    });
    tl.to(state.card, { opacity: 1, duration: 0.3, ease: "none" }, T.agentsIn)
      .to(state.card, { x: carryTo.x, y: carryTo.y, duration: T.carry, ease: "power3.out" }, T.agentsIn)
      .to(state.card, { flat: 1, duration: 0.55, ease: "power2.inOut" }, T.settle)
      .to(state.card, { opacity: 0, duration: 0.6, ease: "none" }, T.build + 0.3);

    // Build: the swarm flies to each piece in turn (its cursors ease there by themselves, see stepSwarm) while
    // the piece's wireframe draws in.
    tl.to(state.swarm, { opacity: 1, duration: 0.35, ease: "none" }, T.swarmIn).call(() => setBeat(scene.beats.build), [], T.swarmIn);
    pieces.forEach((piece, i) => {
      const at = T.build + i * (T.travel + T.dwell);
      tl.set(state.swarm, { stop: i + 1 }, i ? at : T.swarmIn).to(
        piece.lines,
        { attr: { "stroke-dashoffset": 0 }, duration: T.dwell + 0.1, ease: "power1.inOut", stagger: Math.min(0.05, (T.dwell * 0.6) / piece.lines.length) },
        at + T.travel,
      );
    });
    tl.set(state.swarm, { stop: route.length - 1 }, C.built).to(state.swarm, { opacity: 0, duration: 0.5, ease: "power1.in" }, C.built + 0.1);

    // Tick: the Guardian arrives, presses, the check draws in; the scene turns solid.
    tl.call(() => setBeat(scene.beats.tick), [], C.guardianIn)
      .to(state.guardian, { opacity: 1, duration: 0.3, ease: "none" }, C.guardianIn)
      .to(state.guardian, { x: tickX, y: tickY, duration: 0.7, ease: "power3.out" }, C.guardianIn)
      .to(state.guardian, { press: 1, duration: 0.1, yoyo: true, repeat: 1 }, C.press)
      .to(state.guardian, { badge: 1, duration: 0.15, ease: "none" }, C.press + 0.05)
      .to(state.guardian, { tick: 1, duration: 0.35, ease: "power2.out" }, C.press + 0.1)
      .to(solids, { opacity: 1, duration: 0.7, stagger: 0.04, ease: "power1.out" }, C.solid)
      .to(wires, { opacity: 0, duration: 0.7, ease: "power1.out" }, C.solid)
      .call(() => setBeat(scene.beats.confirmed), [], C.confirmed)
      .to(state.guardian, { x: "+=180", y: "-=160", opacity: 0, badge: 0, duration: 0.7, ease: "power2.in" }, C.confirmed + 0.2);

    // Crowd: the dots come in through the gates and fill the floor; hold; then the scene clears.
    tl.to(state.crowd, { t: 1, duration: T.crowdFor, ease: "none" }, C.crowd)
      .to(state.crowd, { opacity: 0, duration: 0.5, ease: "none" }, C.clear)
      .to(wires, { opacity: 1, duration: 0.4, ease: "none" }, C.clear)
      .to(solids, { opacity: 0, duration: 0.5, ease: "power1.in" }, C.clear)
      .to(wires, { opacity: 0, duration: 0.45, ease: "none" }, C.clear + 0.5)
      .set({}, {}, C.end);

    // Canvas size follows the world's box, at the screen's pixel density.
    const view: View = { ctx, width: 0, height: 0, dpr: 1 };
    let clock = 0;
    const paint = (dt: number) => {
      stepSwarm(swarm, route, state, clock, dt);
      drawWorld(view, colours, scene, state, swarm, dots, clock);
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
      // The finished scene, still: solid, with its crowd, "Confirmed".
      tl.seek(C.crowd + T.crowdFor + 0.1, true);
      setBeat(scene.beats.confirmed, true);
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
      const run = onScreen && document.visibilityState === "visible";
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

    return () => {
      seen.disconnect();
      sizes.disconnect();
      document.removeEventListener("visibilitychange", update);
      gsap.ticker.remove(tick);
      fade?.kill();
      tl.kill();
    };
  }, [scene]);

  return (
    <>
      <HeroStage>
        <ScenePieces scene={scene} />
      </HeroStage>
      <canvas ref={canvasRef} className="hw-canvas" />
      <div className="hw-caption">
        <p className="hw-event">{scene.event}</p>
        <p className="hw-beat" ref={beatRef}>
          {scene.beats.brief}
        </p>
      </div>
    </>
  );
}
