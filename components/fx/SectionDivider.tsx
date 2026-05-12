"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function SectionDivider({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "parchment";
}) {
  const ref = useRef<SVGPathElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "-10% 0px" });

  return (
    <div ref={wrapRef} className={cn("w-full overflow-hidden", className)} aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="block h-10 w-full"
        fill="none"
      >
        <motion.path
          ref={ref}
          d="M0,30 Q150,0 300,30 T600,30 T900,30 T1200,30"
          stroke={tone === "ink" ? "rgba(245,239,224,0.4)" : "rgba(26,20,36,0.18)"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="1400"
          strokeDashoffset={inView ? 0 : 1400}
          style={{
            transition: "stroke-dashoffset 1500ms var(--ease-magic)",
          }}
        />
      </svg>
    </div>
  );
}
