"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function StatsCounter({
  value,
  suffix = "%",
  label,
  attribution,
}: {
  value: number;
  suffix?: string;
  label: string;
  attribution: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-6xl font-medium leading-none text-[var(--color-lavender-700)] md:text-7xl">
        {n}
        <span className="text-[var(--color-sage-500)]">{suffix}</span>
      </p>
      <p className="mt-3 text-sm text-[var(--ink-700)]">{label}</p>
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{attribution}</p>
    </div>
  );
}
