// Paints the plotter itself: the rail across the paper, the carriage and its three pens.
import { MARK } from "./pen";
import type { Ink } from "./types";

export const INKS = ["#10302B", "#F0522F", "#9DB0A8"];

export interface Pose {
  width: number;
  height: number;
  /** Device pixels per CSS pixel. */
  d: number;
  narrow: boolean;
  /** Left and right edge of the paper. */
  x0: number;
  x1: number;
  pen: { x: number; y: number };
  ink: Ink;
  down: boolean;
}

export function paintMachine(g: CanvasRenderingContext2D, { width, height, d, narrow, x0, x1, pen: at, ink, down }: Pose) {
  const u = narrow ? 0.6 : 0.92,
    x = Math.max(x0, Math.min(x1, at.x)),
    y = Math.max(-30, Math.min(height + 40, at.y)),
    ry = y - 70 * u;
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, width, height);
  const box = (a: number, b: number, w: number, h: number, q: number, c: string | CanvasGradient) => {
      g.fillStyle = c;
      g.beginPath();
      g.roundRect(a, b, w, h, q);
      g.fill();
    },
    shadow = (o: number, b: number, y2: number) => {
      g.shadowColor = "rgba(8,28,24," + o + ")";
      g.shadowBlur = b * d;
      g.shadowOffsetX = 5 * u * d;
      g.shadowOffsetY = y2 * u * d;
    },
    plain = () => {
      g.shadowColor = "transparent";
    };
  const a = x0 - 14 * u,
    b = x1 + 14 * u;
  shadow(0.3, 12, 14);
  const bar = g.createLinearGradient(0, ry - 11 * u, 0, ry + 11 * u);
  bar.addColorStop(0, "#FFFFFF");
  bar.addColorStop(0.45, "#D9E0DC");
  bar.addColorStop(1, "#A9B7B1");
  box(a, ry - 11 * u, b - a, 22 * u, 3 * u, bar);
  plain();
  g.fillStyle = "#22453E";
  g.fillRect(a, ry + 1 * u, b - a, 4 * u);
  g.fillStyle = "#5E7A72";
  for (let i = a + 6; i < b; i += 9 * u) g.fillRect(i, ry + 1 * u, 2 * u, 4 * u);
  for (const q of [a - 8 * u, b - 20 * u]) {
    shadow(0.3, 8, 6);
    box(q, ry - 24 * u, 28 * u, 48 * u, 6 * u, "#1C4A42");
    plain();
    box(q + 9 * u, ry - 5 * u, 10 * u, 10 * u, 5 * u, "#0B2420");
  }
  const lift = down ? 0 : 6 * u,
    ax = x + 2 * u,
    slot = [x - 2 * u, x + 22 * u, x + 44 * u],
    o = ([0, 1, 2] as Ink[]).filter((i) => i !== ink);
  const pen = (c: Ink, sx: number, ty: number, live: boolean) => {
    g.lineCap = "round";
    const tx = live ? x : sx;
    if (live) {
      g.strokeStyle = "rgba(8,28,24,.2)";
      g.lineWidth = 10 * u;
      g.beginPath();
      g.moveTo(tx + 6 * u + lift, ty + 4 * u + lift);
      g.lineTo(tx + 22 * u, ry + 30 * u);
      g.stroke();
    }
    g.strokeStyle = "#263B37";
    g.lineWidth = 3 * u;
    g.beginPath();
    g.moveTo(tx, ty);
    g.lineTo(tx + (live ? 1.5 : 0) * u, ty - 9 * u);
    g.stroke();
    g.strokeStyle = "#E7ECE9";
    g.lineWidth = 10 * u;
    g.beginPath();
    g.moveTo(tx + (live ? 3 : 0) * u, ty - 17 * u);
    g.lineTo(live ? ax + 4 * u : sx, ry + 6 * u);
    g.stroke();
    g.strokeStyle = INKS[c];
    g.lineWidth = 10 * u;
    g.beginPath();
    g.moveTo(tx + (live ? 3 : 0) * u, ty - 17 * u);
    g.lineTo(tx + (live ? 4 : 0) * u, ty - 27 * u);
    g.stroke();
  };
  pen(o[0], slot[1], y - 28 * u, false);
  pen(o[1], slot[2], y - 28 * u, false);
  pen(ink, 0, y - lift, true);
  shadow(0.34, 14, 10);
  box(x - 24 * u, ry - 36 * u, 88 * u, 62 * u, 8 * u, "#FBFAF6");
  plain();
  box(x - 24 * u, ry + 12 * u, 88 * u, 14 * u, 5 * u, "#10302B");
  g.save();
  g.translate(x + 2 * u, ry - 30 * u);
  g.scale(0.19 * u, 0.19 * u);
  const mark = MARK.map((q) => new Path2D(q));
  g.fillStyle = "#10302B";
  g.fill(mark[0]);
  g.fillStyle = "#F0522F";
  g.fill(mark[1]);
  g.restore();
  g.fillStyle = down ? "#FF6F4E" : "#5E7A72";
  g.beginPath();
  g.arc(x + 54 * u, ry + 19 * u, 3 * u, 0, 7);
  g.fill();
}
