"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { useId, useState } from "react";

export function AnnotationPopover({
  label,
}: {
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label="What is this?"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--bg-elev)] text-[var(--muted)] transition-colors hover:text-[var(--color-lavender-700)]"
      >
        <Info size={11} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.span
            id={id}
            role="tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-7 top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-md border border-[var(--color-lavender-300)] bg-[var(--bg-elev)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-700)] shadow-lg"
          >
            ← {label}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
