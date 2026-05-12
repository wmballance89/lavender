"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const doors = [
  {
    id: "coach",
    eyebrow: "For sellers who write",
    title: "The Coach",
    description:
      "The Chrome extension that scores every email you write, suggests rewrites, and learns your voice.",
    bullets: ["Real-time score 0–100", "Personalization Assistant", "Inbox-aware coaching"],
    pricing: "Free · Starter $29 · Pro $49 · Team $99 per seat",
    cta: { label: "Add to Chrome", href: "https://install.lavender.ai" },
    aura: "lavender",
  },
  {
    id: "ora",
    eyebrow: "For teams who delegate",
    title: "Ora",
    description:
      "The agent that researches prospects, reasons through the angle, and sends emails worth replying to.",
    bullets: ["1k emails / 4k contacts per agent", "Campaign builder", "Sends from your domain"],
    pricing: "Build for free · $500 / agent / month at launch",
    cta: { label: "Start building", href: "https://ora.im/sign-in" },
    aura: "sage",
  },
] as const;

export function TwoDoors() {
  return (
    <section
      id="two-doors"
      aria-labelledby="doors-heading"
      className="relative px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            Two doors
          </p>
          <h2
            id="doors-heading"
            className="font-display mt-2 text-4xl font-medium leading-tight text-[var(--fg)] md:text-5xl"
          >
            Two ways to send better email.
          </h2>
          <p className="mt-3 max-w-lg text-[var(--muted)]">
            Pick the one that fits your team today — upgrade when you&apos;re ready.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {doors.map((d) => (
            <Door key={d.id} {...d} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Door({
  eyebrow,
  title,
  description,
  bullets,
  pricing,
  cta,
  aura,
}: (typeof doors)[number]) {
  const glow =
    aura === "lavender"
      ? "from-[var(--color-lavender-300)]/40 to-transparent"
      : "from-[var(--color-sage-300)]/40 to-transparent";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="parchment-card group relative overflow-hidden p-8"
    >
      <div
        className={`pointer-events-none absolute -inset-px -z-0 bg-gradient-to-br ${glow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{eyebrow}</p>
      <h3 className="font-display mt-2 text-4xl font-medium tracking-tight text-[var(--fg)]">
        {title}
      </h3>
      <p className="mt-3 max-w-md text-[var(--muted)]">{description}</p>

      <ul className="mt-6 space-y-2.5">
        {bullets.map((b) => (
          <li key={b} className="flex items-center gap-2 text-sm text-[var(--ink-700)]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-lavender-100)] text-[var(--color-lavender-700)]">
              <Check size={12} />
            </span>
            {b}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs text-[var(--muted)]">{pricing}</p>

      <a
        href={cta.href}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink-900)] px-5 py-2.5 text-sm font-medium text-[var(--color-parchment-50)] transition-all hover:bg-[var(--color-lavender-700)] hover:-translate-y-0.5"
        style={{ ["transitionTimingFunction" as string]: "var(--ease-magic)" }}
      >
        {cta.label}
      </a>
    </motion.article>
  );
}
