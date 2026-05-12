"use client";

import { Sparkles, Link as LinkIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { sampleProspects } from "@/lib/sampleProspects";
import { cn } from "@/lib/utils";

export function ProspectInput({
  onSubmit,
  activeId,
}: {
  onSubmit: (id: string) => void;
  activeId: string | null;
}) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Any non-empty paste just runs the first sample for the v1.
    onSubmit(sampleProspects[0].id);
  };

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--bg-elev)]/90 p-1.5 shadow-[0_8px_30px_-12px_rgba(46,31,115,0.18)] backdrop-blur"
      >
        <label htmlFor="prospect-url" className="sr-only">
          Paste a LinkedIn URL
        </label>
        <div className="flex items-center gap-2 rounded-xl bg-[var(--color-parchment-50)] px-3 py-2.5">
          <LinkIcon size={16} className="flex-shrink-0 text-[var(--muted)]" />
          <input
            id="prospect-url"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Paste a LinkedIn URL — or pick a sample below"
            className="flex-1 bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-lavender-500)] px-3 py-1.5 text-sm font-medium text-white transition-all hover:bg-[var(--color-lavender-700)]"
            style={{ ["transitionTimingFunction" as string]: "var(--ease-magic)" }}
          >
            <Sparkles size={14} />
            <span>Cast</span>
          </button>
        </div>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {sampleProspects.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSubmit(p.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition-all",
              activeId === p.id
                ? "border-[var(--color-lavender-500)] bg-[var(--color-lavender-50)] text-[var(--color-lavender-900)]"
                : "border-[var(--color-border)] bg-[var(--bg-elev)] text-[var(--muted)] hover:border-[var(--color-lavender-300)] hover:text-[var(--fg)]"
            )}
          >
            {p.chipLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
