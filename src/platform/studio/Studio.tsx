import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Box, Check, ChevronDown, Moon, MonitorX, Sun, Users, X } from "lucide-react";
import { Link } from "react-router-dom";
import { ACTIVE_EVENT } from "../../data";
import type { Feature } from "../../event-state/eventState";
import { useEventState } from "../../event-state/store";
import { studioScene } from "../../event-state/studioScene";
import { BackLink } from "../../ui/BackLink";
import { StatusBadge } from "../../ui/StatusBadge";
import { ContractButton } from "../ContractDrawer";
import { AiPicture } from "../../visuals/SupplierPicture";
import type { StudioTime } from "./studioPeople";
import type { FocusRequest, Hover, ViewRequest } from "./StudioCanvas";
import { canShow3D, loadStudioCanvas } from "./load";
import { STUDIO_VIEWS } from "./studioViews";
import { useTourOrbit } from "../../tour/tourStore";

/** The 3D code (three.js, react-three-fiber, drei) loads only when the Studio opens (spec story 242). */
const StudioCanvas = lazy(loadStudioCanvas);

/**
 * The 3D Studio (stage 5): the event in 3D in its chosen venue, read from the event state. Inside the Platform
 * shell: a compact heading row, the canvas filling the main area, the "Your features" list beside it (below it on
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
  /** Tour step 6 turns the camera once around the room. */
  const orbit = useTourOrbit();
  const show3D = scene.venueTwin !== null && webgl;
  /** The selected feature's id (ticket 45): picked in the scene or in the list; nothing at first. */
  const [selected, setSelected] = useState<string | null>(null);
  const inScene = scene.inScene.map((item) => item.feature);
  const in3D = new Set(scene.inScene.map((item) => item.feature.id));
  const selectedFeature = [...inScene, ...scene.notIn3D].find((f) => f.id === selected) ?? null;
  /** The last feature picked in the list: the camera frames its objects (critique F4). */
  const [focus, setFocus] = useState<FocusRequest | null>(null);
  /** The features under the pointer in the scene, named beside it, their rows tinted (critique F3). */
  const [hovered, setHovered] = useState<string[]>([]);
  const hoverLabel = useRef<HTMLParagraphElement>(null);
  const onHover = useCallback((hover: Hover) => {
    const label = hoverLabel.current;
    if (label && hover) label.style.transform = `translate(${hover.x + 14}px, ${hover.y + 14}px)`;
    const ids = hover?.ids ?? [];
    // A new list only when the features change, not on every move of the pointer.
    setHovered((current) => (current.join() === ids.join() ? current : ids));
  }, []);
  const names = (ids: string[]) => inScene.filter((f) => ids.includes(f.id)).map((f) => f.name).join(" · ");

  /** Clears the selection; focus that was on the card goes back to the feature's row, so it is never lost. */
  const clear = useCallback(() => {
    const card = document.getElementById(CARD_ID);
    if (selected && card?.contains(document.activeElement)) document.getElementById(rowId(selected))?.focus();
    setSelected(null);
  }, [selected]);

  // A selected feature that leaves the plan (the Demo control's Start over) leaves no selection behind.
  useEffect(() => {
    if (selected && !selectedFeature) setSelected(null);
  }, [selected, selectedFeature]);

  // Escape clears the selection wherever focus is (after a click in the scene it is on the page), except in a dialog
  // or a popover (the contract drawer, the Demo control), where Escape closes that.
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !(event.target instanceof Element && event.target.closest("dialog, [popover]"))) clear();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, clear]);

  const list = (features: Feature[]) => (
    <FeatureList
      features={features}
      selected={selectedFeature}
      hovered={hovered}
      onSelect={(id) => {
        if (id === selected) return clear();
        setSelected(id);
        if (show3D && in3D.has(id)) setFocus({ featureId: id, ask: (focus?.ask ?? 0) + 1 });
      }}
      card={selectedFeature && <SelectionCard feature={selectedFeature} inScene={in3D.has(selectedFeature.id)} floating={show3D} close={clear} />}
    />
  );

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
                {atView === id && <Check size={14} aria-hidden="true" />}
                {name}
              </button>
            ))}
          </div>
          <div className="studio-tools" role="group" aria-label="Time of day">
            {TIMES.map(({ id, label: name, Icon }) => (
              <button key={id} type="button" className="btn-small" aria-pressed={time === id} onClick={() => setTime(id)}>
                {time === id ? <Check size={14} aria-hidden="true" /> : <Icon size={14} aria-hidden="true" />}
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="btn-small" aria-pressed={people} onClick={() => setPeople(!people)}>
            {people ? <Check size={14} aria-hidden="true" /> : <Users size={14} aria-hidden="true" />}
            People
          </button>
          <span className="studio-soon">
            <button type="button" className="btn-small" disabled aria-describedby="studio-infrastructure-soon">
              Infrastructure
            </button>
            <span id="studio-infrastructure-soon">Coming soon</span>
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
              <Suspense
                fallback={
                  <StageMessage Icon={Box} loading>
                    <p>Building {scene.venueName} in 3D…</p>
                  </StageMessage>
                }
              >
                <StudioCanvas
                  scene={scene}
                  label={label}
                  view={view}
                  time={time}
                  people={people}
                  onOrbit={onOrbit}
                  orbit={orbit}
                  selected={selected}
                  onSelect={setSelected}
                  focus={focus}
                  onHover={onHover}
                />
              </Suspense>
            </CanvasBoundary>
          )}
          {/* The hovered feature's name follows the pointer; the scene names it for the eye only (the list is the way in). */}
          <p ref={hoverLabel} className="studio-hover-label" hidden={hovered.length === 0} aria-hidden="true">
            {names(hovered)}
          </p>
        </div>
        <aside className="studio-side" aria-labelledby="studio-list-title">
          <h2 id="studio-list-title">Your features</h2>
          {inScene.length > 0 && (
            <>
              <h3>In 3D</h3>
              {list(inScene)}
            </>
          )}
          {scene.notIn3D.length > 0 && (
            <>
              <h3>Not in 3D</h3>
              {list(scene.notIn3D)}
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

const rowId = (featureId: string) => `studio-row-${featureId}`;
const CARD_ID = "studio-card";

/**
 * The features as rows that select them: the keyboard and screen reader way into the scene. A row works like a
 * disclosure: pressing it selects its feature (and highlights the object) and the selection card follows it in the
 * reading order; pressing it again clears the selection.
 */
function FeatureList({
  features,
  selected,
  hovered,
  onSelect,
  card,
}: {
  features: Feature[];
  selected: Feature | null;
  hovered: string[];
  onSelect: (featureId: string) => void;
  card: ReactNode;
}) {
  return (
    <ul className="studio-list">
      {features.map((f) => {
        const isSelected = selected?.id === f.id;
        return (
          <li key={f.id}>
            <button
              id={rowId(f.id)}
              type="button"
              className={hovered.includes(f.id) ? "studio-row is-hovered" : "studio-row"}
              aria-expanded={isSelected}
              aria-controls={isSelected ? CARD_ID : undefined}
              onClick={(event) => {
                onSelect(f.id);
                // On phones the selection sheet covers the screen's foot: keep the row in view above it (audit N1).
                event.currentTarget.scrollIntoView({ block: "nearest" });
              }}
            >
              <span className="studio-list-name">{f.name}</span>
              <span className="studio-list-choice">{f.choiceName}</span>
            </button>
            {isSelected && card}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The selected feature's card, over the canvas's top right corner, next to the list (a sheet at the bottom of the screen on phones):
 * the feature, its supplier and Package, its Feature status and "Open contract", which opens the contract drawer
 * (closing it brings focus back to the button). A feature not in 3D gets the same card, with a line saying so.
 * Without a canvas (not scanned yet, no WebGL) the card opens in the list under its row, so it never covers the
 * stage's message.
 */
function SelectionCard({ feature, inScene, floating, close }: { feature: Feature; inScene: boolean; floating: boolean; close: () => void }) {
  return (
    <section id={CARD_ID} className={floating ? "studio-card is-floating" : "studio-card"} aria-labelledby={`${CARD_ID}-title`}>
      <header className="studio-card-header">
        <h3 id={`${CARD_ID}-title`}>{feature.name}</h3>
        <button type="button" className="studio-card-close" onClick={close}>
          <X size={16} aria-hidden="true" />
          <span className="visually-hidden">Clear the selection</span>
        </button>
      </header>
      <p className="studio-card-choice">{feature.choiceName}</p>
      {!inScene && <p className="studio-card-note">Not in 3D</p>}
      <div className="studio-card-footer">
        <StatusBadge status={feature.status} />
        <ContractButton feature={feature} label="Open contract" className="btn-small" />
      </div>
    </section>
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

/** A line where the canvas would be; while the 3D code loads, a status the screen reader hears. */
function StageMessage({ Icon, loading = false, children }: { Icon: typeof Box; loading?: boolean; children: ReactNode }) {
  return (
    <div className="studio-canvas studio-message" role={loading ? "status" : undefined}>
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
