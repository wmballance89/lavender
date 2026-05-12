"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

const links = [
  { label: "The Coach", href: "#two-doors" },
  { label: "Ora", href: "#hero" },
  { label: "Pricing", href: "#two-doors" },
  { label: "Blog", href: "https://www.lavender.ai/blog" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { enabled, toggle } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[color:var(--bg)]/80 backdrop-blur-xl border-b border-[var(--color-border)]"
          : "bg-transparent"
      )}
      style={{ ["transitionTimingFunction" as string]: "var(--ease-magic)" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#hero" className="group flex items-center gap-2.5 text-[var(--fg)]" aria-label="Lavender home">
          <Logo />
          <span className="font-display text-xl font-medium tracking-tight">Lavender</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={enabled ? "Mute sound" : "Enable sound"}
            aria-pressed={enabled}
            className="rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)]/60 p-2 text-[var(--muted)] backdrop-blur transition-all hover:text-[var(--fg)] hover:border-[var(--color-lavender-300)]"
          >
            {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <a
            href="https://app.lavender.ai/login"
            className="hidden text-sm text-[var(--muted)] hover:text-[var(--fg)] sm:inline-block"
          >
            Sign in
          </a>
          <a
            href="https://install.lavender.ai"
            className="rounded-full bg-[var(--color-lavender-500)] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-[var(--color-lavender-700)] hover:-translate-y-0.5 hover:shadow-md"
            style={{ ["transitionTimingFunction" as string]: "var(--ease-magic)" }}
          >
            Install for free
          </a>
        </div>
      </nav>
    </header>
  );
}

function Logo() {
  return (
    <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-lavender-100)]">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M12 2 C 9 6, 9 11, 12 14 C 15 11, 15 6, 12 2 Z"
          fill="var(--color-lavender-500)"
        />
        <path
          d="M5 13 C 7 13, 9 15, 9 17 C 7 17, 5 15, 5 13 Z M19 13 C 17 13, 15 15, 15 17 C 17 17, 19 15, 19 13 Z"
          fill="var(--color-sage-500)"
        />
        <line
          x1="12"
          y1="14"
          x2="12"
          y2="22"
          stroke="var(--color-ink-700)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
