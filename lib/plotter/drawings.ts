// Every picture on the site, described as pen strokes.
import { jobPictures } from "./jobs";
import { advance, arrow, bend, big, dice, hash, logo, outline, ring, rr, say, shade, tip } from "./pen";
import { shelf } from "./shelf";
import { skillPictures } from "./skills";
import type { Drawing, Ink, Stroke } from "./types";

/** The name on the cover. */
function nameplate(): Drawing {
  const a = big("Achim", -6, 128, 172, 0),
    b = big("Biegon", -10, 284, 172, 0);
  return { w: Math.max(a.x, b.x) + 4, h: 328, time: 1.8, items: [...a.items, ...b.items] };
}

/** The username, small and neat under the name. */
function handle(): Drawing {
  const size = 42,
    baseline = 37,
    items: Stroke[] = [];
  let x = -2;
  for (const letter of "bigoninc") {
    const shapes = outline(letter, x, baseline, size);
    shapes.forEach((p, i) => items.push({ c: 1, p, w: 0.8, solid: i === shapes.length - 1 ? shapes : undefined }));
    x += (advance(letter) * size) / 1000 + 1.5;
  }
  return { w: 537.348, h: 50, time: 1.2, items };
}

/** Cadence: a recording, its four-part score, and seven levels. */
function voice(): Drawing {
  // a recording, its four-part score, and the seven levels
  const I: Stroke[] = [],
    R = dice(91),
    n = 64,
    hush = [
      [13, 17],
      [38, 45],
    ];
  for (let i = 0; i < n; i++) {
    const x = 20 + i * 7,
      q = hush.some((h) => i >= h[0] && i < h[1]),
      h = q ? 1.5 : 8 + 37 * Math.abs(Math.sin(i * 0.31) * 0.6 + Math.sin(i * 0.83) * 0.4) * (0.55 + R() * 0.55);
    I.push({ c: 0, w: 3.2, p: [x, 84 - h, x, 84 + h] });
  }
  const a = 20 + 38 * 7 - 3,
    b = 20 + 44 * 7 + 3;
  I.push({ c: 1, w: 2, p: [a, 66, a, 30, b, 30, b, 66] }, ...say("pause", (a + b) / 2, 21, 15, { c: 1, al: "m", w: 1.7 }));
  let x = 20;
  const parts: [label: string, share: number, ink: Ink, hatch: number][] = [
    ["on topic", 35, 1, 4],
    ["pace", 25, 0, 4],
    ["fillers", 25, 0, 7],
    ["pauses", 15, 0, 11],
  ];
  parts.forEach((q) => {
    const w = q[1] * 4.41,
      P = [x, 152, x + w, 152, x + w, 182, x, 182, x, 152];
    I.push(
      { c: q[2], w: 2, p: P },
      ...shade([P], q[2], 42, q[3], q[2] ? 2.2 : 1.5),
      ...say(q[0], x + w / 2, 204, 14, { c: q[2], al: "m", w: 1.5 }),
    );
    x += w;
  });
  const up = [];
  for (let i = 0; i < 7; i++) {
    const l = 20 + i * 63,
      y = 304 - i * 10.5;
    up.push(l, y, l + 63, y);
    I.push(...say(String(i + 1), l + 31, y - 7, 13, { al: "m", w: 1.5, c: i === 6 ? 1 : 0 }));
  }
  I.push({ c: 0, w: 2.4, p: [...up, 461, 304, 20, 304] });
  I.sort((p, q) => p.c - q.c);
  return { w: 480, h: 320, time: 3, items: I };
}

