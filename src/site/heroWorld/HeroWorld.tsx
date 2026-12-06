import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { HeroStage, STAGE } from "../HeroStage";
import { drawWorld, makeCrowd, makeSwarm, readPalette, stepSwarm, type View, type WorldState } from "./draw";
import { pieceSpots, project, SCENES, zoomAbout, type Scene, type Spot } from "./scene";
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
 * Pauses while the hero is off screen or the tab is hidden. Reduced motion: the first scene finished, still.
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
 * simply runs longer). Seven pieces (the festa, the tennis open) make a cycle of about 13.2 s, six (the wedding,
 * the convention) about 12.6 s.
 */
function cycle(pieceCount: number) {
  const built = T.build + pieceCount * (T.travel + T.dwell);
  const guardianIn = built + 0.05;
  const crowd = guardianIn + 1.55;
  const clear = crowd + T.crowdFor + T.hold;
  // The clear takes 1.3 s: the scene fades back to wireframe and away while the camera moves (CAMERA).
  return { built, guardianIn, press: guardianIn + 0.7, solid: guardianIn + 1, confirmed: guardianIn + 1.35, crowd, clear, end: clear + 1.3 };
}

const SWARM = { desktop: 10, phone: 5 };

/** Between scenes: the camera pulls back while the scene clears; after the last scene, a soft fade to the first. */
const CAMERA = { pull: 1.1, fadeOut: 0.5, fadeIn: 0.6 };

