/*
 * The drops' hero type (craft rule 6): a huge Switzer figure that dots fill. The figure is drawn once on a canvas in
 * the Site's own font and `count` points are picked inside its glyphs, the same on every frame and in every render
 * tab (a seeded pick over a fixed grid).
 */
import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender } from "remotion";
import { rng } from "../festa/crowd";

export type FigureDots = { points: [number, number][]; box: { x0: number; x1: number; y0: number; y1: number } };

/**
 * Points inside `text` set in Switzer at `size` px, centred on (`cx`, `cy`) in a 1280 x 720 frame: `count` of them,
 * spread evenly (one per grid cell of `step` px, then a seeded pick).
 */
export function sampleFigure(text: string, size: number, cx: number, cy: number, count: number, step = 4): FigureDots {
  const c = document.createElement("canvas");
  c.width = 1280;
  c.height = 720;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#fff";
  g.font = `600 ${size}px Switzer`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cx, cy);
  const data = g.getImageData(0, 0, c.width, c.height).data;
  const inside: [number, number][] = [];
  let box = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      if (data[(y * c.width + x) * 4 + 3] > 160) {
        inside.push([x, y]);
        box = { x0: Math.min(box.x0, x), x1: Math.max(box.x1, x), y0: Math.min(box.y0, y), y1: Math.max(box.y1, y) };
      }
    }
  }
  // A seeded shuffle, then the first `count` (or every point, if the figure has fewer cells than that).
  const r = rng(1200);
  for (let i = inside.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [inside[i], inside[j]] = [inside[j], inside[i]];
  }
  return { points: inside.slice(0, count), box };
}

/** The figure's dots, once the font is ready (the render waits for them). */
export function useFigureDots(text: string, size: number, cx: number, cy: number, count: number): FigureDots | null {
  const [dots, setDots] = useState<FigureDots | null>(null);
  const [handle] = useState(() => delayRender(`The dots of "${text}"`));
  useEffect(() => {
    document.fonts.load(`600 ${size}px Switzer`).then(
      () => {
        setDots(sampleFigure(text, size, cx, cy, count));
        continueRender(handle);
      },
      (err) => cancelRender(err),
    );
  }, [text, size, cx, cy, count, handle]);
  return dots;
}
