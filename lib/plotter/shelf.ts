// What stands on the shelf: books and film frames. Each canvas carries its own
// piece of board, so any number of them side by side make one long shelf.
import { arc, cover, dice, inside, ring, rr, say, shade, trim } from "./pen";
import type { Drawing, Ink, Stroke } from "./types";

/** How much board an item gets. Three books fill the same shelf as four frames. */
const W = 260;
const BOOK = (W * 4) / 3;
const H = 262;
/** The top of the board, where things stand. */
const FLOOR = 238;

const line = (c: Ink, w: number, ...p: number[]): Stroke => ({ c, w, p });
const box = (x: number, y: number, w: number, h: number) => [x, y, x + w, y, x + w, y + h, x, y + h, x, y];

/** The finished piece of shelf: one pen at a time, then the board. */
function shelved(items: Stroke[], time = 1.2, width = W): Drawing {
  const board: Stroke[] = [line(0, 2.4, 0, FLOOR, width, FLOOR), line(0, 1.6, width, FLOOR + 14, 0, FLOOR + 14)];
  for (let x = 4; x < width - 4; x += 8) board.push({ c: 0, fill: 1.2, p: [x, FLOOR + 13, x + 6, FLOOR + 1] });
  return { w: width, h: H, time, items: [...items].sort((a, b) => a.c - b.c).concat(board) };
}

/* Books */

/** A closed book standing up, its spine on the left and its pages showing on top. Phones show
 *  two books to a shelf, and the last one gets a whole shelf to itself. */
type Art = (x: number, y: number, w: number, h: number) => Stroke[];
const book = (width: number, height: number, art: Art, last?: boolean) => (phone: boolean) => {
  const x = ((phone ? W : BOOK) - width) / 2 - 4;
  const y = FLOOR - height;
  const spine = 15;
  const depth = 13;
  const items = [
    line(0, 2.4, ...box(x, y, width, height)),
    line(0, 1.6, x + spine, y, x + spine, FLOOR),
    line(0, 2, x, y, x + depth, y - depth, x + width + depth, y - depth, x + width, y),
    line(0, 2, x + width + depth, y - depth, x + width + depth, FLOOR - depth, x + width, FLOOR),
    ...shade([box(x, y, spine, height)], 0, 42, 4, 1.5),
  ];
  for (let i = 1; i < 4; i++) {
    const d = (depth * i) / 4;
    items.push(line(0, 1, x + d + 4, y - d, x + width + d, y - d, x + width + d, FLOOR - d - 4));
  }
  const board = phone ? (last ? W * 2 : W) : BOOK;
  return shelved([...items, ...art(x + spine, y, width - spine, height)], 1.2, board);
};

/** Twelve rules, ruled twelve times. */
const rules = book(140, 190, (x, y, w) => {
  const I = say("12", x + w / 2, y + 74, 60, { c: 1, al: "m", w: 5 });
  for (let i = 0; i < 12; i++) I.push(line(0, 1.7, x + 18, y + 96 + i * 7, x + w - (i % 3 === 2 ? 44 : 18), y + 96 + i * 7));
  return I;
});

/** A barred window with the sun coming up outside. */
const meaning = book(132, 176, (x, y, w) => {
  const pane = box(x + 22, y + 30, w - 44, 96);
  const sun = arc(x + w / 2, y + 104, 23, 23);
  const rays: Stroke[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = Math.PI + (Math.PI * i) / 8;
    const [c, s] = [Math.cos(t), Math.sin(t)];
    rays.push(line(1, 2, x + w / 2 + c * 30, y + 104 + s * 30, x + w / 2 + c * 74, y + 104 + s * 74));
  }
  const horizon = [x, y + 104, x + w, y + 104, x + w, y, x, y, x, y + 104];
  const light = [line(1, 2.2, ...sun), ...shade([sun], 1, -24, 3.2, 2), ...rays];
  const I = [
    ...trim(trim(light, horizon, "inside"), pane, "inside"),
    line(0, 1.8, x + 22, y + 104, x + w - 22, y + 104),
    line(0, 2.4, ...pane),
    line(0, 2.4, x + 14, y + 126, x + w - 14, y + 126, x + w - 14, y + 133, x + 14, y + 133, x + 14, y + 126),
  ];
  for (let i = 1; i < 4; i++) {
    const bar = x + 22 + ((w - 44) * i) / 4;
    I.push(line(0, 3.4, bar, y + 30, bar, y + 126));
  }
  return I;
});