export default function HeroWorld({ scenes = SCENES }: { scenes?: Scene[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const caption = captionRef.current;
    const root = canvas?.parentElement;
    const svg = root?.querySelector("svg");
    const grid = svg?.querySelector<SVGGElement>(".hw-grid");
    const fineGrid = grid?.querySelector<SVGGElement>(".hw-grid-fine");
    const ctx = canvas?.getContext("2d");
    const eventLine = caption?.querySelector<HTMLParagraphElement>(".hw-event");
    const beat = caption?.querySelector<HTMLParagraphElement>(".hw-beat");
    if (!canvas || !caption || !eventLine || !beat || !root || !svg || !grid || !fineGrid || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 59.99rem)").matches;
    const colours = readPalette(root);
    const swarm = makeSwarm(phone ? SWARM.phone : SWARM.desktop);

    // The camera: the floor size it frames, in metres, and which scene the canvas draws.
    const camera = { floor: scenes[0].floor, scene: 0 };

    // The caption changes with a short fade: the beat line alone, or both lines when a new scene starts.
    // The fade is paused and killed with the world.
    let fade: gsap.core.Timeline | undefined;
    const setCaption = (event: string, text: string, instant = false) => {
      fade?.kill();
      const newScene = eventLine.textContent !== event;
      if (instant || (!newScene && beat.textContent === text)) {
        eventLine.textContent = event;
        beat.textContent = text;
        gsap.set([caption, beat], { opacity: 1, y: 0 });
        return;
      }
      // A new scene fades the whole caption; its fade (0.65 s) ends long before the next beat line (1.6 s).
      const target = newScene ? caption : beat;
      fade = gsap
        .timeline()
        .to(target, { opacity: 0, y: -4, duration: newScene ? 0.3 : 0.18, ease: "power1.in" })
        .call(() => {
          eventLine.textContent = event;
          beat.textContent = text;
        })
        .fromTo(target, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    };

    const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power2.inOut" } });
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
      const start = offset;
      offset += C.end;

      const state: WorldState = {
        card: { x: 0, y: 0, flat: 0, opacity: 0 },
        agents: scene.agents.map(() => ({ x: 0, y: 0, opacity: 0, press: 0 })),
        swarm: { stop: 0, opacity: 0 },
        guardian: { x: 0, y: 0, opacity: 0, press: 0, tick: 0, badge: 0 },
        crowd: { t: 0, opacity: 0 },
      };

      // Reset at the start of the loop: an empty floor, every piece unbuilt. Then, at the scene's own start,
      // everyone off stage and the camera on this scene.
      tl.set(allLines, { attr: { "stroke-dashoffset": 1 } }, 0)
        .set(wires, { opacity: 1 }, 0)
        .set(solids, { opacity: 0 }, 0)
        .set(camera, { scene: index }, start)
        .set(state.card, { ...carryFrom, flat: 0, opacity: 0 }, start)
        .set(state.swarm, { stop: 0, opacity: 0 }, start)
        .set(state.guardian, { x: tickX + 240, y: tickY - 200, opacity: 0, press: 0, tick: 0, badge: 0 }, start)
        .set(state.crowd, { t: 0, opacity: 1 }, start)
        .call(() => setCaption(scene.event, scene.beats.brief), [], start + 0.01);

      // Brief: the Agents carry the card in from the upper left, then it settles flat on the floor.
      const holds = [
        { dx: -58, dy: -36 },
        { dx: 50, dy: 30 },
      ];
      state.agents.forEach((agent, i) => {
        const hold = holds[i % holds.length];
        tl.set(agent, { x: carryFrom.x + hold.dx, y: carryFrom.y + hold.dy, opacity: 0, press: 0 }, start)
          .to(agent, { opacity: 1, duration: 0.3, ease: "none" }, start + T.agentsIn)
          .to(agent, { x: carryTo.x + hold.dx, y: carryTo.y + hold.dy, duration: T.carry, ease: "power3.out" }, start + T.agentsIn)
          .to(agent, { press: 1, duration: 0.12, yoyo: true, repeat: 1 }, start + T.settle)
          .to(agent, { x: `-=${i ? -120 : 140}`, y: "-=120", opacity: 0, duration: 0.7, ease: "power2.in" }, start + T.agentsOut);
      });
      tl.to(state.card, { opacity: 1, duration: 0.3, ease: "none" }, start + T.agentsIn)
        .to(state.card, { x: carryTo.x, y: carryTo.y, duration: T.carry, ease: "power3.out" }, start + T.agentsIn)
        .to(state.card, { flat: 1, duration: 0.55, ease: "power2.inOut" }, start + T.settle)
        .to(state.card, { opacity: 0, duration: 0.6, ease: "none" }, start + T.build + 0.3);

      // Build: the swarm flies to each piece in turn (its cursors ease there by themselves, see stepSwarm) while
      // the piece's wireframe draws in.
      tl.to(state.swarm, { opacity: 1, duration: 0.35, ease: "none" }, start + T.swarmIn).call(
        () => setCaption(scene.event, scene.beats.build),
        [],
        start + T.swarmIn,
      );
      pieces.forEach((piece, i) => {
        const at = start + T.build + i * (T.travel + T.dwell);
        tl.set(state.swarm, { stop: i + 1 }, i ? at : start + T.swarmIn).to(
          piece.lines,
          { attr: { "stroke-dashoffset": 0 }, duration: T.dwell + 0.1, ease: "power1.inOut", stagger: Math.min(0.05, (T.dwell * 0.6) / piece.lines.length) },
          at + T.travel,
        );
      });
      tl.set(state.swarm, { stop: route.length - 1 }, start + C.built).to(state.swarm, { opacity: 0, duration: 0.5, ease: "power1.in" }, start + C.built + 0.1);

      // Tick: the Guardian arrives, presses, the check draws in; the scene turns solid.
      tl.call(() => setCaption(scene.event, scene.beats.tick), [], start + C.guardianIn)
        .to(state.guardian, { opacity: 1, duration: 0.3, ease: "none" }, start + C.guardianIn)
        .to(state.guardian, { x: tickX, y: tickY, duration: 0.7, ease: "power3.out" }, start + C.guardianIn)
        .to(state.guardian, { press: 1, duration: 0.1, yoyo: true, repeat: 1 }, start + C.press)
        .to(state.guardian, { badge: 1, duration: 0.15, ease: "none" }, start + C.press + 0.05)
        .to(state.guardian, { tick: 1, duration: 0.35, ease: "power2.out" }, start + C.press + 0.1)
        .to(solids, { opacity: 1, duration: 0.7, stagger: 0.04, ease: "power1.out" }, start + C.solid)
        .to(wires, { opacity: 0, duration: 0.7, ease: "power1.out" }, start + C.solid)
        .call(() => setCaption(scene.event, scene.beats.confirmed), [], start + C.confirmed)
        .to(state.guardian, { x: "+=180", y: "-=160", opacity: 0, badge: 0, duration: 0.7, ease: "power2.in" }, start + C.confirmed + 0.2);

      // Crowd: the dots come in through the gates and fill the floor; hold; then the scene clears.
      tl.to(state.crowd, { t: 1, duration: T.crowdFor, ease: "none" }, start + C.crowd)
        .to(state.crowd, { opacity: 0, duration: 0.5, ease: "none" }, start + C.clear)
        .to(wires, { opacity: 1, duration: 0.4, ease: "none" }, start + C.clear)
        .to(solids, { opacity: 0, duration: 0.5, ease: "power1.in" }, start + C.clear)
        .to(wires, { opacity: 0, duration: 0.45, ease: "none" }, start + C.clear + 0.5);

      // The camera, while the scene clears: it pulls back to the next scene's bigger floor, or, after the last
      // scene, the floor grid fades out and back in at the first scene's scale.
      const next = scenes[index + 1];
      if (next) {
        tl.to(camera, { floor: next.floor, duration: CAMERA.pull, ease: "power2.inOut" }, start + C.clear + 0.1);
      } else {
        tl.to(grid, { opacity: 0, duration: CAMERA.fadeOut, ease: "power1.in" }, start + C.clear)
          .set(camera, { floor: scenes[0].floor }, start + C.clear + CAMERA.fadeOut)
          .to(grid, { opacity: 1, duration: CAMERA.fadeIn, ease: "power1.out" }, start + C.clear + CAMERA.fadeOut);
      }
      tl.set({}, {}, start + C.end);

      return { scene, group, state, dots, route, C };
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
      stepSwarm(swarm, w.route, w.state, clock, dt);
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
      // The first scene finished, still: solid, with its crowd, "Confirmed".
      const first = worlds[0];
      tl.seek(first.C.crowd + T.crowdFor + 0.1, true);
      setCaption(first.scene.event, first.scene.beats.confirmed, true);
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
  }, [scenes]);

  const largestFloor = Math.max(...scenes.map((s) => s.floor));
  return (
    <>
      <HeroStage grid={false}>
        <FloorGrid largestFloor={largestFloor} />
        {scenes.map((scene, i) => (
          <ScenePieces key={scene.event} scene={scene} index={i} />
        ))}
      </HeroStage>
      <canvas ref={canvasRef} className="hw-canvas" />
      <div className="hw-caption" ref={captionRef}>
        <p className="hw-event">{scenes[0].event}</p>
        <p className="hw-beat">{scenes[0].beats.brief}</p>
      </div>
    </>
  );
}
