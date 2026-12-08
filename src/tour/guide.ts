// Geometry for the Tour as a guide: where the callout goes beside its target, and the spotlight's
// shape. Plain numbers in screen pixels, no DOM, so TourGuide.tsx only measures and draws.

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

/** The smallest box around all of these (a target can be several elements, e.g. a table column). */
export function union(boxes: Box[]): Box | null {
  if (boxes.length === 0) return null;
  const left = Math.min(...boxes.map((b) => b.left));
  const top = Math.min(...boxes.map((b) => b.top));
  const right = Math.max(...boxes.map((b) => b.left + b.width));
  const bottom = Math.max(...boxes.map((b) => b.top + b.height));
  return { left, top, width: right - left, height: bottom - top };
}

export function inflate(box: Box, by: number): Box {
  return { left: box.left - by, top: box.top - by, width: box.width + 2 * by, height: box.height + 2 * by };
}

/** How much two boxes overlap, in square pixels. */
export function overlap(a: Box, b: Box): number {
  const x = Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left);
  const y = Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top);
  return x > 0 && y > 0 ? x * y : 0;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, Math.max(min, max)));

/** The callout centred in the free area (a step with no single target). */
export function centre(callout: Size, area: Box): { left: number; top: number } {
  return {
    left: area.left + Math.max(0, (area.width - callout.width) / 2),
    top: area.top + Math.max(0, (area.height - callout.height) / 2),
  };
}

/** Where a callout can go: a side of its target, a corner of the free area, or its centre. */
export type CalloutPlace = "right" | "left" | "below" | "above" | "bottomRight" | "topRight" | "bottomLeft" | "topLeft" | "centre";

const SIDES: CalloutPlace[] = ["right", "left", "below", "above"];
const CORNERS: CalloutPlace[] = ["bottomRight", "topRight", "bottomLeft", "topLeft"];

/**
 * Where the callout goes, in the free area: the first place that covers nothing to avoid (the target, what the
 * step's caption names, the focused element). The step's preferred places come first (critique F12), then beside
 * the target (right, left, below, above), then the area's corners; with no target, the centre, then the corners.
 * When nothing is clear, the place that covers the least.
 */
export function placeCallout(
  target: Box | null,
  callout: Size,
  area: Box,
  avoid: Box[],
  gap: number,
  prefer: CalloutPlace[] = [],
): { left: number; top: number } {
  const { width: w, height: h } = callout;
  const right = area.left + area.width;
  const bottom = area.top + area.height;
  const at = (place: CalloutPlace): { left: number; top: number } | null => {
    switch (place) {
      case "bottomRight":
        return { left: right - w, top: bottom - h };
      case "topRight":
        return { left: right - w, top: area.top };
      case "bottomLeft":
        return { left: area.left, top: bottom - h };
      case "topLeft":
        return { left: area.left, top: area.top };
      case "centre":
        return centre(callout, area);
    }
    if (!target) return null;
    const alongY = clamp(target.top, area.top, bottom - h);
    const alongX = clamp(target.left, area.left, right - w);
    if (place === "right") return { left: target.left + target.width + gap, top: alongY };
    if (place === "left") return { left: target.left - gap - w, top: alongY };
    if (place === "below") return { left: alongX, top: target.top + target.height + gap };
    return { left: alongX, top: target.top - gap - h };
  };
  const fits = (p: { left: number; top: number }) =>
    p.left >= area.left && p.top >= area.top && p.left + w <= right && p.top + h <= bottom;
  const covers = (p: { left: number; top: number }) =>
    avoid.reduce((sum, box) => sum + overlap({ left: p.left, top: p.top, width: w, height: h }, box), 0);

  const order = [...prefer, ...(target ? SIDES : ["centre" as const]), ...CORNERS];
  const spots = order.map(at).filter((p) => p !== null);
  const clear = spots.find((p) => fits(p) && covers(p) === 0);
  if (clear) return clear;

  const inArea = spots.map((p) => ({ left: clamp(p.left, area.left, right - w), top: clamp(p.top, area.top, bottom - h) }));
  return inArea.reduce((best, p) => (covers(p) < covers(best) ? p : best));
}

/**
 * The spotlight: the whole screen with a rounded hole around the target, as a CSS clip-path (even-odd,
 * so the hole is cut out).
 */
export function spotlightPath(screen: Size, hole: Box, radius: number): string {
  const { left: x, top: y, width: w, height: h } = hole;
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  const f = (n: number) => Math.round(n * 10) / 10;
  const outer = `M0 0H${f(screen.width)}V${f(screen.height)}H0Z`;
  const inner =
    `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}` +
    `V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}` +
    `H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}` +
    `V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`;
  return `path(evenodd, "${outer} ${inner}")`;
}
