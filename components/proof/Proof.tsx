import { StatsCounter } from "./StatsCounter";
import { Testimonials } from "./Testimonials";
import { LogoStrip } from "./LogoStrip";
import { Sigil } from "@/components/fx/Sigil";

export function Proof() {
  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="relative overflow-hidden px-6 py-24 lg:px-10"
    >
      <Sigil
        kind="key"
        className="pointer-events-none absolute right-0 top-12 h-56 w-56 text-[var(--color-sage-300)] opacity-[0.07]"
      />
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">Proof</p>
          <h2
            id="proof-heading"
            className="font-display mt-2 text-4xl font-medium leading-tight text-[var(--fg)] md:text-5xl"
          >
            Sellers using Lavender hit quota faster.
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            Real teams. Real numbers. Real replies.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          <StatsCounter value={60} suffix="%" label="more meetings" attribution="Twilio" />
          <StatsCounter
            value={200}
            suffix="%"
            label="more meetings booked"
            attribution="Lucidworks"
          />
          <StatsCounter value={2} suffix="×" label="reply rate" attribution="Clari" />
        </div>

        <div className="mt-20">
          <Testimonials />
        </div>

        <LogoStrip />
      </div>
    </section>
  );
}
