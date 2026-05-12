"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ParticleField = dynamic(() => import("./ParticleField"), {
  ssr: false,
  loading: () => null,
});

export function LazyParticleField() {
  const [mount, setMount] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // Mount after first idle moment to avoid blocking LCP.
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let idleId: number | null = null;
    if (w.requestIdleCallback) {
      idleId = w.requestIdleCallback(() => setMount(true));
    } else {
      timeoutId = setTimeout(() => setMount(true), 700);
    }
    return () => {
      if (idleId !== null && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, []);

  if (!mount) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 opacity-60 mix-blend-multiply dark:mix-blend-screen"
    >
      <ParticleField />
    </div>
  );
}
