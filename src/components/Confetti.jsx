import { useMemo } from "react";

const COLORS = ["#ff5d8f", "#ffd23f", "#7ee8b0", "#7b5cff", "#4cc9f0", "#ff9f1c"];

export default function Confetti({ count = 60 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.2 + Math.random() * 1.8,
        size: 8 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        spin: Math.random() * 720 - 360,
      })),
    [count]
  );

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <i
          key={p.id}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            "--spin": `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
