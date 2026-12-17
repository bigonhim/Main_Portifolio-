// Runs the machine: sizes every drawing to its place on the page, then inks them one
// after another as they scroll into view, with the arm following the line.
import { drawings, flower } from "./drawings";
import { INKS, paintMachine } from "./machine";
import { portrait } from "./portrait";
import type { Drawing, Ink, Stroke } from "./types";

/** What the page needs to know about the machine. */
export interface PlotterView {
  status: string;
  /** Every drawing is on the paper. */
  finished: boolean;
}

const LABELS = {
  me: "Drawing Achim",
  name: "Writing the name",
  handle: "Signing it",
  hAbout: "Lettering sheet 2",
  logo: "Measuring the logo",
  colkitt: "Checking the servers",
  freelance: "Sending a paper plane",
  datani: "Opening the umbrella",
  hSkills: "Lettering sheet 3",
  languages: "Opening a bracket",
  frameworks: "Stacking blocks",
  clouds: "Plugging in the cloud",
  agents: "Waking an agent",
  design: "Pulling a curve",
  hProjects: "Lettering sheet 4",
  voice: "Listening to a speech",
  cloud: "Stacking the layers",
  mail: "Sorting the inbox",
  quant: "Testing a strategy",
  chat: "Answering a customer",
  hShelf: "Lettering sheet 5",
  rules: "Ruling twelve lines",
  meaning: "Letting the light in",
  crime: "Weighing the evidence",
  interstellar: "Bending some light",
  silo: "Digging the silo",
  social: "Connecting everyone",
  hailMary: "Leaving the solar system",
  hContact: "Lettering sheet 6",
  post: "Addressing the envelope",
  guest: "Growing a flower",
};
export type PlotName = keyof typeof LABELS;
/** The order the pen works in. */
const ORDER = Object.keys(LABELS) as PlotName[];

/** Drawings with a second layout: sheet titles for narrow paper, books for phones. */
const TITLES = ORDER.filter((name) => name.startsWith("h") && !["handle", "hailMary"].includes(name));
const BOOKS: PlotName[] = ["rules", "meaning", "crime"];

type Line = Stroke & { lengths: number[]; length: number };

interface Plot {
  name: PlotName;
  canvas: HTMLCanvasElement;
  w: number;
  h: number;
  time: number;
  lines: Line[];
  total: number;
  /** Next line to ink, and how much of it is done. */
  next: number;
  inked: number;
  /** Where the lines of the picture itself begin, after any frame around it. */
  scene: number;
  /** Drawing units per second while it is replayed to music, otherwise 0. */
  pace: number;
  /** Width on the page, and page pixels per drawing unit. */
  width: number;
  scale: number;
}

function measure(stroke: Stroke): Line {
  const { p } = stroke;
  const lengths = [0];
  for (let i = 2; i < p.length; i += 2) {
    lengths.push(lengths[lengths.length - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]));
  }
  return { ...stroke, lengths, length: lengths[lengths.length - 1] };
}

function prepare(name: PlotName, canvas: HTMLCanvasElement, drawing: Drawing): Plot {
  const picture = new Set(drawing.scene);
  const strokes = drawing.items.filter((s) => s.p.length >= 4);
  const ordered = [...strokes.filter((s) => !picture.has(s)), ...strokes.filter((s) => picture.has(s))];
  const scene = picture.size ? ordered.findIndex((s) => picture.has(s)) : 0;
  const lines = ordered.map(measure);
  const total = lines.reduce((sum, line) => sum + line.length, 0);
  const { w, h, time } = drawing;
  return { name, canvas, w, h, time, lines, total, next: 0, inked: 0, scene, pace: 0, width: 0, scale: 0 };
}

const isDone = (plot: Plot) => plot.next >= plot.lines.length;

/** The point a given distance along a line. */
function pointAt({ p, lengths }: Line, distance: number): [x: number, y: number] {
  let n = 1;
  while (n < lengths.length - 1 && lengths[n] < distance) n++;
  const t = Math.max(0, Math.min(1, (distance - lengths[n - 1]) / (lengths[n] - lengths[n - 1] || 1)));
  return [p[n * 2 - 2] + (p[n * 2] - p[n * 2 - 2]) * t, p[n * 2 - 1] + (p[n * 2 + 1] - p[n * 2 - 1]) * t];
}

