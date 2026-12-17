// The cover portrait. Like a banknote engraving, it is built from passes of parallel
// lines whose thickness carries the light. On the face and shoulders the lines bend
// around soft bumps, so the hatching follows the form.
import data from "./data/portrait.json";
import type { Drawing, Ink, Stroke } from "./types";

type Bump = [x: number, y: number, rx: number, ry: number, height: number];
type Pass = { deg: number; step: number; c: Ink; b: Bump[] };
type Row = [pass: number, start: number, line: number, widths: string];

const engraving = data as unknown as {
  w: number;
  h: number;
  ds: number;
  n: number;
  passes: Pass[];
  rows: Row[];
  shapes: [Ink, number[][]][];
  lines: [Ink, number[]][];
  hairs: number[][];
  whiskers: number[][];
};

function engrave([pass, start, line, widths]: Row, backwards: boolean): Stroke {
  const { deg, step, c, b: bumps } = engraving.passes[pass];
  const angle = (deg * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const thickest = (step * 0.97) / engraving.n;
  const p: number[] = [];
  const ws: number[] = [];
  for (let k = 0; k < widths.length; k++) {
    const i = backwards ? widths.length - 1 - k : k;
    const u = (start + i) * engraving.ds;
    const base = line * step;
    let v = base;
    // The bump depends on the bent position, so settle on it in a few rounds.
    for (let round = 0; bumps.length && round < 5; round++) {
      const x = u * cos - v * sin;
      const y = u * sin + v * cos;
      v = base;
      for (const [bx, by, rx, ry, height] of bumps) {
        v += height * Math.exp(-(((x - bx) / rx) ** 2) - ((y - by) / ry) ** 2);
      }
    }
    p.push(u * cos - v * sin, u * sin + v * cos);
    ws.push(parseInt(widths[i], 36) * thickest);
  }
  return { c, p, ws, fill: 1 };
}

export function portrait(): Drawing {
  const pass = (n: number) => engraving.rows.filter((row) => row[0] === n).map((row, i) => engrave(row, i % 2 === 1));
  const lines = (ink: Ink) => engraving.lines.filter(([c]) => c === ink).map(([c, p]): Stroke => ({ c, p, w: 1.5 }));
  const shapes = (ink: Ink) =>
    engraving.shapes.filter(([c]) => c === ink).map(([c, solid]): Stroke => ({ c, p: solid[0], w: 0.3, solid }));
  const onFace = (s: Stroke) => s.p[1] < 480;
  const hairs = (list: number[][], fill: number) => list.map((p): Stroke => ({ c: 0, p, fill }));
  const [skin, hair, suit, shirt, tie, skinShadow, suitShadow] = engraving.passes.map((_, n) => pass(n));

  return {
    w: engraving.w,
    h: engraving.h,
    time: 3.2,
    items: [
      ...lines(0),
      ...skin,
      ...skinShadow,
      ...shapes(0).filter(onFace),
      ...hairs(engraving.whiskers, 0.8),
      ...hair,
      ...hairs(engraving.hairs, 1.1),
      ...suit,
      ...suitShadow,
      ...shapes(0).filter((s) => !onFace(s)),
      ...shirt,
      ...lines(1),
      ...tie,
      ...shapes(1),
    ],
  };
}
