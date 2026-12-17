// The pen's vocabulary: every helper returns strokes, and a stroke is a list of points.
import lettering from "./data/lettering.json";
import glyphs from "./data/glyphs.json";
import type { Ink, SayOptions, Stroke } from "./types";

type Letter = [left: number, right: number, strokes: number[][]];
const FONT = lettering as unknown as Record<"t" | "s", Record<string, Letter>>; // Hershey single-line letters
const GLYPHS = glyphs as unknown as Record<string, [advance: number, outlines: number[][]]>; // Urbanist outlines

/** How far the pen moves on after a letter, in thousandths of the type size. */
export const advance = (letter: string) => GLYPHS[letter][0];

/** The two halves of the AB logo. */
export const MARK = [
  "M8 190L72 10H88L114.31 84H89.31L80 57.81L33 190ZM100.69 116H125.69L152 190H127Z",
  "M74.57 89.5H138A26.75 29.25 0 0 0 138 31H101.3L93.84 10H138A50.25 50.25 0 0 1 176.43 92.62A50.25 50.25 0 0 1 159 190H157.84L150.37 169H159A26.75 29.25 0 0 0 159 110.5H67.1Z",
];

/** Fills closed shapes with parallel hatching, the way a plotter has to. */
export function shade(P: number[][], c: Ink, deg: number, step: number, w: number): Stroke[] {
  const t = (deg * Math.PI) / 180,
    C = Math.cos(t),
    S = Math.sin(t),
    R = P.map((p) => {
      const o = [];
      for (let i = 0; i < p.length; i += 2) o.push(p[i] * C + p[i + 1] * S, -p[i] * S + p[i + 1] * C);
      return o;
    });
  let lo = 1e9,
    hi = -1e9,
    flip = false;
  R.forEach((p) => {
    for (let i = 1; i < p.length; i += 2) {
      lo = Math.min(lo, p[i]);
      hi = Math.max(hi, p[i]);
    }
  });
  const out: Stroke[] = [];
  for (let y = lo + step / 2; y < hi; y += step) {
    const X: number[][] = [];
    R.forEach((p) => {
      for (let i = 0; i + 3 < p.length; i += 2) {
        const a = p[i + 1],
          b = p[i + 3];
        if (a <= y !== b <= y) X.push([p[i] + ((p[i + 2] - p[i]) * (y - a)) / (b - a), b > a ? 1 : -1]);
      }
    });
    X.sort((a, b) => a[0] - b[0]);
    let n = 0,
      s = 0,
      seg: number[][] = [];
    X.forEach((q) => {
      const was = n;
      n += q[1];
      if (!was && n) s = q[0];
      if (was && !n && q[0] - s > 0.6) seg.push([s, q[0]]);
    });
    if (flip) seg = seg.reverse().map((q) => [q[1], q[0]]);
    flip = !flip;
    seg.forEach((q) => out.push({ c, fill: w, p: [q[0] * C - y * S, q[0] * S + y * C, q[1] * C - y * S, q[1] * S + y * C] }));
  }
  return out;
}

/** The closed shapes of one display letter. */
export const outline = (letter: string, x: number, y: number, em: number) =>
  GLYPHS[letter][1].map((p) => p.map((v, i) => (i % 2 ? y - (v * em) / 1000 : x + (v * em) / 1000)));

/** Outlined and hatched display lettering. */
export function big(str: string, x: number, y: number, em: number, c: Ink): { items: Stroke[]; x: number } {
  const k = em / 1000,
    items: Stroke[] = [];
  for (const ch of str) {
    const a = GLYPHS[ch],
      P = outline(ch, x, y, em);
    P.forEach((p) => items.push({ c, p, w: 1.6 }));
    items.push(...shade(P, c, -24, 2.15, 2.1));
    x += a[0] * k;
  }
  return { items, x };
}

/** Single-line handwriting, for labels. */
export function say(str: string, x: number, y: number, size: number, o: SayOptions = {}): Stroke[] {
  const f = FONT[o.script ? "s" : "t"],
    k = size / 21,
    out: Stroke[] = [],
    gl = [...str].map((q) => f[q] || (o.script ? null : f["?"])).filter((a) => a !== null);
  let w = 0;
  gl.forEach((a) => {
    w += a[1] - a[0];
  });
  let cx = x - (o.al === "m" ? (w * k) / 2 : o.al === "r" ? w * k : 0);
  gl.forEach((a) => {
    a[2].forEach((s) => {
      const p = [];
      for (let i = 0; i < s.length; i += 2) p.push(cx + (s[i] - a[0]) * k, y + (s[i + 1] - 9) * k);
      out.push({ c: o.c || 0, p, w: o.w });
    });
    cx += (a[1] - a[0]) * k;
  });
  return out;
}

/** A circle, or an ellipse when sq is not 1. */
export function ring(x: number, y: number, r: number, c: Ink = 0, w?: number, sq = 1): Stroke {
  const p = [];
  for (let i = 0; i <= 48; i++)
    p.push(x + Math.cos((i / 48) * 6.28319 - 1.2) * r, y + Math.sin((i / 48) * 6.28319 - 1.2) * r * sq);
  return { c, p, w };
}

