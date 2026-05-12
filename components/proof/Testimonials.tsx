const testimonials = [
  {
    quote:
      "Lavender pays for itself in a single week. My reps stopped writing emails like robots and started sounding like the people they are.",
    name: "Casey Ashley",
    role: "Sr. Director of Sales Development",
    company: "Twilio",
  },
  {
    quote:
      "We tried every tool on the market. Lavender is the only one our top reps adopt voluntarily — and the only one our newest reps learn from.",
    name: "Lindsey Boggs",
    role: "Global Director of Sales Development",
    company: "Glassdoor",
  },
  {
    quote:
      "The Coach is the closest thing we have to cloning our best seller. Ora is what happens when you let that clone send the emails for you.",
    name: "Kyle Coleman",
    role: "CMO",
    company: "Copy.ai",
  },
];

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.name} className="parchment-card flex h-full flex-col p-6">
          <Quote />
          <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--ink-700)]">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-5 border-t border-[var(--color-border)] pt-4">
            <p className="font-display text-sm font-medium text-[var(--fg)]">{t.name}</p>
            <p className="text-xs text-[var(--muted)]">
              {t.role} · {t.company}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Quote() {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      aria-hidden="true"
      className="text-[var(--color-lavender-300)]"
    >
      <path
        d="M0 18V12c0-3.6 1.2-6.8 3.6-9.6L7.2 0h3l-3 6c1.2.4 2.2 1.2 3 2.4.8 1.2 1.2 2.6 1.2 4.2 0 1.6-.6 3-1.7 4.1A5.5 5.5 0 0 1 5.5 18H0Zm11 0v-6c0-3.6 1.2-6.8 3.6-9.6L18.2 0h3l-3 6c1.2.4 2.2 1.2 3 2.4.8 1.2 1.2 2.6 1.2 4.2v-.6c0 1.6-.6 3-1.7 4.1A5.5 5.5 0 0 1 16.5 18H11Z"
        fill="currentColor"
      />
    </svg>
  );
}
