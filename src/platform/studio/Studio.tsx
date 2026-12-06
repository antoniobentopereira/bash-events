import { Component, lazy, Suspense, useCallback, useMemo, useState, type ReactNode } from "react";
import { Box, ChevronDown, Moon, MonitorX, Sun, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT } from "../../data";
import type { Feature } from "../../event-state/eventState";
import { useEventState } from "../../event-state/store";
import { studioScene } from "../../event-state/studioScene";
import { BackLink } from "../../ui/BackLink";
import { AiPicture } from "../../visuals/SupplierPicture";
import type { StudioTime } from "./studioPeople";
import type { ViewRequest } from "./StudioCanvas";
import { STUDIO_VIEWS } from "./studioViews";

/** The 3D code (three.js, react-three-fiber, drei) loads only when the Studio opens (spec story 242). */
const StudioCanvas = lazy(() => import("./StudioCanvas"));

/**
 * The 3D Studio (stage 5): the event in 3D in its chosen venue, read from the event state. Inside the Platform
 * shell: a compact heading row, the canvas filling the main area, the "In this scene" list beside it (below it on
 * phones) with the Moodboard. A venue without a Venue twin, or a browser without WebGL, still gets the list and the
 * Moodboard, never a blank box. It always opens on Overview at Night with People on, whatever the date: nothing is
 * remembered between visits.
 */
export default function Studio() {
  const state = useEventState();
  // Read once per event state, so a toolbar toggle does not lay the twin out again.
  const scene = useMemo(() => studioScene(state), [state]);
  const [webgl] = useState(canShow3D);
  const label = `3D view of ${scene.venueName} with your event's features`;
  const [view, setView] = useState<ViewRequest>({ id: "overview", ask: 0 });
  /** The preset view the camera is at; null once the visitor has turned it themselves. */
  const [atView, setAtView] = useState<ViewRequest["id"] | null>("overview");
  const [time, setTime] = useState<StudioTime>("night");
  const [people, setPeople] = useState(true);
  const onOrbit = useCallback(() => setAtView(null), []);
  const show3D = scene.venueTwin !== null && webgl;

  return (
    <div className="studio">
      <BackLink />
      <header className="studio-header">
        <h1>3D Studio</h1>
        <p className="studio-venue">{scene.venueName}</p>
        {show3D && <p className="studio-hint">{hint()}</p>}
      </header>
      {show3D && (
        <div className="studio-toolbar">
          <div className="studio-tools" role="group" aria-label="View">
            {STUDIO_VIEWS.map(({ id, label: name }) => (
              <button
                key={id}
                type="button"
                className="btn-small"
                aria-pressed={atView === id}
                onClick={() => {
                  setView({ id, ask: view.ask + 1 });
                  setAtView(id);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="studio-tools" role="group" aria-label="Time of day">
            {TIMES.map(({ id, label: name, Icon }) => (
              <button key={id} type="button" className="btn-small" aria-pressed={time === id} onClick={() => setTime(id)}>
                <Icon size={14} aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="btn-small" aria-pressed={people} onClick={() => setPeople(!people)}>
            <Users size={14} aria-hidden="true" />
            People
          </button>
          <span className="studio-soon">
            <button type="button" className="btn-small" disabled aria-describedby="studio-infrastructure-soon">
              Infrastructure
            </button>
            <span id="studio-infrastructure-soon" className="badge badge-outline">
              Coming soon
            </span>
          </span>
        </div>
      )}
      <div className="studio-layout">
        <div className="studio-stage">
          {!scene.venueTwin ? (
            <StageMessage Icon={Box}>
              <p>{scene.venueName} hasn't been scanned for the 3D Studio yet.</p>
              <p>
                <Link to="/platform/marketplace/venue">See venues with a venue twin</Link>
              </p>
            </StageMessage>
          ) : !webgl ? (
            <No3D />
          ) : (
            <CanvasBoundary fallback={<No3D />}>
              <Suspense fallback={<div className="studio-canvas studio-loading" aria-label={label} role="img" />}>
                <StudioCanvas scene={scene} label={label} view={view} time={time} people={people} onOrbit={onOrbit} />
              </Suspense>
            </CanvasBoundary>
          )}
        </div>
        <aside className="studio-side" aria-labelledby="studio-list-title">
          <h2 id="studio-list-title">In this scene</h2>
          {scene.inScene.length > 0 && <FeatureList features={scene.inScene.map((item) => item.feature)} />}
          {scene.notIn3D.length > 0 && (
            <>
              <h3>Not in 3D</h3>
              <FeatureList features={scene.notIn3D} />
            </>
          )}
          <Moodboard />
        </aside>
      </div>
    </div>
  );
}

const TIMES: { id: StudioTime; label: string; Icon: typeof Sun }[] = [
  { id: "day", label: "Day", Icon: Sun },
  { id: "night", label: "Night", Icon: Moon },
];

function FeatureList({ features }: { features: Feature[] }) {
  return (
    <ul className="studio-list">
      {features.map((f) => (
        <li key={f.id}>
          <span className="studio-list-name">{f.name}</span>
          <span className="studio-list-choice">{f.choiceName}</span>
        </li>
      ))}
    </ul>
  );
}

/** Sofia's moodboard and the decorator's three concepts, folded away so the list stays short. */
function Moodboard() {
  return (
    <details className="studio-moodboard">
      <summary>
        Moodboard
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <p>Sofia's moodboard for {ACTIVE_EVENT.name}, and the three decoration concepts the decorator drew from it.</p>
      <AiPicture id="sofia-moodboard" />
      <ul className="studio-concepts">
        {(["decoration-concept-1", "decoration-concept-2", "decoration-concept-3"] as const).map((id) => (
          <li key={id}>
            <AiPicture id={id} />
          </li>
        ))}
      </ul>
    </details>
  );
}

function StageMessage({ Icon, children }: { Icon: typeof Box; children: ReactNode }) {
  return (
    <div className="studio-canvas studio-message">
      <Icon size={28} aria-hidden="true" />
      {children}
    </div>
  );
}

function No3D() {
  return (
    <StageMessage Icon={MonitorX}>
      <p>This browser can't show the 3D view. Your features and the Moodboard are listed here.</p>
    </StageMessage>
  );
}

/** Whether the browser can draw WebGL, asked once before any 3D code is fetched. */
function canShow3D(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function hint(): string {
  return window.matchMedia("(pointer: coarse)").matches
    ? "Drag to turn, pinch to zoom, two fingers to pan"
    : "Drag to turn, scroll to zoom, right-drag to pan";
}

/** A canvas that fails to start (a lost or refused WebGL context, the chunk not loading) shows the fallback line. */
class CanvasBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
