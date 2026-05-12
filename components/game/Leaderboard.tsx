import { sampleLeaderboard } from "@/lib/wizardGame";

export function Leaderboard() {
  return (
    <aside
      aria-labelledby="leaderboard-heading"
      className="parchment-card h-full p-6"
    >
      <h3
        id="leaderboard-heading"
        className="font-display text-lg font-medium text-[var(--fg)]"
      >
        Top of the order
      </h3>
      <p className="text-xs text-[var(--muted)]">
        This week&apos;s ten loudest wizards.
      </p>
      <ol className="mt-4 space-y-1.5 text-sm">
        {sampleLeaderboard.map((row, i) => (
          <li
            key={row.name}
            className="flex items-center justify-between rounded-md px-2 py-1.5 odd:bg-[var(--color-parchment-50)]"
          >
            <span className="flex items-center gap-3">
              <span className="w-5 text-right font-display text-[var(--muted)]">
                {i + 1}
              </span>
              <span className="text-[var(--ink-900)]">{row.name}</span>
            </span>
            <span className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-[var(--color-lavender-100)] px-2 py-0.5 text-[10px] uppercase tracking-widest text-[var(--color-lavender-700)]">
                {row.rank}
              </span>
              <span className="font-display text-[var(--ink-900)]">{row.score}</span>
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
