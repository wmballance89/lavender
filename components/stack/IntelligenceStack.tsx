"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Sigil } from "@/components/fx/Sigil";

const layers = [
  {
    id: "personalization",
    title: "Personalization Assistant",
    desc: "Reads the prospect, suggests the angle, fills in the receipts.",
    sample: "Suggest: open with the on-call talk →",
  },
  {
    id: "score",
    title: "Score Engine",
    desc: "Every email graded 0–100 across 50+ signals, in real time.",
    sample: "Lavender Score · 96 / 100",
  },
  {
    id: "aci",
    title: "ACI · Reasoning Layer",
    desc: "Augmented Communication Intelligence — the why behind every word.",
    sample: "Because the prospect distrusts attribution math…",
  },
  {
    id: "coach",
    title: "The Coach",
    desc: "Inline coaching where you write — Gmail, Outlook, anywhere.",
    sample: "“Apologize for the cold outreach!” × reply-killer",
  },
  {
    id: "ora",
    title: "Ora Agent",
    desc: "Researches, drafts, queues, and sends — at your team's voice.",
    sample: "Campaign · 412 prospects · 38 replies (so far)",
  },
];

const positions: { x: number; y: number; rot: number }[] = [
  { x: -260, y: -120, rot: -6 },
  { x: 260, y: -140, rot: 5 },
  { x: 0, y: 0, rot: 0 },
  { x: -300, y: 110, rot: 4 },
  { x: 220, y: 140, rot: -5 },
];

export function IntelligenceStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cleanup = () => {};

    (async () => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (reduce) {
        layerRefs.current.forEach((el, i) => {
          if (!el) return;
          const p = positions[i];
          el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
        });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Start: layers stacked at center
      tl.set(layerRefs.current, { x: 0, y: 0, rotate: 0, opacity: 1 });

      // Explode outward
      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = positions[i];
        tl.to(
          el,
          {
            x: p.x,
            y: p.y,
            rotate: p.rot,
            duration: 1,
            ease: "power3.out",
          },
          0
        );
      });

      // Mid: gentle breathe
      tl.to(
        layerRefs.current,
        {
          y: "+=8",
          duration: 0.8,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        },
        1
      );

      // End: snap back into composed view
      layerRefs.current.forEach((el) => {
        if (!el) return;
        tl.to(
          el,
          { x: 0, y: 0, rotate: 0, duration: 0.8, ease: "power3.inOut" },
          2.2
        );
      });

      cleanup = () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    })();

    return () => cleanup();
  }, []);

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="relative h-screen overflow-hidden bg-[var(--color-ink-900)] text-[var(--color-parchment-50)]"
    >
      <Sigil
        kind="phoenix"
        className="pointer-events-none absolute left-8 top-8 h-40 w-40 text-[var(--color-lavender-300)] opacity-[0.06]"
      />
      <Sigil
        kind="moth"
        className="pointer-events-none absolute right-8 bottom-8 h-44 w-44 text-[var(--color-sage-300)] opacity-[0.06]"
      />

      <div className="mx-auto flex h-full max-w-7xl flex-col px-6 py-16 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-lavender-300)]">
            The intelligence stack
          </p>
          <h2
            id="stack-heading"
            className="font-display mt-2 text-4xl font-medium leading-tight md:text-5xl"
          >
            The magic, deconstructed.
          </h2>
          <p className="mt-3 max-w-lg text-[var(--color-lavender-300)]/85">
            Five layers of intelligence working together — built on billions of analyzed
            emails, fine-tuned to your team&apos;s voice.
          </p>
        </div>

        <div
          ref={stageRef}
          className="relative mt-6 flex flex-1 items-center justify-center"
        >
          <ConnectorSVG />
          {layers.map((l, i) => (
            <div
              key={l.id}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              className="absolute w-[260px] rounded-2xl border border-[rgba(245,239,224,0.12)] bg-[rgba(45,36,64,0.7)] p-4 shadow-[0_18px_44px_-22px_rgba(0,0,0,0.8)] backdrop-blur-md"
              style={{ willChange: "transform" }}
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-lavender-300)]">
                Layer {i + 1}
              </p>
              <h3 className="font-display mt-1 text-base font-medium">{l.title}</h3>
              <p className="mt-1 text-[11px] text-[var(--color-lavender-300)]/80">{l.desc}</p>
              <div className="mt-3 rounded-md border border-[rgba(245,239,224,0.08)] bg-[rgba(26,20,36,0.55)] px-2.5 py-1.5 text-[11px] font-mono text-[var(--color-parchment-50)]">
                {l.sample}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConnectorSVG() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="cnode" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B59BFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#B59BFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g
        stroke="rgba(181,155,255,0.25)"
        strokeWidth="1"
        strokeDasharray="2 4"
        fill="none"
      >
        <path d="M400 250 L 200 160" />
        <path d="M400 250 L 600 150" />
        <path d="M400 250 L 160 360" />
        <path d="M400 250 L 620 380" />
      </g>
      <circle cx="400" cy="250" r="60" fill="url(#cnode)" />
    </svg>
  );
}
