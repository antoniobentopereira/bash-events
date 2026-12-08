import { describe, expect, it } from "vitest";
import { bouncePoint, queueAt, RALLY, rallyAt, strikePoint } from "./moment";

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
