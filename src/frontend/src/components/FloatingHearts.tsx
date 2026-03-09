import { useEffect, useState } from "react";

interface Heart {
  id: number;
  left: string;
  fontSize: string;
  delay: string;
  duration: string;
  driftX: string;
  driftX2: string;
  symbol: string;
}

const SYMBOLS = [
  "\u2665",
  "\u2764",
  "\uD83D\uDC95",
  "\uD83D\uDC96",
  "\uD83D\uDC97",
  "\u2728",
  "\u2B50",
  "\uD83C\uDF38",
];

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const initial: Heart[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 90 + 5}%`,
      fontSize: `${Math.random() * 16 + 12}px`,
      delay: `${Math.random() * 6}s`,
      duration: `${Math.random() * 4 + 5}s`,
      driftX: `${(Math.random() - 0.5) * 60}px`,
      driftX2: `${(Math.random() - 0.5) * 40}px`,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    }));
    setHearts(initial);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-0"
          style={
            {
              left: h.left,
              fontSize: h.fontSize,
              animationName: "floatHeart",
              animationDuration: h.duration,
              animationDelay: h.delay,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              "--hx": h.driftX,
              "--hx2": h.driftX2,
              opacity: 0.7,
            } as React.CSSProperties
          }
        >
          {h.symbol}
        </span>
      ))}
    </div>
  );
}