/** An engraved line is a ribbon: walk down one side of it and back up the other. */
function inkRibbon(g: CanvasRenderingContext2D, line: Line, from: number, to: number) {
  const { p, lengths } = line;
  const ws = line.ws!;
  const last = lengths.length - 1;
  let a = 0;
  while (a < last && lengths[a + 1] <= from) a++;
  let b = a + 1;
  while (b < last && lengths[b] < to) b++;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  for (let i = a; i <= b; i++) {
    const [x, y] =
      i === a ? pointAt(line, from) : i === b ? pointAt(line, Math.min(to + 0.4, line.length)) : [p[i * 2], p[i * 2 + 1]];
    const j = Math.max(1, i);
    const dx = p[j * 2] - p[j * 2 - 2];
    const dy = p[j * 2 + 1] - p[j * 2 - 1];
    const half = ws[i] / 2 / (Math.hypot(dx, dy) || 1);
    left.push([x - dy * half, y + dx * half]);
    right.push([x + dy * half, y - dx * half]);
  }
  g.fillStyle = INKS[line.c];
  g.beginPath();
  [...left, ...right.reverse()].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.fill();
}

function ink(g: CanvasRenderingContext2D, plot: Plot, line: Line, from: number, to: number) {
  if (line.ws) return inkRibbon(g, line, from, to);
  const { p, lengths } = line;
  g.strokeStyle = INKS[line.c];
  g.lineWidth = line.fill
    ? line.fill * (plot.scale < 0.6 ? 1.4 : 1)
    : Math.max(line.w ?? 2, (line.solid ? 0.3 : 1.15) / plot.scale);
  g.beginPath();
  g.moveTo(...pointAt(line, from));
  for (let i = 1; i < lengths.length && lengths[i] < to; i++) if (lengths[i] > from) g.lineTo(p[i * 2], p[i * 2 + 1]);
  g.lineTo(...pointAt(line, Math.min(to, line.length)));
  g.stroke();
  if (line.solid && to >= line.length - 1e-6) {
    g.fillStyle = INKS[line.c];
    g.beginPath();
    for (const shape of line.solid) {
      g.moveTo(shape[0], shape[1]);
      for (let i = 2; i < shape.length; i += 2) g.lineTo(shape[i], shape[i + 1]);
    }
    g.fill("evenodd");
  }
}

export class Plotter {
  private plots = new Map<PlotName, Plot>();
  private pen = { x: 400, y: 88 };
  private color: Ink = 0;
  private down = false;
  private narrow?: boolean;
  private phone = matchMedia("(max-width: 640px)"); // where the shelves in globals.css go to two columns
  private small?: boolean;
  private width = 0;
  private height = 0;
  private density = 1;
  private view = "";
  private still = matchMedia("(prefers-reduced-motion: reduce)");
  private cleanup = new AbortController();
  private observer = new ResizeObserver(() => this.fit());
  private frame = 0;
  private canvases = new Map<PlotName, HTMLCanvasElement>();
  /** Drawings still to be worked out, one at a time so that nothing else on the page stutters. */
  private waiting: PlotName[] = [];
  private timer = 0;
  private hurry = false;
  /** The drawing being replayed, which goes ahead of the others. */
  private encore?: PlotName;

  constructor(
    private machine: HTMLCanvasElement,
    private paper: HTMLElement,
    private onChange: (view: PlotterView) => void,
  ) {
    paper
      .querySelectorAll<HTMLCanvasElement>("canvas[data-plot]")
      .forEach((c) => this.canvases.set(c.dataset.plot as PlotName, c));
    const { signal } = this.cleanup;
    this.still.addEventListener("change", () => this.fit(), { signal });
    addEventListener("resize", () => this.fit(), { signal });
    this.observer.observe(paper);
    this.waiting = ORDER.filter((name) => this.canvases.has(name));
    this.fit();
    const next = () => {
      const name = this.waiting.shift();
      if (!name) return;
      this.prepare(name);
      this.timer = window.setTimeout(next, 24);
    };
    next();
  }

  /** Puts the pen to work. Until then the paper waits with its faint guides. */
  begin() {
    if (this.frame) return;
    let last = performance.now();
    const loop = (now: number) => {
      this.frame = requestAnimationFrame(loop);
      const passed = Math.min(50, now - last);
      if (passed < 6) return;
      last = now;
      this.tick(passed);
    };
    this.frame = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    clearTimeout(this.timer);
    this.observer.disconnect();
    this.cleanup.abort();
  }

