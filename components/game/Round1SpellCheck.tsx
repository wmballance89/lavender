"use client";

import { useState } from "react";
import { round1 } from "@/lib/wizardGame";
import { cn } from "@/lib/utils";

export function Round1SpellCheck({
  onDone,
}: {
  onDone: (score: number) => void;
}) {
  const [tapped, setTapped] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = (() => {
    let s = 0;
    round1.spans.forEach((sp, i) => {
      if (tapped[i] && sp.bad) s += 25;
      if (tapped[i] && !sp.bad) s -= 15;
    });
    return Math.max(0, Math.min(100, s));
  })();

  const submit = () => {
    setSubmitted(true);
    onDone(score);
  };

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Round 1</p>
      <h3 className="font-display mt-1 text-3xl font-medium text-[var(--fg)]">
        Spell-check the email.
      </h3>
      <p className="mt-2 text-sm text-[var(--muted)]">{round1.intro}</p>

      <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-parchment-50)] p-5 text-[var(--ink-900)]">
        <p className="mb-3 text-xs uppercase tracking-widest text-[var(--muted)]">
          Subject · {round1.subject}
        </p>
        <p className="text-[15px] leading-relaxed">
          {round1.spans.map((sp, i) => (
            <button
              key={i}
              type="button"
              onClick={() => !submitted && setTapped((t) => ({ ...t, [i]: !t[i] }))}
              className={cn(
                "mx-0.5 rounded-md px-1 py-0.5 transition-colors",
                tapped[i] && !submitted && "bg-[var(--color-lavender-100)]",
                submitted && tapped[i] && sp.bad && "bg-[var(--color-sage-100)]",
                submitted && tapped[i] && !sp.bad && "bg-rose-100",
                submitted && !tapped[i] && sp.bad && "outline outline-2 outline-rose-300"
              )}
            >
              {sp.text}{" "}
            </button>
          ))}
        </p>
      </div>

      {submitted ? (
        <div className="mt-6 space-y-2">
          {round1.spans.map((sp, i) => (
            <p
              key={i}
              className={cn(
                "rounded-md border px-3 py-2 text-sm",
                sp.bad
                  ? tapped[i]
                    ? "border-[var(--color-sage-300)] bg-[var(--color-sage-100)] text-[var(--ink-700)]"
                    : "border-rose-200 bg-rose-50 text-rose-900"
                  : tapped[i]
                  ? "border-rose-200 bg-rose-50 text-rose-900"
                  : "border-[var(--color-border)] bg-[var(--bg-elev)] text-[var(--muted)]"
              )}
            >
              <span className="font-display">“{sp.text.trim()}”</span> — {sp.reason}
            </p>
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={submit}
          disabled={Object.values(tapped).every((v) => !v)}
          className="mt-6 inline-flex rounded-full bg-[var(--color-lavender-500)] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[var(--color-lavender-700)] disabled:opacity-50"
        >
          Lock it in
        </button>
      )}
    </div>
  );
}