/** The AB logo, outlined and hatched. */
export function logo(x: number, y: number, k: number, step: number, w: number): Stroke[] {
  const out: Stroke[] = [];
  MARK.forEach((m, i) => {
    const q = i as Ink;
    const P = m
      .split("Z")
      .filter(Boolean)
      .map((sub) => {
        const e = document.createElementNS("http://www.w3.org/2000/svg", "path");
        e.setAttribute("d", sub + "Z");
        const L = e.getTotalLength(),
          n = Math.ceil(L / 1.5),
          p = [];
        for (let i = 0; i <= n; i++) {
          const a = e.getPointAtLength((L * i) / n);
          p.push(x + a.x * k, y + a.y * k);
        }
        return p;
      });
    P.forEach((p) => out.push({ c: q, p, w: 2.2 }));
    out.push(...shade(P, q, q ? -24 : 42, step, w));
  });
  return out;
}

/** A measuring line with a head on both ends. */
export function arrow(a: number, b: number, c: number, e: number, col: Ink): Stroke[] {
  const t = Math.atan2(e - b, c - a),
    h = 9,
    f = (x: number, y: number, s: number): Stroke => ({
      c: col,
      w: 1.4,
      p: [
        x + s * Math.cos(t - 0.32) * h,
        y + s * Math.sin(t - 0.32) * h,
        x,
        y,
        x + s * Math.cos(t + 0.32) * h,
        y + s * Math.sin(t + 0.32) * h,
      ],
    });
  return [{ c: col, w: 1.4, p: [a, b, c, e] }, f(a, b, 1), f(c, e, -1)];
}

/** A rounded rectangle. */
export function rr(x: number, y: number, w: number, h: number, r: number): number[] {
  const p: number[] = [];
  [
    [x + w - r, y + r, -90],
    [x + w - r, y + h - r, 0],
    [x + r, y + h - r, 90],
    [x + r, y + r, 180],
  ].forEach((c) => {
    for (let i = 0; i <= 5; i++) {
      const t = ((c[2] + i * 18) * Math.PI) / 180;
      p.push(c[0] + Math.cos(t) * r, c[1] + Math.sin(t) * r);
    }
  });
  p.push(p[0], p[1]);
  return p;
}

/** An S-curve from one point to another. */
export function bend(x: number, y: number, X: number, Y: number): number[] {
  const p = [],
    m = (x + X) / 2;
  for (let i = 0; i <= 24; i++) {
    const t = i / 24,
      u = 1 - t;
    p.push(
      u * u * u * x + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * X,
      u * u * u * y + 3 * u * u * t * y + 3 * u * t * t * Y + t * t * t * Y,
    );
  }
  return p;
}

/** Repeatable random numbers, so every visit draws the same picture. */
export function dice(seed: number): () => number {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** An arrowhead pointing in direction t. */
export function tip(x: number, y: number, t: number, c: Ink): Stroke {
  const f = (d: number) => [x - Math.cos(t + d) * 11, y - Math.sin(t + d) * 11];
  return { c, w: 2.4, p: [...f(0.45), x, y, ...f(-0.45)] };
}

/** Turns a name into a number. */
export function hash(s: string): number {
  let h = 2166136261;
  for (const c of s) {
    h ^= c.codePointAt(0)!;
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/** Part of an ellipse, from angle a to angle b in radians. Positive angles run below the centre. */
export function arc(x: number, y: number, rx: number, ry: number, a = 0, b = Math.PI * 2): number[] {
  const p = [];
  for (let i = 0; i <= 40; i++) {
    const t = a + ((b - a) * i) / 40;
    p.push(x + Math.cos(t) * rx, y + Math.sin(t) * ry);
  }
  return p;
}

export function inside(shape: number[], x: number, y: number): boolean {
  let hit = false;
  for (let i = 0, j = shape.length - 2; i < shape.length; j = i, i += 2) {
    const [ax, ay, bx, by] = [shape[i], shape[i + 1], shape[j], shape[j + 1]];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
}

/** Keeps only the parts of the strokes inside the shape, or only those outside it. */
export function trim(items: Stroke[], shape: number[], keep: "inside" | "outside"): Stroke[] {
  const out: Stroke[] = [];
  for (const item of items) {
    let run: number[] = [];
    const flush = () => {
      if (run.length >= 4) out.push({ ...item, p: run });
      run = [];
    };
    for (let i = 0; i + 3 < item.p.length; i += 2) {
      const [ax, ay, bx, by] = item.p.slice(i, i + 4);
      const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 1.5));
      for (let s = i ? 1 : 0; s <= steps; s++) {
        const x = ax + ((bx - ax) * s) / steps;
        const y = ay + ((by - ay) * s) / steps;
        if (inside(shape, x, y) === (keep === "inside")) run.push(x, y);
        else flush();
      }
    }
    flush();
  }
  return out;
}

/** Puts something in front: whatever lies behind its shape is not drawn. */
export const cover = (items: Stroke[], shape: number[], front: Stroke[]) => [...trim(items, shape, "outside"), ...front];
