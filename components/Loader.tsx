"use client";

import { useEffect, useRef, useState } from "react";
import { usePlotter } from "./PlotterProvider";

const LEFT = "M8 190L72 10H88L114.31 84H89.31L80 57.81L33 190Z";
const FOOT = "M100.69 116H125.69L152 190H127Z";
const RIGHT =
  "M74.57 89.5H138A26.75 29.25 0 0 0 138 31H101.3L93.84 10H138A50.25 50.25 0 0 1 176.43 92.62A50.25 50.25 0 0 1 159 190H157.84L150.37 169H159A26.75 29.25 0 0 0 159 110.5H67.1Z";

/**
 * The way in: three pens trace the logo, the ink runs, and the dark screen folds back
 * into the rail with the logo landing in its place. The drawing itself is CSS, so it
 * starts before any script has loaded; this component only opens the curtain.
 */
export function Loader() {
  const { begin } = usePlotter();
  const screen = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const events = new AbortController();
    let opened = false;

    const open = async () => {
      if (opened) return;
      opened = true;
      events.abort();
      const rail = document.querySelector(".rail")?.getBoundingClientRect();
      const place = document.querySelector(".brand svg")?.getBoundingClientRect();
      const mark = el.querySelector("svg")!;
      const from = mark.getBoundingClientRect();
      // Nothing to open for visitors who prefer less motion: the screen was never shown.
      if (rail && place && from.width) {
        const move: KeyframeAnimationOptions = { duration: 900, easing: "cubic-bezier(.7,0,.25,1)", fill: "forwards" };
        el.classList.add("opening-up");
        mark.animate(
          {
            transform: `translate(${place.left - from.left}px, ${place.top - from.top}px) scale(${place.width / from.width})`,
          },
          move,
        );
        const curtain = el.animate(
          {
            clipPath: ["inset(0 0 0 0)", `inset(0 ${innerWidth - rail.right}px ${innerHeight - rail.bottom}px 0)`],
          },
          move,
        );
        await curtain.finished;
        begin();
        await el.animate({ opacity: [1, 0] }, { duration: 260, fill: "forwards" }).finished;
      } else begin();
      setGone(true);
    };

    // Anyone in a hurry can go straight in.
    for (const type of ["pointerdown", "keydown", "wheel", "touchmove"]) {
      addEventListener(type, open, { signal: events.signal, passive: true });
    }
    const drawing = el.getAnimations({ subtree: true }).filter((a) => (a as CSSAnimation).animationName !== "loader-timeout");
    Promise.all(drawing.map((a) => a.finished)).then(
      () => {
        if (!events.signal.aborted) open();
      },
      () => {}, // the drawing was cut short because someone went straight in
    );
    return () => events.abort();
    // The way in happens once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  return (
    <div className="loader" ref={screen} aria-hidden="true">
      <svg viewBox="8 10 201.25 180">
        <defs>
          <mask id="ink-a" maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="200">
            <path className="run a" pathLength={1} d="M16 204L80 22L148 204" />
          </mask>
          <mask id="ink-b" maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="200">
            <path className="run b" pathLength={1} d="M40 100H138A39.5 39.5 0 0 0 138 21H80" />
            <path className="run b" pathLength={1} d="M60 100H159A39.5 39.5 0 0 1 159 179H140" />
          </mask>
        </defs>
        <g className="guides">
          <path pathLength={1} d="M-1400 10H1600" />
          <path pathLength={1} d="M1600 100H-1400" />
          <path pathLength={1} d="M-1400 190H1600" />
          <path pathLength={1} d="M-348 1191L436 -1013" />
          <path pathLength={1} d="M508 1191L-276 -1013" />
          <circle pathLength={1} cx="138" cy="60.25" r="50.25" />
          <circle pathLength={1} cx="159" cy="139.75" r="50.25" />
        </g>
        <path mask="url(#ink-a)" fill="#F2F4F0" d={LEFT + FOOT} />
        <path mask="url(#ink-b)" fill="#FF8468" d={RIGHT} />
        <g className="trace">
          {[LEFT, FOOT, RIGHT].map((d, i) => (
            <path key={d} className={i === 2 ? "hot" : undefined} pathLength={1} d={d} />
          ))}
        </g>
        <g className="nibs">
          {[LEFT, FOOT, RIGHT].map((d, i) => (
            <circle key={d} className={i === 2 ? "hot" : undefined} r="3.4" style={{ offsetPath: `path("${d}")` }} />
          ))}
        </g>
      </svg>
      <p>
        {[..."bigoninc"].map((letter, i) => (
          <span key={i} style={{ animationDelay: `${1.15 + i * 0.045}s` }}>
            {letter}
          </span>
        ))}
      </p>
    </div>
  );
}
