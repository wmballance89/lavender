"use client";

import { useState } from "react";
import { round3 } from "@/lib/wizardGame";
import { cn } from "@/lib/utils";

export function Round3ScoreDial({ onDone }: { onDone: (score: number) => void }) {
  const [guess, setGuess] = useState(75);
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    setSubmitted(true);
    const delta = Math.abs(guess - round3.actualScore);
    const score = Math.max(0, 100 - delta * 4);
    onDone(score);
  };

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Round 3</p>
      <h3 className="font-display mt-1 text-3xl font-medium text-[var(--fg)]">
        Score the cold email.
      </h3>
      <p className="mt-2 text-sm text-[var(--muted)]">{round3.intro}</p>

      <article className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-parchment-50)] p-5">
        <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
          Subject · {round3.email.subject}
        </p>
        <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-[var(--ink-900)]">
          {round3.email.body}
        </p>
      </article>

      <div className="mt-6">
        <div className="mb-3 flex items-baseline justify-between">
          <label htmlFor="dial" className="text-sm text-[var(--muted)]">
            Your guess
          </label>
          <span className="font-display text-3xl font-medium text-[var(--color-lavender-700)]">
            {guess}
            <span className="text-base text-[var(--muted)]"> / 100</span>
          </span>
        </div>
        <input
          id="dial"
          type="range"
          min={0}
          max={100}
          value={guess}
          disabled={submitted}
          onChange={(e) => setGuess(Number(e.target.value))}
          className="w-full accent-[var(--color-lavender-500)]"
        />
      </div>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-[var(--color-lavender-300)] bg-[var(--color-lavender-50)] p-5">
          <div className="flex items-baseline justify-between">
            <p className="text-xs uppercase tracking-widest text-[var(--color-lavender-700)]">
              Lavender&apos;s actual score
            </p>
            <p className="font-display text-4xl font-medium text-[var(--color-lavender-900)]">
              {round3.actualScore}
            </p>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-xs md:grid-cols-5">
            {round3.breakdown.map((b) => (
              <li key={b.label} className="rounded-md bg-white/70 p-2">
                <p className="text-[10px] uppercase tracking-widest text-[var(--muted)]">
                  {b.label}
                </p>
                <p className="font-display text-lg text-[var(--ink-900)]">{b.value}</p>
              </li>
            ))}
          </ul>
          <p
            className={cn(
              "mt-4 text-sm italic",
              Math.abs(guess - round3.actualScore) <= 4
                ? "text-[var(--color-sage-500)]"
                : "text-[var(--muted)]"
            )}
          >
            {Math.abs(guess - round3.actualScore) <= 4
              ? "You read it like a wizard. Spot on."
              : "Close. The reply-trigger pattern is the easiest one to miss."}
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={submit}
          className="mt-6 inline-flex rounded-full bg-[var(--color-lavender-500)] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[var(--color-lavender-700)]"
        >
          Lock it in
        </button>
      )}
    </div>
  );
}
