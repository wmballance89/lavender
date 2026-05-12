"use client";

import { useEffect, useRef } from "react";

// Adds a class to body that swaps the cursor for an SVG wand on desktop,
// and emits a soft particle trail behind the pointer.
export function WandCursor() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!hover) return;

    document.body.classList.add("wand-cursor");
    if (reduceMotion) return; // skip trail under reduced motion

    const c = containerRef.current!;
    let last = 0;
    const handler = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 30) return; // throttle
      last = now;
      const dot = document.createElement("span");
      dot.className = "wand-trail-dot";
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      c.appendChild(dot);
      setTimeout(() => dot.remove(), 700);
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handler);
      document.body.classList.remove("wand-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
      />
      <style jsx global>{`
        .wand-trail-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: radial-gradient(closest-side, #b59bff 0%, rgba(181,155,255,0) 70%);
          transform: translate(-50%, -50%);
          opacity: 1;
          animation: wand-trail 700ms var(--ease-magic) forwards;
          pointer-events: none;
          mix-blend-mode: screen;
        }
        @keyframes wand-trail {
          0% { opacity: 0.9; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0.2); }
        }
      `}</style>
    </>
  );
}
