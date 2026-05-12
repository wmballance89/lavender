"use client";

import { Volume2, VolumeX, Linkedin, Instagram, Twitter, Youtube, Music2 } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";

const sitemap = [
  { label: "The Coach", href: "#two-doors" },
  { label: "Ora", href: "#hero" },
  { label: "Pricing", href: "#two-doors" },
  { label: "Blog", href: "https://www.lavender.ai/blog" },
  { label: "Support", href: "https://help.lavender.ai" },
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Status", href: "#" },
];

const socials = [
  { label: "LinkedIn", Icon: Linkedin, href: "https://www.linkedin.com/company/lavenderhq" },
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/lavender.ai" },
  { label: "Twitter", Icon: Twitter, href: "https://twitter.com/lavender" },
  { label: "TikTok", Icon: Music2, href: "https://www.tiktok.com/@lavender.ai" },
  { label: "YouTube", Icon: Youtube, href: "https://www.youtube.com/@lavenderai" },
];

export function Footer() {
  const { enabled, toggle } = useSound();
  return (
    <footer className="relative mt-24 border-t border-[var(--color-border)] bg-[var(--color-parchment-50)] py-14 text-[var(--ink-700)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_2fr_1fr] lg:px-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-medium">Lavender</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-[var(--muted)]">
            The email intelligence company. Home of The Coach, Ora, and the #EmailWizard
            community.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <Badge>SOC 2 Type II</Badge>
            <Badge>GDPR</Badge>
          </div>
        </div>

        <nav aria-label="Sitemap">
          <ul className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
            {sitemap.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-[var(--muted)] hover:text-[var(--fg)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <ul className="flex flex-wrap items-center gap-3">
            {socials.map(({ label, Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)] text-[var(--muted)] transition-colors hover:text-[var(--color-lavender-700)]"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={toggle}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--fg)]"
            aria-pressed={enabled}
          >
            {enabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>Spell sounds {enabled ? "on" : "off"}</span>
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] px-6 pt-6 text-xs uppercase tracking-[0.18em] text-[var(--muted)] lg:px-10">
        <span>© {new Date().getFullYear()} LAVENDER · MADE WITH 💜🧙</span>
        <span>San Diego · New York · Remote · Everywhere there&apos;s inbox</span>
      </div>
    </footer>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)] px-2.5 py-1 text-[10px] uppercase tracking-widest text-[var(--muted)]">
      {children}
    </span>
  );
}
