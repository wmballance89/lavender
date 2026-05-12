"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ProspectPayload } from "@/lib/sampleProspects";
import { PipelineCard, SignalRow } from "./PipelineCard";
import { useSound } from "@/components/providers/SoundProvider";
import { Sparkle } from "@/components/fx/Sparkle";

type Stage =
  | "idle"
  | "prospect"
  | "company"
  | "market"
  | "reasoning"
  | "email"
  | "done";

type StreamState = {
  stage: Stage;
  prospect?: ProspectPayload["prospect"];
  company?: ProspectPayload["company"];
  market?: ProspectPayload["market"];
  reasoning: string[];
  email?: ProspectPayload["email"];
  score?: number;
};

const initial: StreamState = { stage: "idle", reasoning: [] };

export function Pipeline({
  id,
  runKey,
}: {
  id: string | null;
  runKey: number;
}) {
  const [state, setState] = useState<StreamState>(initial);
  const [sparkleTrigger, setSparkleTrigger] = useState(0);
  const { play } = useSound();

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setState({ stage: "idle", reasoning: [] });

    (async () => {
      try {
        play("cast");
        const res = await fetch("/api/demo-prospect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        if (!res.body) return;
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (!cancelled) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const evt of events) {
            const lines = evt.split("\n");
            const eventLine = lines.find((l) => l.startsWith("event:"));
            const dataLine = lines.find((l) => l.startsWith("data:"));
            if (!eventLine || !dataLine) continue;
            const event = eventLine.slice(6).trim();
            const data = JSON.parse(dataLine.slice(5).trim());

            setState((s) => {
              switch (event) {
                case "prospect":
                  play("cast");
                  return { ...s, stage: "prospect", prospect: data };
                case "company":
                  play("cast");
                  return { ...s, stage: "company", company: data };
                case "market":
                  play("cast");
                  return { ...s, stage: "market", market: data };
                case "reasoning-start":
                  return { ...s, stage: "reasoning", reasoning: [] };
                case "reasoning-line":
                  return { ...s, stage: "reasoning", reasoning: [...s.reasoning, data.line] };
                case "email":
                  return { ...s, stage: "email", email: data };
                case "score":
                  play("chime");
                  setSparkleTrigger((t) => t + 1);
                  return { ...s, stage: "email", score: data.score };
                case "done":
                  return { ...s, stage: "done" };
                default:
                  return s;
              }
            });
          }
        }
      } catch {
        /* swallow */
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runKey, id]);

  const hasStarted = state.stage !== "idle";

  return (
    <div className="relative">
      {/* Connector wisp */}
      <ConnectorWisp active={hasStarted && state.stage !== "done"} />

      <div className="grid gap-3">
        <PipelineCard
          active={!!state.prospect}
          index={0}
          title="Prospect signals"
          annotation="The Personalization Assistant"
        >
          {state.prospect ? (
            <>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-lavender-100)] font-medium text-[var(--color-lavender-700)]">
                  {state.prospect.avatar}
                </span>
                <div>
                  <p className="font-medium text-[var(--ink-900)]">{state.prospect.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">
                    {state.prospect.role} · {state.prospect.company}
                  </p>
                </div>
              </div>
              {state.prospect.signals.map((s) => (
                <SignalRow key={s.label} label={s.label} detail={s.detail} />
              ))}
            </>
          ) : (
            <Placeholder label="Researching prospect…" />
          )}
        </PipelineCard>

        <PipelineCard
          active={!!state.company}
          index={1}
          title="Company signals"
          annotation="Pulled from real-time public sources"
        >
          {state.company ? (
            <>
              <p className="text-[11px] uppercase tracking-widest text-[var(--muted)]">
                {state.company.name}
              </p>
              {state.company.signals.map((s) => (
                <SignalRow key={s.label} label={s.label} detail={s.detail} />
              ))}
            </>
          ) : (
            <Placeholder label="Fetching company context…" />
          )}
        </PipelineCard>

        <PipelineCard
          active={!!state.market}
          index={2}
          title="Market signals"
          annotation="Category trends across our corpus"
        >
          {state.market ? (
            <>
              <p className="text-xs italic text-[var(--ink-700)]">{state.market.headline}</p>
              {state.market.signals.map((s) => (
                <SignalRow key={s.label} label={s.label} detail={s.detail} />
              ))}
            </>
          ) : (
            <Placeholder label="Reading the room…" />
          )}
        </PipelineCard>

        <ReasoningOrb
          active={state.stage === "reasoning" || state.stage === "email" || state.stage === "done"}
          lines={state.reasoning}
          done={state.stage === "email" || state.stage === "done"}
        />

        <PipelineCard
          active={!!state.email}
          index={4}
          title="Drafted email"
          annotation="The Coach scores this in real time"
        >
          {state.email ? (
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[var(--muted)]">
                Subject
              </p>
              <p className="mb-2 font-medium text-[var(--ink-900)]">
                {state.email.subject}
              </p>
              <div className="whitespace-pre-wrap rounded-lg bg-[var(--color-parchment-50)] p-3 text-[12px] leading-relaxed text-[var(--ink-700)]">
                {state.email.body}
              </div>
              <AnimatePresence>
                {state.score !== undefined && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mt-3 flex items-center justify-between rounded-lg border border-[var(--color-lavender-300)] bg-[var(--color-lavender-50)] px-3 py-2"
                  >
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[var(--color-lavender-700)]">
                        Lavender score
                      </span>
                      <p className="font-display text-2xl font-medium leading-none text-[var(--color-lavender-900)]">
                        {state.score}
                        <span className="text-base text-[var(--muted)]"> / 100</span>
                      </p>
                    </div>
                    <div className="relative">
                      <span className="rounded-full bg-[var(--color-sage-300)] px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[var(--ink-900)]">
                        #EmailWizard ✓
                      </span>
                      {state.score >= 90 && <Sparkle trigger={sparkleTrigger} />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Placeholder label="Drafting…" />
          )}
        </PipelineCard>
      </div>
    </div>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-[var(--color-parchment-50)] px-2.5 py-3 text-[var(--muted)]">
      <CandleFlicker />
      <span className="text-[11px] italic">{label}</span>
    </div>
  );
}

function CandleFlicker() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-3 w-1.5 rounded-full bg-gradient-to-t from-[var(--color-lavender-700)] to-[var(--color-sage-300)]"
      style={{
        animation: "candle-flicker 1.2s ease-in-out infinite",
        transformOrigin: "bottom center",
      }}
    />
  );
}