/** AWS: three layers, joined. */
function cloud(): Drawing {
  // three layers, joined
  const I: Stroke[] = [],
    cx = 150,
    S = 128,
    at = (u: number, v: number, b: number) => [cx + (u - v) * S, b + (u + v) * 44],
    quad = (u0: number, v0: number, u1: number, v1: number, b: number) => [
      ...at(u0, v0, b),
      ...at(u1, v0, b),
      ...at(u1, v1, b),
      ...at(u0, v1, b),
      ...at(u0, v0, b),
    ],
    T = 12,
    B = [14, 118, 222];
  B.forEach((b, n) => {
    const L = at(0, 1, b),
      F = at(1, 1, b),
      R = at(1, 0, b);
    I.push(
      { c: 0, w: 2.2, p: quad(0, 0, 1, 1, b) },
      { c: 0, w: 2.2, p: [...L, L[0], L[1] + T, F[0], F[1] + T, R[0], R[1] + T, ...R] },
      { c: 0, w: 2.2, p: [...F, F[0], F[1] + T] },
      ...shade([[...F, ...R, R[0], R[1] + T, F[0], F[1] + T, ...F]], 0, 90, 4, 1.5),
    );
    if (n === 0) {
      I.push(
        { c: 0, w: 1.6, p: quad(0.14, 0.14, 0.86, 0.86, b) },
        { c: 0, w: 1.6, p: [...at(0.14, 0.28, b), ...at(0.86, 0.28, b)] },
        { c: 0, w: 1.6, p: quad(0.24, 0.4, 0.5, 0.76, b) },
      );
      for (let i = 0; i < 3; i++) I.push({ c: 0, w: 1.6, p: [...at(0.58, 0.44 + i * 0.13, b), ...at(0.78, 0.44 + i * 0.13, b)] });
    }
    if (n === 1)
      for (let i = 0; i < 3; i++) {
        const v = 0.14 + i * 0.26;
        I.push(
          { c: 0, w: 1.6, p: quad(0.14, v, 0.86, v + 0.19, b) },
          { c: 0, w: 1.6, p: [...at(0.54, v + 0.1, b), ...at(0.78, v + 0.1, b)] },
        );
      }
    if (n === 2) {
      const e = (y: number, t0: number, t1: number) => {
          const p = [];
          for (let i = 0; i <= 32; i++) {
            const t = t0 + ((t1 - t0) * i) / 32;
            p.push(cx + Math.cos(t) * 48, y + Math.sin(t) * 16);
          }
          return p;
        },
        y = b + 22;
      I.push(
        { c: 0, w: 1.8, p: e(y, 0, 6.2832) },
        { c: 0, w: 1.6, p: e(y + 14, 0, Math.PI) },
        { c: 0, w: 1.8, p: e(y + 28, 0, Math.PI) },
        { c: 0, w: 1.8, p: [cx - 48, y, cx - 48, y + 28] },
        { c: 0, w: 1.8, p: [cx + 48, y, cx + 48, y + 28] },
      );
    }
    const y = b + 44 + T / 2;
    I.push(
      { c: 2, w: 1.2, p: [cx + S + 6, y, 306, y] },
      ...say(["frontend", "backend", "database"][n], 312, y + 5, 16, { w: 1.7 }),
    );
  });
  for (let i = 0; i < 2; i++) {
    const a = B[i] + 88 + T,
      b = B[i + 1] + (i ? 20 : 28);
    I.push({ c: 1, w: 4.5, p: [cx, a, cx, b] }, ring(cx, b, 3, 1, 5));
  }
  const dx = 432;
  I.push(
    { c: 1, w: 2, p: [dx - 10, B[0] + 8, dx, B[0] + 8, dx, 314, dx - 10, 314] },
    ...say("AWS", dx + 10, 170, 18, { c: 1, w: 2 }),
  );
  I.sort((p, q) => p.c - q.c);
  return { w: 496, h: 324, time: 3, items: I };
}