/** Scales, one side heavier than the other. */
const crime = book(
  146,
  198,
  (x, y, w) => {
    const cx = x + w / 2;
    const top = y + 52;
    const I = [
      line(0, 2.6, cx, top - 14, cx, y + 158),
      line(0, 2.4, cx - 26, y + 166, cx - 18, y + 158, cx + 18, y + 158, cx + 26, y + 166, cx - 26, y + 166),
      ring(cx, top - 19, 5, 0, 2.2),
      line(0, 2.8, cx - 38, top + 12, cx + 38, top - 12),
    ];
    const pan = (px: number, py: number, c: Ink) => {
      const dish = [...arc(px, py + 40, 17, 12, 0, Math.PI), px + 17, py + 40];
      I.push(line(c, 1.6, px - 17, py + 40, px, py, px + 17, py + 40), line(c, 2.4, ...dish), ...shade([dish], c, 42, 3, 1.8));
    };
    pan(cx - 38, top + 12, 1);
    pan(cx + 38, top - 12, 0);
    return I;
  },
  true,
);

/* Films */

/** One frame cut from a reel, with the scene inside it. */
function frame(scene: (x: number, y: number, w: number, h: number) => Stroke[]): Drawing {
  const [x, y, w, h] = [44, 28, 172, FLOOR - 28];
  const edge = 22;
  const I = [line(0, 2.4, ...box(x, y, w, h)), line(0, 2, ...rr(x + edge, y + 9, w - edge * 2, h - 18, 5))];
  for (let i = 0; i < 9; i++) {
    for (const px of [x + 6, x + w - 16]) {
      const hole = rr(px, y + 8 + i * 22.3, 10, 14, 2.5);
      I.push(line(0, 1.5, ...hole), ...shade([hole], 0, 42, 2.6, 1.6));
    }
  }
  const window = rr(x + edge + 2, y + 11, w - edge * 2 - 4, h - 22, 4);
  const picture = trim(scene(x + edge, y + 9, w - edge * 2, h - 18), window, "inside");
  return { ...shelved([...I, ...picture], 1.4), scene: picture };
}

/** Stars, always the same ones. */
function stars(seed: number, n: number, x: number, y: number, w: number, h: number, clear: number[]): Stroke[] {
  const R = dice(seed);
  const I: Stroke[] = [];
  while (I.length < n) {
    const [sx, sy] = [x + 8 + R() * (w - 16), y + 8 + R() * (h - 16)];
    if (!inside(clear, sx, sy)) I.push(line(0, 2, sx, sy, sx + 1.6, sy));
  }
  return I;
}

/** A black hole with its bright ring, and one small ship. */
const interstellar = () =>
  frame((x, y, w, h) => {
    const cx = x + w / 2;
    const cy = y + h * 0.48;
    const hole = arc(cx, cy, 25, 25);
    const halo: Stroke[] = [];
    for (let i = 0; i < 7; i++) halo.push(line(1, 1.7, ...arc(cx, cy, 30 + i * 3.1, 30 + i * 3.1)));
    const front: Stroke[] = [];
    const back: Stroke[] = [];
    for (let i = 0; i < 8; i++) {
      const [rx, ry] = [34 + i * 5, 3.5 + i * 1.05];
      front.push(line(1, 1.8, ...arc(cx, cy + 3, rx, ry, 0, Math.PI)));
      back.push(line(1, 1.4, ...arc(cx, cy + 3, rx, ry, Math.PI, Math.PI * 2)));
    }
    const disk = [...arc(cx, cy + 3, 71, 12, 0, Math.PI), cx - 34, cy + 3, ...arc(cx, cy + 3, 33, 3, Math.PI, 0)];
    let I = trim([...halo, ...back], hole, "outside");
    I.push(line(0, 2, ...hole), ...shade([hole], 0, -24, 2.1, 2.2));
    I = cover(I, disk, front);
    const [sx, sy] = [cx + 24, y + h - 34];
    I.push(line(0, 1.8, ...arc(sx, sy, 8, 8)), line(0, 2.2, sx - 12, sy, sx + 12, sy), line(0, 1.4, ...arc(sx, sy, 3, 3)));
    return [...I, ...stars(7, 20, x, y, w, h, arc(cx, cy, 74, 60))];
  });

/** The silo cut open: a hundred floors down, one staircase. */
const silo = () =>
  frame((x, y, w, h) => {
    const cx = x + w / 2;
    const ground = y + 42;
    const r = 40;
    const I = [
      line(0, 2, x, ground, cx - r, ground),
      line(0, 2, cx + r, ground, x + w, ground),
      line(0, 2.2, cx - r, ground, cx - r, y + h),
      line(0, 2.2, cx + r, ground, cx + r, y + h),
      line(0, 2, ...arc(cx, ground, r, 8)),
      line(1, 2, ...arc(x + 24, y + 17, 7, 7)),
    ];
    const rock = [
      [x, ground, cx - r, ground, cx - r, y + h, x, y + h, x, ground],
      [cx + r, ground, x + w, ground, x + w, y + h, cx + r, y + h, cx + r, ground],
    ];
    I.push(...shade(rock, 0, 42, 6.5, 1.1));
    for (let i = 1; i < 7; i++) I.push(line(0, 1.5, ...arc(cx, ground + i * 23, r, 8, 0, Math.PI)));
    const stair: number[] = [];
    for (let i = 0; i <= 260; i++) {
      const t = (i / 260) * Math.PI * 2 * 5.6;
      stair.push(cx + Math.cos(t) * 13, ground + 2 + i * 0.56 + Math.sin(t) * 4);
    }
    I.push(line(0, 1.5, cx, ground - 2, cx, y + h), line(1, 3, ...stair));
    return I;
  });

