# Design notes

These are the immutable-ish decisions that the rest of the site assumes.
Read this before extending — most of what looks magical is held together
by a few token rules.

## Brand tokens

Defined in `app/globals.css` as both Tailwind v4 `@theme` tokens (so
`bg-lavender-500` etc. work) and plain CSS variables on `:root` (so
non-utility CSS can reference them).

| Token | Hex | Use |
|---|---|---|
| `--color-lavender-50`  | #F4F0FF | Highest tint, light card bg |
| `--color-lavender-100` | #E6DBFF | Pill backgrounds |
| `--color-lavender-300` | #B59BFF | Glow, sigil ink, decorative |
| `--color-lavender-500` | #7C5CFC | Primary brand, CTA, focus |
| `--color-lavender-700` | #5A3FD9 | Hover state for primary |
| `--color-lavender-900` | #2E1F73 | Deep ink, headings on light |
| `--color-sage-100`     | #E8F0DE | Success tint |
| `--color-sage-300`     | #A8C99E | Accent green |
| `--color-sage-500`     | #6FA85F | Highlight, dot indicators |
| `--color-parchment-50` | #FAF6EC | Warm white |
| `--color-parchment-100`| #F5EFE0 | Page bg (light mode) |
| `--color-parchment-300`| #E8DDC2 | Dividers in warm regions |
| `--color-ink-900`      | #1A1424 | Near-black w/ violet undertone |
| `--color-ink-700`      | #2D2440 | Body text on light |
| `--color-ink-500`      | #5C5170 | Muted text |

Semantic aliases (`--bg`, `--fg`, `--muted`, `--primary`, `--accent`,
`--border`, `--bg-elev`) switch under `@media (prefers-color-scheme:
dark)`. Always use semantic tokens in components, not raw palette values,
unless you're intentionally painting brand surfaces (e.g. the lavender
score chip).

## Typography

- Display: **Fraunces** via `next/font`, axes `SOFT WONK opsz`. Used for
  headlines, big numbers, brand wordmark. `letter-spacing: -0.015em`.
- Body: **Inter** via `next/font`. Body line-height `1.5+`, display
  line-height `1.0–1.1`.
- Scale (mobile-first): body 16, small 14, h3 24, h2 36, h1 48, display
  `clamp(2.5rem, 7vw, 4.5rem)`.

## Motion

- **Default easing** — `cubic-bezier(0.22, 1, 0.36, 1)`, also exported
  as `--ease-magic`. Use it for everything that needs to feel like a
  spell settling.
- **Hover lifts** — 4–6px translate, 200–300ms.
- **Spell-cast reveals** — stagger children by 60–80ms, fade + 12–16px
  translate.
- **Page entry** — body fades 0→1 over 600ms after fonts load
  (`@keyframes body-enter` in globals.css). Prevents FOUC.
- **`prefers-reduced-motion`** — all CSS animations are throttled to
  0.01ms via the global media query. GSAP timelines bail out early and
  set the final layout state directly. Particles never mount.
- **GSAP** — used only for the Intelligence Stack section's pinned
  scroll choreography. Everything else uses Framer Motion.

## Magical details

- **Wand cursor** — desktop only (`hover: hover`). SVG embedded inline
  in `globals.css`, applied via `body.wand-cursor`. A particle trail is
  injected by `WandCursor.tsx` only when reduced-motion is off.
- **Sigils** — five hand-drawn alchemical SVGs in
  `components/fx/Sigil.tsx` (`moth`, `comet`, `phoenix`, `veil`, `key`).
  Always `aria-hidden`, always low opacity (4–12%), always corner-placed.
- **Section dividers** — wavy `<path>` with `stroke-dasharray` that
  animates `stroke-dashoffset` to 0 when in view. Two tones: `ink` (for
  dark sections) and `parchment` (for light).
- **Email scores** — Sparkle burst on any score ≥ 90.
- **Loading states** — never a spinner. We use a candle-flicker pulse
  (`CandleFlicker` in `Pipeline.tsx`) or the particle wisp.
- **Sound** — muted by default. Three sounds (chime / unfurl / cast).
  Toggle persists in `localStorage["lavender-sound-enabled"]`. Real
  audio files belong in `/public/audio/`; v1 ships data-URI stubs.

## Content rules

- "The Coach" is always capitalized.
- "Ora" is always lowercase except at the start of a sentence.
- "ACI" expands to "Augmented Communication Intelligence."
- The 💜🧙 emoji combo is reserved for the footer signature only.
- CTAs come in pairs at most per viewport (one primary + one secondary).
- Stats are always attributed to a specific customer name.

## Layout

- Max content width: `max-w-7xl` (1280px). Padding `px-6 lg:px-10`.
- Section vertical rhythm: `py-24` between sections. Hero is `pt-32
  pb-24` because the fixed nav sits above it.
- Cards use one of two surface classes defined in `globals.css`:
  - `.parchment-card` — light card, lavender-tinted shadow
  - `.ink-card` — dark glassy card, used inside `IntelligenceStack`

## Accessibility

- Focus ring: 3px `--primary` outline, 3px offset.
- All decorative SVGs are `aria-hidden`.
- All animation respects reduced motion.
- Hero demo, game rounds, and forms are fully keyboard-operable.
- Sound is opt-in, never opt-out.
- The score-dial uses a native `<input type="range">` so screen readers
  read the value.

## Performance

- Below-the-fold sections are `next/dynamic` imports.
- The three.js particle field is lazy-loaded after first idle.
- The Intelligence Stack section's GSAP ScrollTrigger plugin is dynamic-
  imported inside an `useEffect` so it never lands in the initial bundle.
- Production bundle First Load JS for `/` is ~200 kB at time of writing.

## When to make a new sigil vs. reuse one

Five was the sweet spot. If you find yourself wanting a sixth, ask
whether the section needs decoration at all — silence is the most
magical surface treatment we have.
