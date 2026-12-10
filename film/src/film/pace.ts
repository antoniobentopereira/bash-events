/*
 * The film's pace (Antonio's notes on ticket 84, with the longer track, V2): two clocks.
 *
 * The picture is written on its own clock, the original 76.7 s cut's bar grid (every "B17.3" in the shots and in
 * timeline.ts). The film's clock is the music's: V2 is the same track as the first for its first 38 bars, then adds
 * eight bars, the loudest of the track (B39 to B46), and a fade (B47 to the end, 94.9 s). PACE pairs the two: the
 * picture runs slower where a scene was too fast (twice as slow through the riff drop's shots and the
 * convention's), faster where it built too slowly (the wedding's 3D, the Guardian's tennis open), so that every
 * shot still starts on a bar of the music, and the "10,000" lands on V2's biggest drop (B40).
 *
 * The real clips do not follow the picture's clock: they play at their own speed from where they cut in, so a
 * stretch of the picture over a clip shows more of the clip (C1 and C2 play their whole 4 s). Sounds are placed on
 * the film's clock (filmTime of the picture moment they belong to).
 */
import { bar } from "../beats.ts";

/** The film ends with the track (V2, 94.9 s). */
export const FILM_END = 94.9;

/** [film time, picture time]: the picture runs at a steady rate between two knots. */
export const PACE: [number, number][] = [
  [0, 0],
  // The opening and the festa, as approved (0 to 30.4 s).
  [bar(16), bar(16)],
  // Shots 7, 8 and 9: "1,200" and its beat cuts, "Contract.", "Pay.": each two bars, half speed.
  [bar(18), bar(17)],
  [bar(20), bar(18)],
  [bar(22), bar(19)],
  // Shot 10: the club turns real at half speed; then clip C1 plays its whole 4 s to the end of the point.
  [bar(23), bar(19, 3)],
  [bar(25), bar(20)],
  // Shots 11 and 12: the garden's wireframe and the cards at double speed, the aisle as it was, clip C2 for two bars.
  [bar(26), bar(22)],
  [bar(27), bar(23)],
  [bar(29), bar(24)],
  // Shot 13: Marina's alert and reply at double speed, then solved and her ring as they were (four bars become three).
  [bar(30), bar(26)],
  [bar(32), bar(28)],
  // Shot 14: the pull back over the city at half speed, through V2's final drop (B32 to B38).
  [bar(38), bar(31)],
  // Shot 15: the city's pack, one point on the pickup into the new drop (B39.4).
  [bar(39, 4), bar(31, 4)],
  [bar(40), bar(32)],
  // Shots 16 and 17: "10,000" with its cuts, then Plan. See. Contract. Pay., at half speed.
  [bar(42), bar(33)],
  [bar(44), bar(34)],
  // Shots 18 to 21 as they were, ten bars later: Run., the four worlds, the cake, the wordmark from B47.
  [FILM_END, FILM_END - (bar(44) - bar(34))],
];

function through(x: number, from: 0 | 1): number {
  const to = from === 0 ? 1 : 0;
  if (x <= PACE[0][from]) return PACE[0][to] + (x - PACE[0][from]);
  for (let i = 1; i < PACE.length; i++) {
    const [a, b] = [PACE[i - 1], PACE[i]];
    if (x <= b[from]) return a[to] + ((x - a[from]) / (b[from] - a[from])) * (b[to] - a[to]);
  }
  const last = PACE[PACE.length - 1];
  return last[to] + (x - last[from]);
}

/** The picture's clock at film time `t` (seconds). */
export const pictureTime = (t: number): number => through(t, 0);

/** The film time at which the picture's clock reads `p`: where a sound or a clip of that moment goes. */
export const filmTime = (p: number): number => through(p, 1);

/** The picture's clock when the track ends. */
export const PICTURE_END = pictureTime(FILM_END);
