import { useId } from "react";
import { STAGE_FLOOR_POINTS } from "../HeroStage";
import { FLOOR_CENTRE, floorUnit } from "./scene";

/*
 * The Hero world's floor grid: squares of fixed size in metres, so when the camera pulls back to a bigger floor
 * the squares shrink and more of them come into view at the slab's edges. Replaces HeroStage's fixed grid.
 * Two levels: 4 m squares for the party floors, and every fifth line (20 m) for the big ones; as the camera pulls
 * back to floors of about 90 m and more the 4 m lines fade out (see `fineGridOpacity`), so the grid never turns to a mesh.
 */
const STEP = { fine: 4, coarse: 20 };

/** The floor grid in metres from the floor's centre, wide enough for the biggest floor; HeroWorld sets its transform. */
export function FloorGrid({ largestFloor }: { largestFloor: number }) {
  const clip = `hw-floor${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const reach = largestFloor / 2;
  const count = Math.floor(reach / STEP.fine);
  const offsets = Array.from({ length: count * 2 + 1 }, (_, i) => (i - count) * STEP.fine);
  const lines = (at: number[]) =>
    at.flatMap((c) => [
      <line key={`u${c}`} className="hero-stage-grid" x1={c} y1={-reach} x2={c} y2={reach} />,
      <line key={`v${c}`} className="hero-stage-grid" x1={-reach} y1={c} x2={reach} y2={c} />,
    ]);
  return (
    <g clipPath={`url(#${clip})`}>
      <clipPath id={clip}>
        <polygon points={STAGE_FLOOR_POINTS} />
      </clipPath>
      <g className="hw-grid">
        <g className="hw-grid-fine">{lines(offsets.filter((c) => c % STEP.coarse !== 0))}</g>
        {lines(offsets.filter((c) => c % STEP.coarse === 0))}
      </g>
    </g>
  );
}

/** The transform that lays the grid's metres on the stage when the camera frames a floor of `floor` metres. */
export function gridTransform(floor: number) {
  const unit = floorUnit(floor);
  const [cx, cy] = FLOOR_CENTRE;
  return `matrix(${unit} ${unit / 2} ${-unit} ${unit / 2} ${cx} ${cy})`;
}

/** How wide the 4 m squares are, in stage units, when their lines start to fade and when they are gone. */
const FINE_FADE = { full: 26, gone: 14 };

/** The 4 m lines' opacity: full while their squares are at least 26 stage units across, gone below 14. */
export function fineGridOpacity(floor: number) {
  const across = STEP.fine * floorUnit(floor);
  return Math.min(1, Math.max(0, (across - FINE_FADE.gone) / (FINE_FADE.full - FINE_FADE.gone)));
}