function ReasoningOrb({
  active,
  lines,
  done,
}: {
  active: boolean;
  lines: string[];
  done: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0.15, y: 16 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-[var(--color-lavender-300)] bg-gradient-to-br from-[var(--color-lavender-50)] via-white to-[var(--color-parchment-50)] p-4"
    >
      <div className="flex items-start gap-3">
        <div className="relative h-10 w-10 flex-shrink-0">
          <span
            className="absolute inset-0 rounded-full bg-[var(--color-lavender-500)] opacity-40 blur-md"
            style={{ animation: !done && active ? "breathe 2.4s ease-in-out infinite" : "none" }}
          />
          <span className="absolute inset-1 rounded-full bg-gradient-to-br from-[var(--color-lavender-300)] to-[var(--color-lavender-700)] shadow-inner" />
          <span className="absolute inset-3 rounded-full bg-white/70" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-[var(--color-lavender-700)]">
              ACI · Reasoning layer
            </span>
            <AnnotationPopoverInline label="Augmented Communication Intelligence" />
          </div>
          <h4 className="font-display text-sm font-medium text-[var(--ink-700)]">
            Why this email, why now
          </h4>
          <ul className="mt-2 space-y-1.5">
            <AnimatePresence initial={false}>
              {lines.map((line, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-2 text-[12px] leading-relaxed text-[var(--ink-700)]"
                >
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-lavender-500)]" />
                  <span>{line}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

import { AnnotationPopover } from "./AnnotationPopover";
function AnnotationPopoverInline({ label }: { label: string }) {
  return <AnnotationPopover label={label} />;
}

function ConnectorWisp({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-2 top-0 bottom-0 w-px"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(124,92,252,0.4) 30%, rgba(124,92,252,0.4) 70%, transparent 100%)",
      }}
    />
  );
}