  /** Ink everything at once, or clear the paper and start again. */
  skipOrRestart() {
    if (!this.finished()) {
      this.hurry = this.waiting.length > 0;
      return this.finish();
    }
    this.hurry = false;
    for (const plot of this.plots.values()) {
      plot.next = plot.inked = 0;
      this.show(plot);
    }
    this.down = false;
    scrollTo({ top: 0 });
    if (this.still.matches) this.finish();
  }

  /** Grow a flower from this name on a new canvas. */
  grow(name: string, canvas: HTMLCanvasElement) {
    this.canvases.set("guest", canvas);
    this.plots.set("guest", prepare("guest", canvas, flower(name)));
    this.down = false;
    this.fit();
  }

  /** Draws a finished picture again, slowly enough to last this many seconds. Any frame around it stays. */
  replay(name: PlotName, seconds: number) {
    const plot = this.plots.get(name);
    if (!plot || this.still.matches) return;
    let work = 0;
    plot.lines.slice(plot.scene).forEach(({ p, length }, i, all) => {
      const before = all[i - 1]?.p ?? p;
      // The pen travels three times as fast between lines as on them.
      work += length + Math.hypot(p[0] - before[before.length - 2], p[1] - before[before.length - 1]) / 3;
    });
    plot.next = plot.scene;
    plot.inked = 0;
    plot.pace = work / seconds;
    this.encore = name;
    this.down = false;
    this.show(plot);
  }

  /** Back to the usual speed for a drawing that was being replayed. */
  hurryUp(name: PlotName) {
    const plot = this.plots.get(name);
    if (plot) plot.pace = 0;
  }

  private finished() {
    return !this.waiting.length && [...this.plots.values()].every(isDone);
  }

  private finish(only?: Plot) {
    for (const plot of only ? [only] : this.plots.values()) {
      if (isDone(plot)) continue;
      plot.next = plot.lines.length;
      plot.inked = 0;
      this.show(plot);
    }
    this.down = false;
  }

  /** Works out one drawing and puts its guide on the paper. */
  private prepare(name: PlotName) {
    const canvas = this.canvases.get(name)!;
    const compact = BOOKS.includes(name) ? this.small : this.narrow;
    const plot = prepare(name, canvas, name === "me" ? portrait() : drawings[name](!!compact));
    this.plots.set(name, plot);
    canvas.style.aspectRatio = `${plot.w} / ${plot.h}`;
    this.size(plot);
    if (this.hurry || this.still.matches) this.finish(plot);
  }

  /** Matches a drawing to the width of its column. */
  private size(plot: Plot, anyway = false) {
    const { canvas } = plot;
    const column = canvas.offsetWidth;
    if (!column || (column === plot.width && !anyway)) return;
    plot.width = column;
    plot.scale = column / plot.w;
    canvas.width = Math.round(column * this.density);
    canvas.height = Math.round(plot.h * plot.scale * this.density);
    this.show(plot);
  }

  /** Sizes every drawing to its column. */
  private fit() {
    const { offsetWidth: width, offsetHeight: height } = this.machine;
    if (!width || !height) return;
    const density = Math.min(2, devicePixelRatio || 1);
    const sharper = density !== this.density;
    if (sharper || this.width !== width || this.height !== height) {
      this.machine.width = width * density;
      this.machine.height = height * density;
      Object.assign(this, { width, height, density });
    }
    const narrow = this.paper.offsetWidth < 820;
    const small = this.phone.matches;
    const redraw = [...(narrow !== this.narrow ? TITLES : []), ...(small !== this.small ? BOOKS : [])];
    Object.assign(this, { narrow, small });

    for (const [name, plot] of this.plots) {
      if (redraw.includes(name)) {
        const wasDone = isDone(plot);
        this.prepare(name);
        if (wasDone) this.finish(this.plots.get(name));
      } else this.size(plot, sharper);
    }
    if (this.still.matches) this.finish();
  }

  private context(plot: Plot) {
    const g = plot.canvas.getContext("2d")!;
    const k = this.density * plot.scale;
    g.setTransform(k, 0, 0, k, 0, 0);
    g.lineCap = g.lineJoin = "round";
    return g;
  }

