"use client";

import { useRef, useState } from "react";
import type { Music } from "@/content/site";
import type { PlotName } from "@/lib/plotter/plotter";
import { usePlotter } from "./PlotterProvider";

/** As long as the preview, so the picture is finished while the music still plays. */
const SECONDS = 30;

/** Plays a piece of music while the pen draws the picture again. Nothing loads until it is pressed. */
export function Play({ music, plot, title }: { music: Music; plot: PlotName; title: string }) {
  const { replay, hurryUp } = usePlotter();
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [credit, setCredit] = useState(false);

  const stop = () => {
    audio.current?.pause();
    hurryUp(plot);
    setPlaying(false);
  };
  const start = () => {
    const sound = audio.current;
    if (!sound) return;
    if (sound.error) sound.load();
    sound.currentTime = 0;
    // Pressing stop before the sound arrives also lands here, and has nothing left to stop.
    sound.play().catch(() => {});
    replay(plot, SECONDS);
    setPlaying(true);
    setCredit(true);
  };

  const words = playing ? "Stop the music" : "Play the music";
  return (
    <>
      <audio ref={audio} src={music.preview} preload="none" onEnded={() => setPlaying(false)} onError={stop} />
      <button type="button" className="play" onClick={playing ? stop : start} aria-label={`${words} from ${title}`}>
        <svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12">
          <path fill="currentColor" d={playing ? "M1 1H11V11H1Z" : "M2 0L12 6L2 12Z"} />
        </svg>
        <span>{words}</span>
      </button>
      {/* Apple lets its previews be played only beside this credit and a link to the track. */}
      {credit && (
        <p className="credit">
          <a href={music.link} target="_blank" rel="noreferrer">
            {music.name}
          </a>
          , provided courtesy of iTunes
        </p>
      )}
    </>
  );
}
