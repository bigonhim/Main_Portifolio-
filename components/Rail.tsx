"use client";

import { useEffect, useRef, useState } from "react";
import { person, sheets } from "@/content/site";
import { usePlotter } from "./PlotterProvider";

/** Where the sun stands for each sheet: its middle in pixels from the left, and how high on its arc (0 to 1). */
const SUN = [
  [56, 0],
  [72, 0.65],
  [104, 1],
  [206, 1],
  [222, 0.6],
  [234, 0],
];

/** The sheet being read: the last one whose top has passed the upper part of the screen. */
function useCurrentSheet() {
  const [current, setCurrent] = useState(sheets[0].id);
  useEffect(() => {
    const look = () => {
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const passed = sheets.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.4,
      );
      setCurrent((atEnd ? sheets : passed).at(-1)?.id ?? sheets[0].id);
    };
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);
  return current;
}

/** The fold-out menu of small screens. It closes on Escape, on a tap outside and when focus moves on. */
function useFoldOut() {
  const [open, setOpen] = useState(false);
  const rail = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const events = new AbortController();
    const leave = (e: Event) => {
      if (!rail.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("pointerdown", leave, { signal: events.signal });
    addEventListener("focusin", leave, { signal: events.signal });
    addEventListener("keydown", escape, { signal: events.signal });
    return () => events.abort();
  }, [open]);
  return { open, setOpen, rail, toggle };
}

export function Rail() {
  const { open, setOpen, rail, toggle } = useFoldOut();
  const current = useCurrentSheet();
  const { status, finished, skipOrRestart } = usePlotter();
  const [x, height] = SUN[sheets.findIndex(({ id }) => id === current)] ?? SUN[0];
  return (
    <header className={open ? "rail open" : "rail"} ref={rail}>
      <div className="dawn" aria-hidden="true">
        <i className="sky" />
        <i className="sun" style={{ "--x": `${x}px`, "--height": height } as React.CSSProperties} />
        <i className="land" />
      </div>
      <a
        className="brand"
        href="#cover"
        aria-label={`${person.name}, back to the top`}
        onClick={() => setOpen(false)}
      >
        <svg aria-hidden="true" viewBox="8 10 201.25 180">
          <path fill="#F2F4F0" d="M8 190L72 10H88L114.31 84H89.31L80 57.81L33 190ZM100.69 116H125.69L152 190H127Z" />
          <path
            fill="#FF8468"
            d="M74.57 89.5H138A26.75 29.25 0 0 0 138 31H101.3L93.84 10H138A50.25 50.25 0 0 1 176.43 92.62A50.25 50.25 0 0 1 159 190H157.84L150.37 169H159A26.75 29.25 0 0 0 159 110.5H67.1Z"
          />
        </svg>
        <span>
          <span className="name">{person.name}</span>
          <span className="handle">bigoninc</span>
        </span>
      </a>
      <button
        className="toggle"
        type="button"
        ref={toggle}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
        <i />
      </button>
      <nav className="menu" id="menu" aria-label="Sheets">
        {sheets.map(({ id, title }, i) => (
          <a key={id} href={`#${id}`} aria-current={id === current || undefined} onClick={() => setOpen(false)}>
            <span className="no">{i + 1}</span>
            {title}
          </a>
        ))}
      </nav>
      <div className="status">
        <p>{status}</p>
        <button type="button" onClick={skipOrRestart}>
          {finished ? "Draw it again" : "Skip the drawing"}
        </button>
      </div>
    </header>
  );
}