  /** Redraws a plot as far as it has got, over a faint guide of what is coming. */
  private show(plot: Plot) {
    if (!plot.scale) return;
    const g = this.context(plot);
    g.clearRect(0, 0, plot.w, plot.h);
    if (!isDone(plot)) {
      g.strokeStyle = "#D3DAD4";
      g.lineWidth = 1 / plot.scale;
      g.beginPath();
      for (const { p, fill } of plot.lines) {
        if (fill) continue;
        g.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
      }
      g.stroke();
    }
    for (let i = 0; i < plot.next; i++) ink(g, plot, plot.lines[i], 0, plot.lines[i].length);
    if (!isDone(plot) && plot.inked) ink(g, plot, plot.lines[plot.next], 0, plot.inked);
  }

  private tick(passed: number) {
    const machine = this.machine.getBoundingClientRect();
    if (!machine.width || !this.width) return;

    let job: Plot | undefined;
    let x = 0;
    let y = 0;
    const encore = this.encore && this.plots.get(this.encore);
    if (encore && isDone(encore)) {
      encore.pace = 0;
      this.encore = undefined;
    }
    for (const name of this.encore ? [this.encore, ...ORDER] : ORDER) {
      const plot = this.plots.get(name);
      if (plot && !plot.canvas.isConnected) {
        this.plots.delete(name);
        this.canvases.delete(name);
        this.down = false;
      }
      if (!plot?.scale || !plot.canvas.isConnected || isDone(plot)) continue;
      const box = plot.canvas.getBoundingClientRect();
      const top = box.top - machine.top;
      if (top + box.height < -10)
        this.finish(plot); // scrolled past: do not make anyone wait
      else if (!job && top < this.height * 0.8) {
        job = plot;
        x = box.left - machine.left;
        y = top;
      }
    }

    if (job && !this.still.matches) this.draw(job, x, y, passed);
    else this.park(passed);
    this.report(job);

    const paper = this.paper.getBoundingClientRect();
    paintMachine(this.machine.getContext("2d")!, {
      width: this.width,
      height: this.height,
      d: this.density,
      narrow: !!this.narrow,
      x0: paper.left - machine.left,
      x1: paper.right - machine.left,
      pen: this.pen,
      ink: this.color,
      down: this.down,
    });
  }

  /** Moves the pen for one frame, inking as it goes. */
  private draw(plot: Plot, left: number, top: number, passed: number) {
    const g = this.context(plot);
    const { pen } = this;
    const speed = plot.pace ? plot.pace * plot.scale : Math.max(820, (plot.total * plot.scale) / plot.time);
    let travel = (speed * passed) / 1000;
    for (let guard = 0; travel > 1e-3 && !isDone(plot) && guard < 4000; guard++) {
      const line = plot.lines[plot.next];
      if (!this.down) {
        const x = left + line.p[0] * plot.scale;
        const y = top + line.p[1] * plot.scale;
        const dx = x - pen.x;
        const dy = y - pen.y;
        const distance = Math.hypot(dx, dy);
        const reach = travel * 3 + 14;
        if (distance > reach) {
          pen.x += (dx / distance) * reach;
          pen.y += (dy / distance) * reach;
          return;
        }
        pen.x = x;
        pen.y = y;
        travel -= distance / 3;
        this.down = true;
        this.color = line.c;
        continue;
      }
      const to = Math.min(line.length, plot.inked + travel / plot.scale);
      ink(g, plot, line, plot.inked, to);
      travel -= (to - plot.inked) * plot.scale;
      plot.inked = to;
      const [x, y] = pointAt(line, to);
      pen.x = left + x * plot.scale;
      pen.y = top + y * plot.scale;
      if (to >= line.length - 1e-6) {
        this.down = false;
        plot.next++;
        plot.inked = 0;
      }
    }
    // The last stroke wipes the guide away.
    if (isDone(plot)) this.show(plot);
  }

  /** Glides to the top right corner, clear of the text. */
  private park(passed: number) {
    const ease = this.still.matches ? 1 : 1 - Math.exp(-passed / 320);
    const x = this.width - (this.narrow ? 70 : 104);
    const y = innerWidth <= 1000 ? 74 : this.narrow ? 62 : 88;
    this.down = false;
    this.pen.x += (x - this.pen.x) * ease;
    this.pen.y += (y - this.pen.y) * ease;
  }

  private report(job?: Plot) {
    const finished = this.finished();
    const view: PlotterView = {
      status: job ? LABELS[job.name] : finished ? "All inked." : "Sheet inked. Scroll for the next one.",
      finished,
    };
    const key = JSON.stringify(view);
    if (key === this.view) return;
    this.view = key;
    this.onChange(view);
  }
}