/** Email agent: read, sort, reply. */
function mail(): Drawing {
  // read, sort, reply
  const I: Stroke[] = [],
    ex = 16,
    ey = 108,
    w = 112,
    h = 76;
  I.push(
    { c: 0, w: 2.2, p: [ex, ey, ex + w, ey, ex + w, ey + h, ex, ey + h, ex, ey] },
    { c: 0, w: 2.2, p: [ex, ey, ex + w / 2, ey + 44, ex + w, ey] },
    { c: 0, w: 2.2, p: [ex + w + 10, ey + 38, 180, ey + 38] },
    tip(182, ey + 38, 0, 0),
    ...say("read", 156, ey + 26, 15, { al: "m", w: 1.6 }),
  );
  const cx = 234,
    cy = ey + 38;
  I.push(
    ring(cx, cy, 42, 0, 2.2),
    ring(cx, cy, 35, 0, 1.4),
    ring(cx - 12, cy - 5, 4, 0, 2.4),
    ring(cx + 12, cy - 5, 4, 0, 2.4),
    { c: 0, w: 2.4, p: [cx - 12, cy + 12, cx - 6, cy + 16, cx + 6, cy + 16, cx + 12, cy + 12] },
    ...say("sort", cx, cy - 56, 15, { al: "m", w: 1.6 }),
  );
  for (let i = 0; i < 4; i++) {
    const y = 24 + i * 66,
      hot = i === 2,
      c = hot ? 1 : 0,
      P = [376, y, 464, y, 464, y + 48, 376, y + 48, 376, y];
    I.push({ c, w: hot ? 4.5 : 2, p: bend(cx + 44, cy + (i - 1.5) * 9, 366, y + 24) }, { c, w: 2.2, p: P });
    if (hot) I.push(...shade([P], 1, 42, 5, 1.8));
    else for (let j = 0; j <= i; j++) I.push({ c: 0, w: 1.6, p: [388, y + 12 + j * 8, 452 - j * 14, y + 12 + j * 8] });
  }
  I.push(
    { c: 1, w: 3.4, p: [470, 180, 474, 180, 474, 298, 72, 298, 72, ey + h + 14] },
    tip(72, ey + h + 10, -Math.PI / 2, 1),
    ...say("reply", 240, 288, 15, { c: 1, al: "m", w: 1.7 }),
  );
  I.sort((p, q) => p.c - q.c);
  return { w: 480, h: 316, time: 2.8, items: I };
}

/** Quant platform: candles and one strategy. */
function quant(): Drawing {
  // candles and one strategy
  const I: Stroke[] = [],
    R = dice(2024),
    n = 27;
  I.push({ c: 0, w: 2.2, p: [18, 12, 18, 232, 446, 232] });
  for (let i = 1; i < 5; i++) I.push({ c: 2, w: 1, p: [18, 232 - i * 44, 446, 232 - i * 44] });
  let v = 78;
  const eq = [26, 206];
  let e = 30;
  for (let i = 0; i < n; i++) {
    const o = v,
      d = (R() - 0.43) * 34;
    v = Math.max(40, Math.min(172, v + d));
    const x = 32 + i * 15.4,
      y = (q: number) => 214 - q,
      hi = Math.max(o, v) + 4 + R() * 10,
      lo = Math.min(o, v) - 4 - R() * 10,
      t = y(Math.max(o, v)),
      b = Math.max(t + 3, y(Math.min(o, v))),
      P = [x - 4.5, t, x + 4.5, t, x + 4.5, b, x - 4.5, b, x - 4.5, t];
    I.push({ c: 0, w: 1.5, p: [x, y(hi), x, t] }, { c: 0, w: 1.5, p: [x, b, x, y(lo)] }, { c: 0, w: 1.7, p: P });
    if (v < o) I.push(...shade([P], 0, 42, 2.6, 1.5));
    e += 5.4 * (0.2 + R() * 1.5) - (i % 7 === 5 ? 9 : 0);
    eq.push(x + 6, 236 - e);
  }
  I.push({ c: 1, w: 4.5, p: eq });
  I.sort((p, q) => (p.c === q.c ? 0 : p.c === 2 ? -1 : q.c === 2 ? 1 : p.c - q.c));
  return { w: 460, h: 244, time: 2.6, items: I };
}

