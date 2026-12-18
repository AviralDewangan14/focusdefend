"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Lock,
  RotateCcw,
  ShieldCheck,
  Unlock,
} from "lucide-react";

interface SampleChallenge {
  app: string;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  rewardMinutes: number;
  creditsReward: number;
}

const SAMPLE_CHALLENGES: SampleChallenge[] = [
  {
    app: "YouTube",
    subject: "Physics",
    question: "A 2 kg object accelerates at 3 m/s². What net force acts on it?",
    options: ["5 N", "6 N", "1.5 N"],
    correctIndex: 1,
    rewardMinutes: 15,
    creditsReward: 15,
  },
  {
    app: "Instagram",
    subject: "Algebra",
    question: "If 3x − 7 = 11, what is the value of x?",
    options: ["4", "6", "8"],
    correctIndex: 1,
    rewardMinutes: 15,
    creditsReward: 20,
  },
  {
    app: "Minecraft",
    subject: "Chemistry",
    question: "Which gas makes up roughly 78% of Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen"],
    correctIndex: 2,
    rewardMinutes: 20,
    creditsReward: 25,
  },
];

export default function HeroOverlay() {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const challenge = SAMPLE_CHALLENGES[challengeIdx];
  const isUnlocked = selectedOption === challenge.correctIndex;
  const isWrong = selectedOption !== null && selectedOption !== challenge.correctIndex;

  const handleSelectChallenge = (idx: number) => {
    setChallengeIdx(idx);
    setSelectedOption(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        className="min-h-[calc(100dvh-4rem)] w-full max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16 flex items-center"
      >
        <div className="w-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Thesis & Primary Actions */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-[-0.03em] leading-[1.03] text-[var(--ink-primary)] text-balance">
              Where learning unlocks freedom
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[52ch] leading-relaxed">
              An Android parental control platform that intercepts distracting apps on-device and
              unlocks timed access only when students solve curriculum challenges.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/FocusDefend.apk"
                download="FocusDefend.apk"
                className="tactile-press min-h-[48px] px-6 py-3 rounded-xl font-medium text-sm sm:text-base text-white bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-hover)] inline-flex items-center gap-2.5"
              >
                <Download size={18} strokeWidth={1.75} aria-hidden="true" />
                Download for Android
              </a>
              <a
                href="#how-it-works"
                className="tactile-press min-h-[48px] px-5 py-3 rounded-xl font-medium text-sm sm:text-base border border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:border-[var(--ink-muted)] inline-flex items-center gap-2"
              >
                <span>Explore system</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <Link
                href="/screens"
                className="tactile-press min-h-[48px] px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center"
              >
                App screens
              </Link>
            </div>

            <div className="pt-5 border-t border-[var(--hairline)] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[var(--ink-muted)]">
              <div>
                <p className="font-mono tabular-nums text-[var(--ink-primary)] font-medium">
                  v3.9.5 · Build 85
                </p>
                <p>Android 10–15 (ARM64)</p>
              </div>
              <div>
                <p className="font-mono tabular-nums text-[var(--ink-primary)] font-medium">
                  &lt;2% daily battery
                </p>
                <p>On-device interception</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[var(--ink-primary)] font-medium">Emergency open</p>
                <p>Calls &amp; SMS never blocked</p>
              </div>
            </div>
          </div>

          {/* Right: Tactile Android Study-Gate Device Console */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px] rounded-[1.75rem] border border-[var(--hairline)] bg-[var(--surface-recessed)] p-2.5 shadow-[0_24px_60px_-20px_rgba(11,18,33,0.35)]">
              <div className="rounded-[1.25rem] border border-[var(--hairline)] bg-[var(--surface-elevated)] overflow-hidden">
                {/* Android Hardware Top Bar */}
                <div className="px-5 pt-3 pb-2.5 border-b border-[var(--hairline)] flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)]">
                  <span className="tabular-nums">9:41</span>
                  <span className="w-16 h-1.5 rounded-full bg-[var(--hairline)]" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1 text-[var(--accent-emerald)]">
                    <ShieldCheck size={12} aria-hidden="true" />
                    <span>Active</span>
                  </span>
                </div>

                {/* Intercepted App Switcher with Apple-style shared-element spring pill */}
                <div className="px-4 py-3 border-b border-[var(--hairline)] bg-[var(--surface-recessed)]/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)] min-w-0">
                    {isUnlocked ? (
                      <Unlock
                        size={14}
                        className="text-[var(--accent-emerald)] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Lock
                        size={14}
                        className="text-[var(--accent-cobalt)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">
                      {isUnlocked ? `${challenge.app} unlocked` : `${challenge.app} gated`}
                    </span>
                  </div>

                  <div className="flex items-center gap-0.5 rounded-lg bg-[var(--surface-canvas)] p-0.5 border border-[var(--hairline)]">
                    {SAMPLE_CHALLENGES.map((item, idx) => {
                      const active = challengeIdx === idx;
                      return (
                        <button
                          key={item.app}
                          type="button"
                          onClick={() => handleSelectChallenge(idx)}
                          className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? "text-white"
                              : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-app-pill"
                              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                              className="absolute inset-0 rounded-md bg-[var(--accent-cobalt)]"
                            />
                          )}
                          <span className="relative z-10">{item.app}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Study Challenge Body */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--ink-muted)]">{challenge.subject} sprint</span>
                    <span className="font-mono tabular-nums text-[var(--accent-cobalt)] font-medium">
                      +{challenge.creditsReward} credits · {challenge.rewardMinutes}m pass
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={challenge.app}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                      className="space-y-4"
                    >
                      <p className="text-[15px] font-medium text-[var(--ink-primary)] leading-snug">
                        {challenge.question}
                      </p>

                      <div className="space-y-2">
                        {challenge.options.map((option, idx) => {
                          const isPicked = selectedOption === idx;
                          const isCorrect = idx === challenge.correctIndex;
                          let btnStyle =
                            "border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)]";
                          if (isPicked && isCorrect) {
                            btnStyle =
                              "border-[var(--accent-emerald)] bg-[var(--accent-emerald)]/12 text-[var(--ink-primary)]";
                          } else if (isPicked && !isCorrect) {
                            btnStyle =
                              "border-red-500/60 bg-red-500/10 text-[var(--ink-primary)]";
                          }

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setSelectedOption(idx)}
                              className={`tactile-press w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium flex items-center justify-between cursor-pointer ${btnStyle}`}
                            >
                              <span>{option}</span>
                              {isPicked && isCorrect && (
                                <CheckCircle2
                                  size={16}
                                  className="text-[var(--accent-emerald)] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Live Credit & Pass Progress Bar */}
                  <div className="pt-2 space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-[var(--surface-recessed)] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[var(--accent-emerald)]"
                        initial={false}
                        animate={{ width: isUnlocked ? "100%" : "0%" }}
                        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span
                        className={
                          isUnlocked
                            ? "text-[var(--accent-emerald)] font-medium font-mono tabular-nums"
                            : isWrong
                            ? "text-red-500 font-medium"
                            : "text-[var(--ink-muted)]"
                        }
                      >
                        {isUnlocked
                          ? `Verified · ${challenge.rewardMinutes}:00 pass active`
                          : isWrong
                          ? "Incorrect — try another option."
                          : "Answer to test the on-device study gate."}
                      </span>

                      {selectedOption !== null && (
                        <button
                          type="button"
                          onClick={() => setSelectedOption(null)}
                          className="tactile-press inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0"
                        >
                          <RotateCcw size={12} aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
