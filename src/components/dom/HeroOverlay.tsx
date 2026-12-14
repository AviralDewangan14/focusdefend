"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Download, Lock, RotateCcw, Unlock } from "lucide-react";

interface SampleChallenge {
  app: string;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  rewardMinutes: number;
}

const SAMPLE_CHALLENGES: SampleChallenge[] = [
  {
    app: "YouTube",
    subject: "Physics",
    question: "A 2 kg object accelerates at 3 m/s². What net force acts on it?",
    options: ["5 N", "6 N", "1.5 N"],
    correctIndex: 1,
    rewardMinutes: 15,
  },
  {
    app: "Instagram",
    subject: "Algebra",
    question: "If 3x − 7 = 11, what is the value of x?",
    options: ["4", "6", "8"],
    correctIndex: 1,
    rewardMinutes: 15,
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
    <section
      id="hero"
      className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Thesis & Primary Actions */}
        <div className="lg:col-span-7 space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-[var(--ink-primary)] text-balance">
            Where learning unlocks freedom
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-xl leading-relaxed">
            An Android parental control platform that intercepts distracting apps on-device and
            unlocks timed access only when students solve curriculum challenges.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/FocusDefend.apk"
              download="FocusDefend.apk"
              className="px-6 py-3 rounded-xl font-medium text-sm sm:text-base text-white bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-hover)] inline-flex items-center gap-2.5 transition-colors"
            >
              <Download size={18} strokeWidth={1.75} aria-hidden="true" />
              Download for Android
            </a>
            <a
              href="#how-it-works"
              className="px-5 py-3 rounded-xl font-medium text-sm sm:text-base border border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:border-[var(--ink-muted)] inline-flex items-center gap-2 transition-colors"
            >
              <span>Explore system</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[var(--ink-muted)]">
            <span className="font-mono tabular-nums">Android 10–15 (ARM64)</span>
            <span className="font-mono tabular-nums">&lt;2% daily battery impact</span>
            <span>Emergency calls never blocked</span>
          </div>
        </div>

        {/* Right: Interactive Live Study-Gate Console */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] overflow-hidden">
            {/* Console Header */}
            <div className="px-5 py-3.5 border-b border-[var(--hairline)] bg-[var(--surface-recessed)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
                {isUnlocked ? (
                  <Unlock size={14} className="text-[var(--accent-emerald)]" aria-hidden="true" />
                ) : (
                  <Lock size={14} className="text-[var(--accent-cobalt)]" aria-hidden="true" />
                )}
                <span>
                  {isUnlocked
                    ? `${challenge.app} unlocked (${challenge.rewardMinutes}m pass)`
                    : `${challenge.app} intercepted`}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {SAMPLE_CHALLENGES.map((item, idx) => (
                  <button
                    key={item.app}
                    type="button"
                    onClick={() => handleSelectChallenge(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      challengeIdx === idx
                        ? "bg-[var(--accent-cobalt)] text-white"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {item.app}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Challenge Body */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>Interactive preview · {challenge.subject}</span>
                <span className="font-mono tabular-nums">+{challenge.rewardMinutes}m pass</span>
              </div>

              <p className="text-base font-medium text-[var(--ink-primary)] leading-snug">
                {challenge.question}
              </p>

              <div className="space-y-2.5">
                {challenge.options.map((option, idx) => {
                  const isPicked = selectedOption === idx;
                  const isCorrect = idx === challenge.correctIndex;
                  let btnStyle =
                    "border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-cobalt)]";
                  if (isPicked && isCorrect) {
                    btnStyle =
                      "border-[var(--accent-emerald)] bg-[var(--accent-emerald)]/12 text-[var(--ink-primary)]";
                  } else if (isPicked && !isCorrect) {
                    btnStyle = "border-red-500/60 bg-red-500/10 text-[var(--ink-primary)]";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${btnStyle}`}
                    >
                      <span>{option}</span>
                      {isPicked && isCorrect && (
                        <CheckCircle2
                          size={16}
                          className="text-[var(--accent-emerald)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-[var(--hairline)] flex items-center justify-between text-xs">
                <span
                  className={
                    isUnlocked
                      ? "text-[var(--accent-emerald)] font-medium"
                      : isWrong
                      ? "text-red-500 font-medium"
                      : "text-[var(--ink-muted)]"
                  }
                >
                  {isUnlocked
                    ? `Verified. ${challenge.rewardMinutes}-minute pass granted.`
                    : isWrong
                    ? "Try again to earn the unlock pass."
                    : "Select an answer to test the study gate."}
                </span>

                {selectedOption !== null && (
                  <button
                    type="button"
                    onClick={() => setSelectedOption(null)}
                    className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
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
    </section>
  );
}
