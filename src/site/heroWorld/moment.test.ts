import { describe, expect, it } from "vitest";
import { aisleAt, beamTarget, bouncePoint, cakeAt, flowAt, queueAt, RALLY, rallyAt, sparksAt, strikePoint } from "./moment";
import type { Aisle, Cake, Flow, Lights } from "./scene";

const rally = { x: 43, y: 39, z: 0.35 };
const court = { halfLength: 23.77 / 2, singlesHalf: 8.23 / 2 };

describe("the tennis rally", () => {
  it("meets each player's racket at every hit", () => {
    for (let k = 0; k < 12; k++) {
      const frame = rallyAt(rally, k * RALLY.shot);
      const [x, y] = strikePoint(rally, k);
      expect(frame.ball.x).toBeCloseTo(x);
      expect(frame.ball.y).toBeCloseTo(y);
      expect(frame.ball.z).toBeCloseTo(RALLY.hitZ);
      const player = frame.players[k % 2];
      expect(player.x).toBeCloseTo(x);
      expect(player.y + RALLY.reach).toBeCloseTo(y);
    }
  });

  it("bounces every shot inside the singles court, past the net on the receiver's side", () => {
    for (let k = 0; k < 40; k++) {
      const [x, y] = bouncePoint(rally, k);
      const receiverSide = k % 2 === 0 ? 1 : -1;
      expect((x - rally.x) * receiverSide).toBeGreaterThan(0);
      expect(Math.abs(x - rally.x)).toBeLessThan(court.halfLength);
      expect(Math.abs(y - rally.y)).toBeLessThan(court.singlesHalf);
    }
  });

  it("keeps the ball above the court", () => {
    for (let t = 0; t < 20; t += 0.05) expect(rallyAt(rally, t).ball.z).toBeGreaterThanOrEqual(-1e-9);
  });
});

describe("a queue at a stall", () => {
  const queue = { x: 11, y: 55.5, dx: 1, dy: 0, length: 4, every: 2.6, offset: 0 };

  it("shows its length in line between steps, the front one at the counter", () => {
    const people = queueAt(queue, 0.5).filter((p) => p.opacity > 0);
    expect(people).toHaveLength(4);
    expect(people[0].x).toBeCloseTo(queue.x);
  });

  it("serves the front one each beat and moves everyone up a place", () => {
    const before = queueAt(queue, 0.5);
    const after = queueAt(queue, 0.5 + queue.every);
    const second = before[1];
    const sameOneLater = after.find((p) => p.id === second.id)!;
    expect(sameOneLater.x).toBeCloseTo(queue.x);
    expect(after.some((p) => p.id === before[0].id)).toBe(false);
  });
});

const lights: Lights = {
  heads: [0, 1, 2].map((i) => ({ x: 12 + i * 3, y: 7, z: 4, colour: "pink" as const })),
  sweep: { x0: 11, x1: 20, y0: 7, y1: 14 },
  floor: 0.35,
  focus: { x: 7, y: 5, z: 1.7, at: 4 },
};

describe("the festa's moving heads", () => {
  it("sweep inside the dance floor until the cake moment, then all land on the cake", () => {
    for (let t = 0; t < 3.9; t += 0.05) {
      lights.heads.forEach((_, i) => {
        const b = beamTarget(lights, i, t);
        expect(b.x).toBeGreaterThanOrEqual(11);
        expect(b.x).toBeLessThanOrEqual(20);
        expect(b.y).toBeGreaterThanOrEqual(7);
        expect(b.y).toBeLessThanOrEqual(14);
      });
    }
    lights.heads.forEach((_, i) => {
      const b = beamTarget(lights, i, 5.5);
      expect(b.x).toBeCloseTo(lights.focus!.x);
      expect(b.y).toBeCloseTo(lights.focus!.y);
      expect(b.z).toBeCloseTo(lights.focus!.z);
    });
  });

  it("brings the birthday girl to the cake before the sparklers light", () => {
    const cake: Cake = { x: 7, y: 5, z: 1.7, from: [15, 10], to: [8, 6], at: 4 };
    expect(cakeAt(cake, 0).girl).toMatchObject({ x: 15, y: 10, dancing: true });
    expect(cakeAt(cake, cake.at).girl).toMatchObject({ x: 8, y: 6, dancing: false });
    expect(sparksAt(cakeAt(cake, cake.at - 0.1).lit)).toEqual([]);
    expect(sparksAt(cakeAt(cake, cake.at + 1).lit).some((s) => s.bright > 0)).toBe(true);
  });
});

describe("the wedding's aisle", () => {
  const aisle: Aisle = { from: [17, 21], to: [6, 21], z: 0.25, gap: 0.8, start: 2, walk: 3.4 };

  it("walks the couple side by side from the back of the aisle to the arch", () => {
    const begin = aisleAt(aisle, 0);
    expect(begin.progress).toBe(0);
    expect(begin.turn).toBe(0);
    expect(begin.walkers.map((w) => [w.x, w.y])).toEqual([
      [17, 21 - 0.4],
      [17, 21 + 0.4],
    ]);
    const end = aisleAt(aisle, aisle.start + aisle.walk);
    expect(end.progress).toBe(1);
    expect(end.turn).toBe(1);
    end.walkers.forEach((w) => expect(w.x).toBeCloseTo(6));
  });
});

describe("a queue with its own spacing (the convention's artist alley)", () => {
  const queue = { x: 30, y: 60, dx: 0, dy: 1, length: 10, every: 2, offset: 0, gap: 2.2 };

  it("stands its people `gap` metres apart", () => {
    const line = queueAt(queue, 0.1).slice(1);
    line.slice(1).forEach((p, i) => expect(p.y - line[i].y).toBeCloseTo(2.2));
  });
});

describe("crowds flowing between the halls", () => {
  const flow: Flow = { path: [[0, 0], [40, 0], [40, 30]], count: 12, speed: 4, width: 3, seed: 1 };
  const onPath = (x: number, y: number) => Math.min(Math.hypot(x - Math.min(40, Math.max(0, x)), y), Math.hypot(x - 40, y - Math.min(30, Math.max(0, y))));

  it("keeps every walker within half the flow's width of its path", () => {
    for (let t = 0; t < 30; t += 0.7) for (const d of flowAt(flow, t)) expect(onPath(d.x, d.y)).toBeLessThanOrEqual(1.5 + 1e-9);
  });

  it("moves each walker along the path at its speed", () => {
    const [a, b] = [flowAt(flow, 1), flowAt(flow, 1.5)];
    // Away from the corner and the ends, a walker on the first leg moves 2 m along x in half a second.
    const k = a.findIndex((d, i) => d.y < 2 && d.x > 8 && d.x < 30 && b[i].x > a[i].x);
    expect(k).toBeGreaterThanOrEqual(0);
    expect(b[k].x - a[k].x).toBeCloseTo(2, 1);
  });

  it("fades walkers in at the start and out at the end, so they come and go without popping", () => {
    for (let t = 0; t < 30; t += 0.3) {
      for (const d of flowAt(flow, t)) {
        if (Math.hypot(d.x, d.y) < 0.5 || Math.hypot(d.x - 40, d.y - 30) < 0.5) expect(d.opacity).toBeLessThan(0.15);
      }
    }
    expect(Math.max(...flowAt(flow, 5).map((d) => d.opacity))).toBe(1);
  });
});