/** Everyone connected, through one person. */
const social = () =>
  frame((x, y, w, h) => {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const people = [
      [-34, -66, 9],
      [12, -72, 7],
      [42, -42, 10],
      [-46, -22, 7],
      [46, 8, 7],
      [-38, 28, 10],
      [-44, 70, 7],
      [2, 72, 9],
      [40, 50, 9],
    ].map(([px, py, r]) => ({ x: cx + px, y: cy + py, r }));
    const me = { x: cx, y: cy - 4, r: 17 };
    const join = (a: typeof me, b: typeof me, c: Ink, width: number) => {
      const t = Math.atan2(b.y - a.y, b.x - a.x);
      const [dx, dy] = [Math.cos(t), Math.sin(t)];
      return line(c, width, a.x + dx * a.r, a.y + dy * a.r, b.x - dx * b.r, b.y - dy * b.r);
    };
    const I: Stroke[] = [];
    const friends = [
      [0, 1],
      [1, 2],
      [0, 3],
      [2, 4],
      [3, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [4, 8],
      [5, 7],
    ];
    friends.forEach(([a, b]) => I.push(join(people[a], people[b], 0, 1.4)));
    for (const person of people) {
      I.push(join(me, person, 1, 2.2));
      const face = arc(person.x, person.y, person.r, person.r);
      I.push(line(0, 2, ...face));
      if (person.r > 8) I.push(...shade([face], 0, 42, 3, 1.5));
    }
    const face = arc(me.x, me.y, me.r, me.r);
    I.push(line(1, 2.4, ...face), ...shade([face], 1, -24, 2.4, 2.2));
    return I;
  });

/** A very small ship on its way to another sun. */
const hailMary = () =>
  frame((x, y, w, h) => {
    const sun = arc(x + w + 4, y + 2, 52, 52);
    let I: Stroke[] = [line(1, 2.4, ...sun), ...shade([sun], 1, -24, 3.6, 2.2)];
    for (const r of [60, 68]) I.push(line(1, 1.3, ...arc(x + w + 4, y + 2, r, r)));
    // The ship, drawn upright and then turned toward the sun.
    const turn = 0.62;
    const place = (p: number[]) =>
      p.map((_, i) => {
        const j = i - (i % 2);
        const [px, py] = [p[j], p[j + 1]];
        return i % 2
          ? y + h * 0.56 + px * Math.sin(turn) + py * Math.cos(turn)
          : x + w * 0.44 + px * Math.cos(turn) - py * Math.sin(turn);
      });
    const hull = place([0, -50, 8, -38, 11, -22, 11, 26, -11, 26, -11, -22, -8, -38, 0, -50]);
    const tank = (s: number) => place([s * 13, 0, s * 18, -6, s * 23, 0, s * 23, 30, s * 13, 30, s * 13, 0]);
    const ship = [line(0, 2.2, ...hull), line(0, 1.6, ...place([-11, -22, 11, -22])), line(0, 1.6, ...place([-11, 4, 11, 4]))];
    ship.push(line(1, 2, ...place(arc(0, -8, 4.5, 4.5))), ...shade([place([0, 4, 11, 4, 11, 26, 0, 26, 0, 4])], 0, 42, 3, 1.5));
    for (const s of [-1, 1]) ship.push(line(0, 2, ...tank(s)), ...(s > 0 ? shade([tank(s)], 0, 42, 3, 1.5) : []));
    for (const s of [-12, 0, 12]) ship.push(line(0, 2, ...place([s - 4, 32, s - 6, 39, s + 6, 39, s + 4, 32])));
    for (const s of [-12, -4, 4, 12]) ship.push(line(1, 2.4, ...place([s, 45, s * 1.15, 74 - Math.abs(s)])));
    I = [...I, ...ship];
    return [...I, ...stars(23, 24, x, y, w, h, [x + 4, y + 190, x + w * 0.85, y + 60, x + w, y, x + w - 70, y, x + 4, y + 120])];
  });

export const shelf = { rules, meaning, crime, interstellar, silo, social, hailMary };
