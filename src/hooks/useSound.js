import { useCallback, useRef } from "react";

// [frequency, start (s), duration (s), wave type]
const SOUNDS = {
  flip: [[520, 0, 0.08, "sine"]],
  match: [
    [660, 0, 0.12, "triangle"],
    [880, 0.1, 0.2, "triangle"],
  ],
  miss: [
    [220, 0, 0.18, "sawtooth"],
    [170, 0.12, 0.22, "sawtooth"],
  ],
  win: [
    [523, 0, 0.15, "triangle"],
    [659, 0.15, 0.15, "triangle"],
    [784, 0.3, 0.15, "triangle"],
    [1047, 0.45, 0.4, "triangle"],
  ],
};

// Small sound effects made with the Web Audio API, so no audio files are needed.
export default function useSound(muted) {
  const ctxRef = useRef(null);

  return useCallback(
    (name) => {
      if (muted) return;
      try {
        if (!ctxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;
        if (ctx.state === "suspended") ctx.resume();

        const now = ctx.currentTime;
        SOUNDS[name].forEach(([freq, start, dur, type]) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(type === "sawtooth" ? 0.05 : 0.12, now + start);
          gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + start);
          osc.stop(now + start + dur + 0.02);
        });
      } catch {
        // Audio can be blocked by the browser; the game still works silently.
      }
    },
    [muted]
  );
}
