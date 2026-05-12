"use client";

import { motion } from "framer-motion";
import { AnnotationPopover } from "./AnnotationPopover";
import { cn } from "@/lib/utils";

export function PipelineCard({
  active,
  index,
  title,
  annotation,
  children,
  variant = "parchment",
}: {
  active: boolean;
  index: number;
  title: string;
  annotation?: string;
  children: React.ReactNode;
  variant?: "parchment" | "ink";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0.15, y: 16 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative w-full rounded-2xl p-4",
        variant === "parchment" ? "parchment-card" : "ink-card",
        active ? "shadow-[0_18px_44px_-22px_rgba(124,92,252,0.5)]" : ""
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-display text-sm font-medium tracking-tight text-[var(--ink-700)]">
          {title}
        </h4>
        {annotation && active && <AnnotationPopover label={annotation} />}
      </div>
      <div className="space-y-2 text-xs leading-relaxed text-[var(--ink-700)]">{children}</div>
    </motion.div>
  );
}

export function SignalRow({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg bg-[var(--color-parchment-50)] px-2.5 py-2">
      <span className="mt-0.5 inline-flex h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-sage-500)]" />
      <div>
        <span className="text-[10px] uppercase tracking-widest text-[var(--muted)]">
          {label}
        </span>
        <p className="text-xs text-[var(--ink-700)]">{detail}</p>
      </div>
    </div>
  );
}