/** WhatsApp assistant: a question and an instant answer. */
function chat(): Drawing {
  // a question, an instant answer, the next message arriving
  const I: Stroke[] = [],
    words = (x: number, y: number, w: number, n: number, c: Ink) => {
      for (let i = 0; i < n; i++) {
        const p = [],
          L = i === n - 1 ? w * 0.62 : w;
        for (let t = 0; t <= L; t += 3)
          p.push(x + t, y + i * 17 + Math.sin(t * 0.36) * 2.6 * (Math.sin(t * 0.07 + i) > -0.75 ? 1 : 0));
        I.push({ c, w: 1.9, p });
      }
    },
    tail = (x: number, y: number, s: number, c: Ink) => I.push({ c, w: 2.2, p: [x, y, x - s * 12, y + 13, x + s * 12, y] });
  I.push({ c: 0, w: 2.2, p: rr(16, 14, 236, 66, 14) });
  tail(46, 80, 1, 0);
  words(34, 36, 196, 2, 0);
  const P = rr(176, 104, 268, 66, 14);
  I.push({ c: 1, w: 2.4, p: P }, ...shade([P], 1, 42, 9, 1.1));
  tail(412, 170, -1, 1);
  words(196, 128, 226, 2, 1);
  I.push({ c: 0, w: 2.2, p: rr(16, 188, 92, 42, 14) });
  for (let i = 0; i < 3; i++) I.push(ring(42 + i * 20, 209, 3, 0, 4));
  return { w: 460, h: 244, time: 2.4, items: I };
}

/** The logo as a technical drawing. */
function logoSheet(): Drawing {
  const k = 1.62,
    X = 74,
    Y = 22,
    x = (v: number) => X + v * k,
    y = (v: number) => Y + v * k,
    I: Stroke[] = [],
    g = (...p: number[]) => I.push({ c: 2, p, w: 1 });
  g(x(-18), y(10), x(236), y(10));
  g(x(-18), y(190), x(236), y(190));
  g(x(30), y(100), x(236), y(100));
  g(x(80), y(0), x(80), y(204));
  g(x(1), y(209.7), x(79.6), y(-11.4));
  for (const b of [
    [138, 50.25, 41.25 + 19.5],
    [159, 139.75, 50.25],
  ])
    I.push(ring(x(b[0]), y(b[1]), 50.25 * k, 2, 1));
  I.push(ring(x(138), y(60.25), 26.75 * k, 2, 1, 1.0935), ring(x(159), y(139.75), 26.75 * k, 2, 1, 1.0935));
  I.splice(5, 2, ring(x(138), y(60.25), 50.25 * k, 2, 1), ring(x(159), y(139.75), 50.25 * k, 2, 1));
  g(x(138) - 8, y(60.25), x(138) + 8, y(60.25));
  g(x(159) - 8, y(139.75), x(159) + 8, y(139.75));
  I.push(...logo(X, Y, k, 4.2, 1.8));
  const dx = x(236) + 12;
  I.push(
    ...arrow(dx, y(10), dx, y(100), 0),
    ...arrow(dx, y(100), dx, y(190), 0),
    ...say("n", dx + 14, y(55) + 7, 18, { w: 1.6 }),
    ...say("n", dx + 14, y(145) + 7, 18, { w: 1.6 }),
  );
  const ar = [];
  for (let t = 0; t <= 12; t++) {
    const a = -Math.PI / 2 + (0.3416 * t) / 12;
    ar.push(x(8) + Math.cos(a) * 74, y(190) + Math.sin(a) * 74);
  }
  g(x(8), y(190), x(8), y(130));
  I.push({ c: 0, p: ar, w: 1.4 }, ...say("19.6", 8, y(150), 17, { w: 1.5 }), ring(63, y(150) - 14, 2.6, 0, 1.4));
  return { w: 524, h: 366, time: 2.4, items: I };
}

