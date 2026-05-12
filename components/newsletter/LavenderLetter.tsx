"use client";

import { useState, type FormEvent } from "react";
import { Sigil } from "@/components/fx/Sigil";

export function LavenderLetter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/email-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "ok" : "err");
    } catch {
      setStatus("err");
    }
  }

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="parchment-card relative overflow-hidden p-10 text-center md:p-14">
          <Sigil
            kind="veil"
            className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 text-[var(--color-lavender-300)] opacity-[0.12]"
          />
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            The Lavender Letter
          </p>
          <h2
            id="letter-heading"
            className="font-display mt-3 text-4xl font-medium leading-tight text-[var(--fg)] md:text-5xl"
          >
            Get one good email per week.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[var(--muted)]">
            What&apos;s working in cold email right now. No fluff. Roughly 90 seconds to read,
            ~3 minutes to copy a hook you&apos;ll keep using.
          </p>

          <form
            onSubmit={submit}
            className="mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--color-lavender-500)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-[var(--color-lavender-500)] px-5 py-3 text-sm font-medium text-white transition-all hover:bg-[var(--color-lavender-700)] disabled:opacity-60"
              style={{ ["transitionTimingFunction" as string]: "var(--ease-magic)" }}
            >
              {status === "loading" ? "Sending…" : "Subscribe"}
            </button>
          </form>
          <p className="mt-3 min-h-5 text-xs text-[var(--muted)]" role="status">
            {status === "ok" && "Welcome to the Letter. Check your inbox."}
            {status === "err" && "Something went sideways. Try again?"}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-[var(--muted)]">
            <a
              href="https://lavender.thinkific.com/courses/EmailWizard101"
              className="underline-offset-4 hover:text-[var(--fg)] hover:underline"
            >
              Sales Email Certification
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.youtube.com/@lavenderai"
              className="underline-offset-4 hover:text-[var(--fg)] hover:underline"
            >
              YouTube channel
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
