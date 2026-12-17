// A small picture for each group of skills.
import { bend, ring, rr, shade } from "./pen";
import type { Drawing, Ink, Stroke } from "./types";

const line = (c: Ink, w: number, ...p: number[]): Stroke => ({ c, w, p });
/** Moves the picture to the left edge, to line up with the title under it. */
function small(items: Stroke[]): Drawing {
  const left = Math.min(...items.flatMap(({ p }) => p.filter((_, i) => i % 2 === 0))) - 2;
  const moved = items.map((item) => ({ ...item, p: item.p.map((v, i) => (i % 2 ? v : v - left)) }));
  return { w: 180, h: 116, time: 0.8, items: moved.sort((a, b) => a.c - b.c) };
}

/** Curly braces around three lines of code. */
function languages(): Drawing {
  const brace = (x: number, s: number) => [
    ...[x + 22 * s, 10, x + 14 * s, 11, x + 10 * s, 16, x + 9 * s, 24, x + 9 * s, 44, x + 7 * s, 52, x, 58],
    ...[x + 7 * s, 64, x + 9 * s, 72, x + 9 * s, 92, x + 10 * s, 100, x + 14 * s, 105, x + 22 * s, 106],
  ];
  return small([
    line(0, 3, ...brace(12, 1)),
    line(0, 3, ...brace(168, -1)),
    line(0, 2.6, 50, 36, 108, 36),
    line(1, 3.4, 64, 58, 130, 58),
    line(0, 2.6, 50, 80, 94, 80),
  ]);
}

/** Building blocks, with one being set in place. */
function frameworks(): Drawing {
  const I: Stroke[] = [];
  const block = (x: number, y: number, c: Ink) => {
    const p = [x, y, x + 44, y, x + 44, y + 28, x, y + 28, x, y];
    I.push(line(c, 2.4, ...p));
    for (const s of [8, 26]) I.push(line(c, 2, x + s, y, x + s, y - 6, x + s + 10, y - 6, x + s + 10, y));
    if (c) I.push(...shade([p], 1, -24, 3.4, 2));
  };
  block(20, 78, 0);
  block(68, 78, 0);
  block(116, 78, 0);
  block(44, 44, 0);
  block(96, 14, 1);
  return small(I);
}

/** A cloud with a machine hanging from it. */
function clouds(): Drawing {
  const p: number[] = [];
  const puff = (x: number, y: number, r: number, a: number, b: number) => {
    for (let i = 0; i <= 14; i++) {
      const t = ((a + ((b - a) * i) / 14) * Math.PI) / 180;
      p.push(x + Math.cos(t) * r, y + Math.sin(t) * r);
    }
  };
  puff(46, 50, 20, 90, 268);
  puff(80, 34, 27, 195, 325);
  puff(118, 42, 21, 235, 370);
  puff(134, 54, 16, 300, 450);
  p.push(46, 70);
  const I = [line(0, 2.6, ...p)];
  for (const x of [54, 90, 126]) I.push(line(1, 2.4, x, 78, x, 94), line(x === 90 ? 1 : 0, 2.2, ...rr(x - 12, 95, 24, 14, 3)));
  return small(I);
}

/** Messages going through a robot and coming out answered. */
function agents(): Drawing {
  const I = [
    line(0, 2.6, ...rr(58, 32, 64, 52, 12)),
    ring(78, 54, 4.5, 1, 2.6),
    ring(102, 54, 4.5, 1, 2.6),
    line(0, 2.2, 78, 70, 102, 70),
    line(0, 2.2, 90, 32, 90, 18),
    ring(90, 13, 4.5, 0, 2.2),
    line(0, 2.4, ...bend(8, 30, 50, 56)),
    line(0, 2.4, ...bend(8, 88, 50, 60)),
    line(1, 3, ...bend(130, 58, 166, 58)),
    line(1, 3, 158, 50, 168, 58, 158, 66),
  ];
  return small(I);
}

/** One good curve and the handles that shape it. */
function design(): Drawing {
  const curve = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const u = 1 - t;
    const at = (a: number, b: number, c: number, d: number) =>
      u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
    curve.push(at(22, 44, 136, 158), at(96, -22, 138, 20));
  }
  const knot = (x: number, y: number) => line(0, 2.2, x - 5, y - 5, x + 5, y - 5, x + 5, y + 5, x - 5, y + 5, x - 5, y - 5);
  return small([
    line(0, 1.6, 22, 96, 38, 12),
    line(0, 1.6, 158, 20, 142, 104),
    knot(22, 96),
    knot(158, 20),
    ring(39, 10, 4.5, 0, 2.2),
    ring(141, 106, 4.5, 0, 2.2),
    line(1, 4, ...curve),
  ]);
}

export const skillPictures = { languages, frameworks, clouds, agents, design };
