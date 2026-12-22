"use client";
import { useRef, useState, useEffect } from "react";

export function Sound() {
  const audio = useRef<AudioContext | null>(null);
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  async function toggle() {
    try {
      if (!audio.current) {
        const ctx = new AudioContext();
        audio.current = ctx;
        const volume = ctx.createGain();
        volume.gain.value = 0.018;
        volume.connect(ctx.destination);
        for (const hz of [110, 164.81, 220.3, 277.18, 329.63]) {
          const tone = ctx.createOscillator();
          tone.frequency.value = hz;
          tone.connect(volume);
          tone.start();
        }
      }
      if (on) await audio.current.suspend();
      else await audio.current.resume();
      setOn(!on);
    } catch {
      setFailed(true);
    }
  }
  return (
    <button aria-pressed={on} disabled={failed} onClick={toggle}>
      <span className="wave" aria-hidden="true">
        {[5, 11, 17, 8, 13, 6].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: i * -0.18 + "s" }} />
        ))}
      </span>
      {failed ? "Audio unavailable" : on ? "Sound on" : "Sound off"}
    </button>
  );
}
