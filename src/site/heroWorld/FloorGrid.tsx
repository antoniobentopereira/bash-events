import { useId } from "react";
import { STAGE_FLOOR_POINTS } from "../HeroStage";
import { FLOOR_CENTRE, floorUnit } from "./scene";

/*
 * The Hero world's floor grid: squares of fixed size in metres, so when the camera pulls back to a bigger floor
 * the squares shrink and more of them come into view at the slab's edges. Replaces HeroStage's fixed grid.
 */
/** The floor grid's step in metres: as the camera pulls back to a bigger floor, more lines come into view. */
const GRID_STEP = 4;

/** The floor grid in metres from the floor's centre, wide enough for the biggest floor; HeroWorld sets its transform. */
export function FloorGrid({ largestFloor }: { largestFloor: number }) {
  const clip = `hw-floor${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const reach = largestFloor / 2;
  const count = Math.floor(reach / GRID_STEP);
  const offsets = Array.from({ length: count * 2 + 1 }, (_, i) => (i - count) * GRID_STEP);
  return (
    <g clipPath={`url(#${clip})`}>
      <clipPath id={clip}>
        <polygon points={STAGE_FLOOR_POINTS} />
      </clipPath>
      <g className="hw-grid">
        {offsets.flatMap((c) => [
          <line key={`u${c}`} className="hero-stage-grid" x1={c} y1={-reach} x2={c} y2={reach} />,
          <line key={`v${c}`} className="hero-stage-grid" x1={-reach} y1={c} x2={reach} y2={c} />,
        ])}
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
