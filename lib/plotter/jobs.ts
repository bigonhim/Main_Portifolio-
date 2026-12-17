// A picture for each job.
import { arc, cover, dice, inside, ring, rr, shade, tip, trim } from "./pen";
import type { Drawing, Ink, Stroke } from "./types";

const line = (c: Ink, w: number, ...p: number[]): Stroke => ({ c, w, p });
const picture = (items: Stroke[]): Drawing => ({
  w: 280,
  h: 180,
  time: 1.4,
  items: [...items].sort((a, b) => a.c - b.c),
});

/** A server in good health, its pulse running up into the cloud. */
function colkitt(): Drawing {
  const side = [112, 34, 144, 18, 144, 150, 112, 166, 112, 34];
  const I = [
    line(0, 2.4, 22, 34, 112, 34, 112, 166, 22, 166, 22, 34),
    line(0, 2.4, 22, 34, 54, 18, 144, 18, 112, 34),
    line(0, 2.4, 144, 18, 144, 150, 112, 166),
    ...shade([side], 0, 42, 3.6, 1.5),
    line(0, 2, 4, 166, 22, 166),
    line(0, 2, 112, 166, 270, 166),
  ];
  for (let i = 0; i < 4; i++) {
    const y = 42 + i * 30.5;
    const c: Ink = i === 1 ? 1 : 0;
    const unit = rr(30, y, 74, 23, 3);
    I.push(line(c, 2, ...unit), ring(41, y + 11.5, 3.4, c, 2));
    if (c) I.push(...shade([rr(52, y + 5, 45, 13, 2)], 1, -24, 3, 1.9));
    else for (const s of [0, 1, 2]) I.push(line(0, 1.6, 54, y + 6.5 + s * 5, 96, y + 6.5 + s * 5));
  }
  const cloud = [
    ...arc(194, 58, 16, 16, Math.PI / 2, Math.PI * 1.45),
    ...arc(217, 42, 22, 22, Math.PI * 1.05, Math.PI * 1.8),
    ...arc(246, 54, 20, 20, Math.PI * 1.4, Math.PI * 2.5),
    194,
    74,
  ];
  I.push(line(0, 2.4, ...cloud), ...shade([[...cloud, ...cloud.slice(0, 2)]], 0, -24, 5.4, 1.1));
  I.push(line(1, 3.2, 144, 118, 160, 118, 168, 94, 180, 146, 190, 106, 196, 118, 222, 118, 222, 84), tip(222, 82, -Math.PI / 2, 1));
  return picture(I);
}

/** A laptop sending a paper plane on its way. */
function freelance(): Drawing {
  const I = [
    line(0, 2.4, ...rr(30, 50, 140, 94, 7)),
    line(0, 1.8, ...rr(38, 58, 124, 78, 3)),
    line(0, 2.4, 12, 160, 30, 144, 170, 144, 188, 160, 12, 160),
    line(0, 2.4, 12, 160, 17, 167, 183, 167, 188, 160),
    ...shade([[12, 160, 30, 144, 170, 144, 188, 160, 12, 160]], 0, 0, 3.4, 1.3),
    line(0, 2, 188, 167, 270, 167),
    line(0, 2.4, 50, 72, 84, 72),
    line(1, 3, 62, 86, 118, 86),
    line(0, 2.4, 62, 100, 100, 100),
    line(1, 3, 74, 114, 134, 114),
    line(0, 2.4, 50, 126, 66, 126),
  ];
  const [nose, left, fold, right] = [
    [268, 16],
    [196, 36],
    [221, 49],
    [242, 74],
  ];
  const wing = [...nose, ...fold, ...right, ...nose];
  I.push(
    line(1, 2.6, ...nose, ...left, ...fold, ...nose),
    line(1, 2.6, ...wing),
    ...shade([wing], 1, 60, 3, 1.9),
    line(1, 2.4, ...fold, 223, 70, 231, 61),
  );
  // Its trail, in dashes.
  const trail = (t: number) => {
    const u = 1 - t;
    const at = (a: number, b: number, c: number, d: number) =>
      u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
    return [at(178, 262, 262, 214), at(118, 146, 100, 72)];
  };
  for (let i = 0; i < 9; i++) I.push(line(0, 2, ...trail(i / 9), ...trail((i + 0.28) / 9), ...trail((i + 0.56) / 9)));
  return picture(I);
}

