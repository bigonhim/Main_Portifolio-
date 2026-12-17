import type { PlotName } from "@/lib/plotter/plotter";

/** Width and height of each drawing, so the page holds its place before the pen starts. */
const SIZES: Record<PlotName, [number, number]> = {
  me: [722, 808],
  name: [537, 328],
  handle: [537, 50],
  hProjects: [1000, 92],
  voice: [480, 320],
  cloud: [496, 324],
  mail: [480, 316],
  quant: [460, 244],
  chat: [460, 244],
  hAbout: [1000, 92],
  logo: [524, 366],
  colkitt: [280, 180],
  freelance: [280, 180],
  datani: [280, 180],
  hSkills: [1000, 92],
  languages: [180, 116],
  frameworks: [180, 116],
  clouds: [180, 116],
  agents: [180, 116],
  design: [180, 116],
  hShelf: [1000, 92],
  rules: [347, 262],
  meaning: [347, 262],
  crime: [347, 262],
  interstellar: [260, 262],
  silo: [260, 262],
  social: [260, 262],
  hailMary: [260, 262],
  hContact: [1000, 92],
  post: [520, 310],
  guest: [460, 360],
};

interface Props {
  name: PlotName;
  /** Describes the drawing. Without it the drawing is decoration. */
  label?: string;
  ref?: React.Ref<HTMLCanvasElement>;
}

/** A place on the paper for the plotter to draw in. */
export function Plot({ name, label, ref }: Props) {
  const [w, h] = SIZES[name];
  const meaning = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return <canvas ref={ref} data-plot={name} style={{ aspectRatio: `${w} / ${h}` }} {...meaning} />;
}
