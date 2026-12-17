/** 0 is green-black, 1 is coral, 2 is the pale pen for guides. */
export type Ink = 0 | 1 | 2;

export interface Stroke {
  c: Ink;
  /** Points as x, y, x, y… */
  p: number[];
  /** Line width. */
  w?: number;
  /** A width for every point, for engraved lines that swell and thin. */
  ws?: number[];
  /** Hatching: drawn at this width, and left out of the faint guide underneath. */
  fill?: number;
  /** Shapes to flood with ink once the outline is done. */
  solid?: number[][];
}

export interface Drawing {
  w: number;
  h: number;
  /** Seconds the pen takes. */
  time: number;
  items: Stroke[];
  /** The strokes to draw again when the picture is replayed. Without it, all of them. */
  scene?: Stroke[];
}

export interface SayOptions {
  c?: Ink;
  w?: number;
  /** m centres the text on x, r ends it there. */
  al?: "m" | "r";
  script?: boolean;
}
