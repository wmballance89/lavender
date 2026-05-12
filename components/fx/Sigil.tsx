import { cn } from "@/lib/utils";

type SigilKind = "moth" | "comet" | "phoenix" | "veil" | "key";

const paths: Record<SigilKind, React.ReactNode> = {
  moth: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <circle cx="60" cy="60" r="42" />
      <circle cx="60" cy="60" r="30" />
      <path d="M60 18 L60 102" />
      <path d="M18 60 L102 60" />
      <path d="M30 30 L90 90 M90 30 L30 90" opacity="0.6" />
      <circle cx="60" cy="60" r="6" />
    </g>
  ),
  comet: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M20 100 Q 60 60 100 20" />
      <circle cx="100" cy="20" r="6" />
      <path d="M20 100 L 30 92 M20 100 L 30 100 M20 100 L 24 88" opacity="0.5" />
      <path d="M50 70 L 56 70 M65 55 L 71 55 M80 40 L 86 40" opacity="0.5" />
    </g>
  ),
  phoenix: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M60 20 C 30 50 30 80 60 100 C 90 80 90 50 60 20 Z" />
      <path d="M60 30 C 45 50 45 75 60 90 C 75 75 75 50 60 30 Z" opacity="0.6" />
      <path d="M60 40 L60 84" opacity="0.5" />
      <circle cx="60" cy="60" r="4" />
    </g>
  ),
  veil: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M20 40 Q 60 20 100 40 Q 80 80 60 100 Q 40 80 20 40 Z" />
      <path d="M40 50 Q 60 70 80 50" opacity="0.6" />
      <path d="M60 30 L 60 90" opacity="0.4" strokeDasharray="3 3" />
    </g>
  ),
  key: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <circle cx="36" cy="60" r="18" />
      <path d="M54 60 L 100 60" />
      <path d="M86 60 L 86 78 M76 60 L 76 72" />
      <circle cx="36" cy="60" r="6" />
    </g>
  ),
};

export function Sigil({
  kind = "moth",
  className,
}: {
  kind?: SigilKind;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {paths[kind]}
    </svg>
  );
}
