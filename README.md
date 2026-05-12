# Lavender 2026

A single, whimsical, magical landing page that replaces the legacy
lavender.ai marketing site. Tells the unified "email intelligence company"
story, demonstrates Ora through a live deconstructed UI, and includes a
playable Email Wizard mini-game.

## Stack

- Next.js 15 (App Router, TypeScript, Turbopack)
- Tailwind CSS v4 + CSS variables for theming
- Framer Motion (component-level animation) + GSAP (scroll choreography)
- @react-three/fiber + @react-three/drei (background particles)
- Howler.js (optional spell SFX, opt-in)
- lucide-react for icons
- Fraunces (display) + Inter (body) via `next/font`

## Scripts

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build
pnpm start
pnpm typecheck
pnpm lint
```

Requires Node 20+.

## Architecture overview

The site is a single page (`app/page.tsx`) composed of anchored sections.
Everything below the fold is loaded with `next/dynamic` so the hero hits
LCP fast.

```
app/
  layout.tsx              Fonts, theme, SoundProvider, WandCursor
  page.tsx                Section orchestrator (dynamic imports below fold)
  globals.css             Brand tokens, keyframes, reduced-motion overrides
  api/
    demo-prospect/        SSE stream: 5-stage fake Ora pipeline (~3s)
    email-signup/         Stubbed newsletter signup (logs to console)
    wizard-score/         Stubbed leaderboard submit (logs to console)
components/
  nav/Nav.tsx             Sticky, scroll-blurred top bar
  hero/                   Section 1 — "Watch Ora think"
    Hero.tsx
    ProspectInput.tsx     Magical-scroll input + 3 sample chips
    Pipeline.tsx          Live SSE consumer, 5 cards with staggered reveal
    PipelineCard.tsx      Shared card primitive
    AnnotationPopover.tsx Small "i" buttons that explain each layer
  stack/IntelligenceStack.tsx
                          Section 2 — GSAP-pinned exploded UI
  game/                   Section 3 — Email Wizard Challenge
    WizardChallenge.tsx
    Round1SpellCheck.tsx
    Round2Reforge.tsx
    Round3ScoreDial.tsx
    ScoreCard.tsx
    Leaderboard.tsx
  proof/                  Section 4 — animated counters, testimonials, logos
  doors/TwoDoors.tsx      Section 5 — The Coach vs Ora
  newsletter/LavenderLetter.tsx
                          Section 6 — newsletter signup
  footer/Footer.tsx       Section 7 — sitemap, socials, sound toggle
  fx/
    WandCursor.tsx        Desktop-only SVG cursor + particle trail
    Sparkle.tsx           One-shot sparkle burst (score >= 90)
    Sigil.tsx             Hand-drawn alchemical SVG watermarks
    SectionDivider.tsx    Animate-drawn wavy ink divider
    ParticleField.tsx     three.js ambient field (lazy)
    LazyParticleField.tsx Idle-time mount + reduced-motion gate
  providers/SoundProvider.tsx
                          Sound toggle with localStorage persistence
lib/
  sampleProspects.ts      Three hand-crafted Ora demo payloads
  wizardGame.ts           Round data, scoring, leaderboard seed
  sound.ts                Howler wrappers, stubbed audio sources
  utils.ts                cn(), clamp(), prefersReducedMotion()
```

## What to do next (real integrations)

Everything is hardcoded for v1. To productionize:

1. **CMS swap-in** — wire `lib/sampleProspects.ts`, testimonials, and copy
   to your Webflow / Contentful / Sanity instance. Add `revalidate` on the
   page to support editorial updates.
2. **Real prospect research** — replace the SSE stream in
   `app/api/demo-prospect/route.ts` with a LinkedIn enrichment provider
   (Apollo, Clearbit, etc.) feeding a real Claude / model call. Keep the
   stream shape (events: `prospect`, `company`, `market`, `reasoning-line`,
   `email`, `score`) — the front end depends only on event names.
3. **Real leaderboard** — `app/api/wizard-score/route.ts` currently just
   logs. Point it at a Postgres / Supabase table; replace
   `sampleLeaderboard` in `lib/wizardGame.ts` with a server fetch.
4. **Real newsletter backend** — wire `app/api/email-signup/route.ts` to
   Customer.io / ConvertKit / Loops.
5. **Real audio assets** — drop `chime.mp3`, `unfurl.mp3`, `cast.mp3`
   (≤50 KB each) into `public/audio/` and swap the data URLs in
   `lib/sound.ts` for real paths.
6. **Real logos** — replace the wordmark `<li>` items in
   `components/proof/LogoStrip.tsx` with SVG logo files.

## Brand and design

See `DESIGN_NOTES.md` for the brand tokens, animation rules, and content
decisions.

## Deployment

Vercel-ready as-is. `next build` produces a static-prerendered home page
and three dynamic API routes. No env vars required for v1.
