"use client";

import { useState } from "react";
import { ProspectInput } from "./ProspectInput";
import { Pipeline } from "./Pipeline";
import { Sigil } from "@/components/fx/Sigil";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [runKey, setRunKey] = useState(0);

  const run = (id: string) => {
    setActiveId(id);
    setRunKey((k) => k + 1);
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-32 pb-24 lg:pt-40"
    >
      <Sigil
        kind="moth"
        className="pointer-events-none absolute -right-12 top-24 h-72 w-72 text-[var(--color-lavender-300)] opacity-[0.07]"
      />
      <Sigil
        kind="comet"
        className="pointer-events-none absolute -left-10 bottom-8 h-56 w-56 text-[var(--color-sage-300)] opacity-[0.1]"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:px-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)] px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sage-500)]" />
            Ora · live demo
          </span>
          <h1
            id="hero-heading"
            className="font-display mt-5 text-[clamp(2.5rem,7vw,4.5rem)] font-medium leading-[1.02] tracking-tight text-[var(--fg)]"
          >
            The email intelligence{" "}
            <span className="relative inline-block">
              <span className="relative z-10">company.</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-[var(--color-sage-300)]/55"
              />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            Ora researches, reasons, and writes — like your top rep, but backed by billions
            of emails. Watch a draft appear{" "}
            <span aria-hidden="true">
              <ArrowDown size={16} className="inline-block translate-y-[-1px]" />
            </span>
          </p>

          <div className="mt-10">
            <ProspectInput onSubmit={run} activeId={activeId} />
          </div>

          <div className="mt-10 flex items-center gap-6 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Dot /> Trained on 1B+ emails
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Dot /> SOC 2 Type II
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Dot /> No model training on your data
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-br from-[var(--color-lavender-100)]/60 via-transparent to-[var(--color-sage-100)]/60 blur-2xl" />
          {activeId ? (
            <Pipeline id={activeId} runKey={runKey} />
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-[var(--color-lavender-500)]" />;
}

function EmptyState() {
  return (
    <div className="relative parchment-card flex aspect-[5/6] flex-col items-center justify-center gap-3 p-8 text-center">
      <Sigil kind="phoenix" className="h-24 w-24 text-[var(--color-lavender-300)]" />
      <p className="max-w-xs text-sm text-[var(--muted)]">
        Pick a sample prospect or paste a LinkedIn URL.
        <br />
        Ora will research, reason, and draft — live.
      </p>
    </div>
  );
}
