"use client";

import { useState } from "react";
import { round2 } from "@/lib/wizardGame";
import { cn } from "@/lib/utils";

export function Round2Reforge({ onDone }: { onDone: (score: number) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (pick === null) return;
    setSubmitted(true);
    onDone(round2.options[pick].bestPick ? 100 : 35);
  };

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Round 2</p>
      <h3 className="font-display mt-1 text-3xl font-medium text-[var(--fg)]">
        Reforge the opening.
      </h3>
      <p className="mt-2 text-sm text-[var(--muted)]">{round2.intro}</p>

      <blockquote className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-parchment-50)] p-5 text-[15px] italic leading-relaxed text-[var(--muted)]">
        “{round2.generic}”
      </blockquote>

      <div className="mt-6 grid gap-3">
        {round2.options.map((opt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => !submitted && setPick(i)}
            className={cn(
              "rounded-xl border p-4 text-left text-sm transition-all",
              pick === i && !submitted
                ? "border-[var(--color-lavender-500)] bg-[var(--color-lavender-50)]"
                : "border-[var(--color-border)] bg-[var(--bg-elev)] hover:border-[var(--color-lavender-300)]",
              submitted && opt.bestPick && "border-[var(--color-sage-500)] bg-[var(--color-sage-100)]",
              submitted && pick === i && !opt.bestPick && "border-rose-300 bg-rose-50"
            )}
          >
            <p className="text-[var(--ink-900)]">“{opt.text}”</p>
            {submitted && (
              <p className="mt-2 text-xs italic text-[var(--muted)]">{opt.note}</p>
            )}
          </button>
        ))}
      </div>

      {!submitted && (
        <button
          type="button"
          onClick={submit}
          disabled={pick === null}
          className="mt-6 inline-flex rounded-full bg-[var(--color-lavender-500)] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[var(--color-lavender-700)] disabled:opacity-50"
        >
          Lock it in
        </button>
      )}
    </div>
  );
}