/** An umbrella for the insurer, with a pencil for its handle. */
function datani(): Drawing {
  const [cx, top, brim] = [140, 24, 92];
  const tall = brim - top;
  /** One rib, from the top of the canopy down to the brim. */
  const rib = (reach: number) => {
    const p = [];
    for (let i = 0; i <= 20; i++) {
      const t = (i / 20) * (Math.PI / 2);
      p.push(cx + Math.sin(t) * reach, brim - Math.cos(t) * tall);
    }
    return p;
  };
  const back = (p: number[]) => p.flatMap((_, i) => (i % 2 ? [] : [p[p.length - 2 - i], p[p.length - 1 - i]]));
  const scallop = (x: number) => arc(x, brim, 22, 9, Math.PI * 2, Math.PI);
  const ribs = [-88, -44, 0, 44, 88].map(rib);
  const panels = [0, 1, 2, 3].map((i) => [...ribs[i], ...back(scallop(cx - 66 + i * 44)), ...back(ribs[i + 1])]);

  const pencil = [cx - 7, 80, cx + 7, 80, cx + 7, 146, cx, 166, cx - 7, 146, cx - 7, 80];
  let I = [
    line(0, 2.4, cx - 7, 80, cx - 7, 146, cx, 166, cx + 7, 146, cx + 7, 80),
    line(0, 1.6, cx - 2.4, 80, cx - 2.4, 144),
    line(0, 1.6, cx + 2.4, 80, cx + 2.4, 144),
    line(0, 1.8, cx - 7, 146, cx - 2.4, 143, cx + 2.4, 143, cx + 7, 146),
    line(0, 3, cx - 1.6, 161, cx, 165, cx + 1.6, 161),
  ];
  const front = panels.flatMap((panel, i) => [
    line(i % 2 ? 0 : 1, 2.4, ...panel),
    ...(i % 2 ? shade([panel], 0, 42, 6.2, 1.1) : shade([panel], 1, -24, 3.1, 1.9)),
  ]);
  for (const panel of panels) I = trim(I, panel, "outside");
  I = cover(I, [cx, 0, cx, 0], front);
  I.push(line(0, 3, cx, top, cx, top - 10));

  // What the pencil has drawn so far.
  const wave = [];
  for (let x = 34; x <= cx; x += 2) wave.push(x, 167 - Math.abs(Math.sin(((cx - x) / 106) * Math.PI * 3)) * 13);
  I.push(...trim([line(1, 3, ...wave)], pencil, "outside"));

  // Rain everywhere but underneath.
  const dry = [...ribs[0].slice(-2), 46, 180, 234, 180, ...ribs[4].slice(-2), ...back(ribs[4]), ...ribs[0]];
  const R = dice(11);
  for (let row = 0; row < 8; row++) {
    for (let x = 8 + (row % 2) * 15; x < 276; x += 30) {
      const [rx, ry] = [x + R() * 8, 4 + row * 20 + R() * 8];
      const drop = [rx, ry, rx - 4, ry + 11];
      const near = [...drop, rx - 6, ry + 17, rx + 2, ry - 6, rx + 8, ry + 4, rx - 10, ry + 4];
      if (!near.some((_, i) => i % 2 === 0 && inside(dry, near[i], near[i + 1]))) I.push(line(0, 1.6, ...drop));
    }
  }
  return picture(I);
}

export const jobPictures = { colkitt, freelance, datani };
