"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Round1SpellCheck } from "./Round1SpellCheck";
import { Round2Reforge } from "./Round2Reforge";
import { Round3ScoreDial } from "./Round3ScoreDial";
import { ScoreCard } from "./ScoreCard";
import { Leaderboard } from "./Leaderboard";
import { Sigil } from "@/components/fx/Sigil";
import { useSound } from "@/components/providers/SoundProvider";

export function WizardChallenge() {
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const { play } = useSound();

  const advance = (score: number) => {
    setScores((s) => [...s, score]);
    setTimeout(() => {
      play("unfurl");
      setRound((r) => r + 1);
    }, 900);
  };

  const total = scores.length === 3 ? Math.round(scores.reduce((a, b) => a + b, 0) / 3) : 0;

  const restart = () => {
    setRound(0);
    setScores([]);
  };

  return (
    <section
      id="wizard"
      aria-labelledby="wizard-heading"
      className="relative overflow-hidden px-6 py-24 lg:px-10"
    >
      <Sigil
        kind="key"
        className="pointer-events-none absolute -left-10 top-12 h-56 w-56 text-[var(--color-lavender-300)] opacity-[0.08]"
      />

      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            The Email Wizard Challenge
          </p>
          <h2
            id="wizard-heading"
            className="font-display mt-2 text-4xl font-medium leading-tight text-[var(--fg)] md:text-5xl"
          >
            Are you a real Email Wizard? Prove it.
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            Three rounds. Sixty seconds. One score. Earn your rank.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="parchment-card relative overflow-hidden p-8">
            <Progress round={round} />
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={round}
                  initial={{ opacity: 0, y: 20, rotateX: -8 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20, rotateX: 8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "top center" }}
                >
                  {round === 0 && <Round1SpellCheck onDone={advance} />}
                  {round === 1 && <Round2Reforge onDone={advance} />}
                  {round === 2 && <Round3ScoreDial onDone={advance} />}
                  {round >= 3 && (
                    <div>
                      <ScoreCard score={total} />
                      <button
                        type="button"
                        onClick={restart}
                        className="mt-6 text-sm text-[var(--muted)] underline-offset-4 hover:text-[var(--fg)] hover:underline"
                      >
                        Cast again
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <Leaderboard />
        </div>
      </div>
    </section>
  );
}

function Progress({ round }: { round: number }) {
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded-full transition-colors ${
            i <= Math.min(round, 2)
              ? "bg-[var(--color-lavender-500)]"
              : "bg-[var(--color-border)]"
          }`}
        />
      ))}
      <span className="ml-3 text-xs uppercase tracking-widest text-[var(--muted)]">
        {Math.min(round, 2) + 1} / 3
      </span>
    </div>
  );
}
