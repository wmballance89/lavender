const logos = [
  "Twilio",
  "Clari",
  "Lucidworks",
  "BMC",
  "Hearst",
  "UserTesting",
  "ThoughtSpot",
  "UserGems",
  "LivePerson",
];

export function LogoStrip() {
  return (
    <div className="mt-16 border-y border-[var(--color-border)] py-8">
      <p className="text-center text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
        Trusted by sales teams at
      </p>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {logos.map((name) => (
          <li
            key={name}
            className="font-display text-lg font-medium uppercase tracking-[0.16em] text-[var(--ink-500)] opacity-70 transition-opacity hover:opacity-100"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