/** An envelope with the logo as its stamp. */
function envelope(): Drawing {
  const I: Stroke[] = [],
    w = 520,
    h = 310;
  for (const i of [3, 9]) I.push({ c: 0, w: 2, p: [i, i, w - i, i, w - i, h - i, i, h - i, i, i] });
  for (let i = 0; i < 24; i++) {
    const a = 17 + i * 20.3;
    I.push({ c: (i % 2) as Ink, w: 1.6, p: [a, h - 15, a + 9, h - 28, a + 18, h - 28, a + 9, h - 15, a, h - 15] });
  }
  const sx = 404,
    sy = 26,
    sw = 92,
    sh = 102,
    e: number[] = [],
    sc = (ax: number, ay: number, bx: number, by: number, n: number) => {
      for (let i = 0; i < n; i++)
        for (let t = 0; t <= 6; t++) {
          const u = (i + t / 6) / n,
            q = Math.sin((t / 6) * Math.PI) * 4,
            dx = bx - ax,
            dy = by - ay,
            l = Math.hypot(dx, dy);
          e.push(ax + dx * u + (dy / l) * q, ay + dy * u - (dx / l) * q);
        }
    };
  sc(sx, sy, sx + sw, sy, 9);
  sc(sx + sw, sy, sx + sw, sy + sh, 10);
  sc(sx + sw, sy + sh, sx, sy + sh, 9);
  sc(sx, sy + sh, sx, sy, 10);
  I.push({ c: 0, p: e, w: 1.6 }, ...logo(sx + 12, sy + 20, 0.31, 2, 1.7));
  I.push(ring(340, 76, 42, 0, 1.6), ring(340, 76, 37, 0, 1.6), ...say("bigoninc", 340, 80, 11, { al: "m", w: 1.3 }));
  for (let i = 0; i < 5; i++) {
    const p = [];
    for (let t = 0; t <= 50; t++) p.push(150 + t * 2.9, 54 + i * 11 + Math.sin(t * 0.42) * 4);
    I.push({ c: 0, p, w: 1.5 });
  }
  const nm = big("Achim Biegon", 60, 212, 46, 0);
  I.push(...nm.items, { c: 1, w: 2.2, p: [60, 232, nm.x, 232] }, { c: 1, w: 2.2, p: [60, 250, nm.x - 90, 250] });
  I.sort((a, b) => a.c - b.c);
  return { w, h, time: 2.6, items: I };
}

/** A sheet title with a coral rule. */
function head(t: string, nar: boolean): Drawing {
  const a = big(t, 0, 66, 84, 0),
    w = nar ? 560 : 1000;
  return { w, h: 92, time: 1.6, items: [...a.items, { c: 1, w: 3, p: [0, 88, w, 88] }] };
}

/** A flower grown from the letters of a name. */
export function flower(name: string): Drawing {
  const h = hash(name.trim().toLowerCase()),
    b = (i: number, n: number) => (h >>> i) % n,
    p1 = 3 + b(0, 7),
    p2 = p1 * (2 + b(5, 2)) + (b(7, 2) ? 0 : p1),
    a1 = 0.14 + b(9, 8) * 0.022,
    a2 = 0.04 + b(13, 6) * 0.014,
    tw = (b(17, 9) - 4) * 0.026 + 0.012,
    hot = 5 + b(21, 5),
    I: Stroke[] = [];
  for (let r = 0; r < 36; r++) {
    const k = 0.1 + (0.9 * r) / 35,
      p = [];
    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * 6.28319,
        R = 104 * k * (1 + a1 * Math.cos(p1 * t) * k + a2 * Math.cos(p2 * t + 1.2) * k);
      p.push(230 + Math.cos(t + r * tw) * R, 148 + Math.sin(t + r * tw) * R);
    }
    I.push({ c: r % hot < 2 ? 1 : 0, p, w: 1.25 });
  }
  const plain = name.trim().normalize("NFD").replace(/[̀-ͯ]/g, "");
  I.push(...say(plain, 230, 340, 36, { script: true, al: "m", w: 1.8 }));
  I.sort((a, c) => a.c - c.c);
  return { w: 460, h: 360, time: 3.4, items: I };
}

export const drawings: Record<string, (narrow: boolean) => Drawing> = {
  name: nameplate,
  handle,
  hProjects: (n) => head("Projects", n),
  voice,
  cloud,
  mail,
  quant,
  chat,
  hAbout: (n) => head("About", n),
  logo: logoSheet,
  ...jobPictures,
  hSkills: (n) => head("Skills", n),
  ...skillPictures,
  hShelf: (n) => head("Shelf", n),
  ...shelf,
  hContact: (n) => head("Contact", n),
  post: envelope,
  guest: () => flower("bigoninc"),
};
