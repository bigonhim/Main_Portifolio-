"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { PlotName, Plotter, PlotterView } from "@/lib/plotter/plotter";

interface Controls extends PlotterView {
  /** Lets the pen start, once the way in has opened. */
  begin: () => void;
  skipOrRestart: () => void;
  growFlower: (name: string, canvas: HTMLCanvasElement) => void;
  /** Draws one picture again, taking this many seconds over it. */
  replay: (name: PlotName, seconds: number) => void;
  /** Lets the pen finish that picture at its usual speed. */
  hurryUp: (name: PlotName) => void;
}

const start: PlotterView = { status: "Pen ready", finished: false };
const PlotterContext = createContext<Controls>({
  ...start,
  begin() {},
  skipOrRestart() {},
  growFlower() {},
  replay() {},
  hurryUp() {},
});

export const usePlotter = () => useContext(PlotterContext);

/** Starts the pen plotter once the page is on screen, and shares what it is doing. */
export function PlotterProvider({ children }: { children: React.ReactNode }) {
  const plotter = useRef<Plotter>(null);
  const begun = useRef(false);
  const [view, setView] = useState(start);

  useEffect(() => {
    let left = false;
    // The drawings are the heaviest part of the site, so the words never wait for them.
    import("@/lib/plotter/plotter").then(({ Plotter }) => {
      const machine = document.querySelector<HTMLCanvasElement>("#machine");
      const paper = document.querySelector<HTMLElement>("#roll");
      if (left || !machine || !paper) return;
      plotter.current = new Plotter(machine, paper, setView);
      if (begun.current) plotter.current.begin();
    });
    return () => {
      left = true;
      plotter.current?.stop();
      plotter.current = null;
    };
  }, []);

  const begin = () => {
    begun.current = true;
    plotter.current?.begin();
  };
  const skipOrRestart = () => plotter.current?.skipOrRestart();
  const growFlower = (name: string, canvas: HTMLCanvasElement) => plotter.current?.grow(name, canvas);
  const replay = (name: PlotName, seconds: number) => plotter.current?.replay(name, seconds);
  const hurryUp = (name: PlotName) => plotter.current?.hurryUp(name);

  return (
    <PlotterContext value={{ ...view, begin, skipOrRestart, growFlower, replay, hurryUp }}>{children}</PlotterContext>
  );
}
