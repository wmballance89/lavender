"use client";

import { useState, type FormEvent } from "react";
import { rankFromScore } from "@/lib/wizardGame";
import { Share2 } from "lucide-react";
import { Sigil } from "@/components/fx/Sigil";

export function ScoreCard({ score }: { score: number }) {
  const { rank, tagline } = rankFromScore(score);
  const [name, setName] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "loading">("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await fetch("/api/wizard-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, score, linkedin }),
      });
      setStatus("ok");
    } catch {
      setStatus("idle");
    }
  }

  function share() {
    const text = `I scored ${score} on the Lavender Email Wizard Challenge — rank: ${rank}. Try it: lavender.ai/#wizard`;
    const url = "https://lavender.ai/#wizard";
    if (typeof navigator !== "undefined" && "share" in navigator) {
      navigator.share({ title: "Lavender Email Wizard", text, url }).catch(() => {});
    } else {
      const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
      window.open(intent, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--color-lavender-300)] bg-gradient-to-br from-[var(--color-lavender-50)] via-white to-[var(--color-parchment-50)] p-8 text-center">
      <Sigil
        kind="phoenix"
        className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 text-[var(--color-lavender-300)] opacity-[0.25]"
      />
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-lavender-700)]">
        Final rank
      </p>
      <p className="font-display mt-2 text-6xl font-medium text-[var(--color-lavender-900)]">
        {rank}
      </p>
      <p className="mt-1 font-display text-2xl text-[var(--ink-700)]">
        {score} / 100
      </p>
      <p className="mt-3 max-w-md mx-auto text-sm text-[var(--muted)]">{tagline}</p>

      <button
        type="button"
        onClick={share}
        className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-lavender-500)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-lavender-700)]"
      >
        <Share2 size={14} />
        Share your score
      </button>

      <form
        onSubmit={submit}
        className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
      >
        <label htmlFor="wname" className="sr-only">
          Name
        </label>
        <input
          id="wname"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="flex-1 rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm focus:border-[var(--color-lavender-500)] focus:outline-none"
        />
        <label htmlFor="wlink" className="sr-only">
          LinkedIn URL (optional)
        </label>
        <input
          id="wlink"
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
          placeholder="LinkedIn (optional)"
          className="flex-1 rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm focus:border-[var(--color-lavender-500)] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status !== "idle"}
          className="rounded-full bg-[var(--color-ink-900)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-lavender-700)] disabled:opacity-60"
        >
          {status === "ok" ? "On the board" : "Submit"}
        </button>
      </form>
    </div>
  );
}
