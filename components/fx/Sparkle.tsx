"use client";

import { useEffect, useState } from "react";

type Spark = { id: number; x: number; y: number; r: number; d: number };

export function Sparkle({ trigger }: { trigger: number }) {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    if (!trigger) return;
    const next: Spark[] = Array.from({ length: 8 }, (_, i) => ({
      id: trigger * 100 + i,
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
      r: Math.random() * 2 + 1,
      d: Math.random() * 0.3,
    }));
    setSparks(next);
    const t = setTimeout(() => setSparks([]), 900);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {sparks.map((s) => (
        <span
          key={s.id}
          style={{
            left: `calc(50% + ${s.x}px)`,
            top: `calc(50% + ${s.y}px)`,
            width: `${s.r * 4}px`,
            height: `${s.r * 4}px`,
            animationDelay: `${s.d}s`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-lavender-300)]"
          ref={(el) => {
            if (el) el.style.animation = "sparkle 700ms var(--ease-magic) forwards";
          }}
        />
      ))}
    </span>
  );
}
