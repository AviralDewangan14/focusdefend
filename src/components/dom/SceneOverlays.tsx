"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Cpu, Download, PhoneCall, RefreshCw, ShieldCheck } from "lucide-react";
import { useStore } from "@/store/useStore";

const STAGES = [
  {
    title: "Intercept on device",
    summary:
      "When a restricted app opens, FocusDefend intercepts the launch natively on Android with under 2% daily battery impact.",
  },
  {
    title: "Complete a study sprint",
    summary:
      "Instead of a dead-end block screen, students answer short objective or essay challenges matched to their grade.",
  },
  {
    title: "Unlock a timed pass",
    summary:
      "Verified responses award Focus Credits toward a timed app pass, shifting screen time from entitlement to earned break.",
  },
];

const INITIAL_RULES = [
  { name: "YouTube", cost: "15 credits / 15m", restricted: true },
  { name: "Instagram", cost: "20 credits / 15m", restricted: true },
  { name: "TikTok", cost: "20 credits / 15m", restricted: true },
  { name: "Phone & Emergency", cost: "Always allowed", restricted: false },
];

const CURFEW_OPTIONS = ["21:30", "22:00", "22:30"] as const;

export default function SceneOverlays() {
  const { setOtaModalOpen, otaVersion } = useStore();
  const [rules, setRules] = useState(INITIAL_RULES);
  const [curfew, setCurfew] = useState<(typeof CURFEW_OPTIONS)[number]>("22:00");

  const toggleRule = (index: number) => {
    if (index === 3) return;
    setRules((prev) =>
      prev.map((item, i) => (i === index ? { ...item, restricted: !item.restricted } : item))
    );
  };

  return (
    <div className="w-full">
      {/* Three-Stage Mechanism Strip */}
      <section
        id="how-it-works"
        className="w-full border-t border-[var(--hairline)] bg-[var(--surface-recessed)]/40"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
              How the study gate works
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Three deterministic steps replace daily screen-time arguments with clear rules and
              verifiable effort.
            </p>
          </div>

          <div className="grid md:grid-cols-3 border-t border-[var(--hairline)]">
            {STAGES.map((stage, idx) => (
              <div
                key={stage.title}
                className={`py-8 md:pr-8 ${
                  idx > 0
                    ? "md:pl-8 md:border-l border-t md:border-t-0 border-[var(--hairline)]"
                    : ""
                }`}
              >
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] mb-2.5">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Architecture */}
      <section className="w-full border-t border-[var(--hairline)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
                Engineered for real family routines
              </h2>
              <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                Parents set boundaries once; students see exactly how much focus unlocks their next
                break.
              </p>
            </div>
            <Link
              href="/screens"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-cobalt)] hover:underline shrink-0"
            >
              <span>Inspect all mobile screens</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Large Bento Tile: Interactive Parent Boundary Console */}
            <div className="lg:col-span-7 rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] overflow-hidden flex flex-col justify-between">
              <div className="px-5 py-4 border-b border-[var(--hairline)] bg-[var(--surface-recessed)]/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
                  <Clock size={14} className="text-[var(--accent-cobalt)]" aria-hidden="true" />
                  <span>Parent Dashboard · App rules &amp; curfew</span>
                </div>

                <div className="flex items-center gap-1" role="group" aria-label="Bedtime curfew">
                  {CURFEW_OPTIONS.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setCurfew(time)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                        curfew === time
                          ? "bg-[var(--accent-cobalt)] text-white"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--hairline)]">
                {rules.map((rule, idx) => {
                  const locked = idx === 3;
                  return (
                    <div
                      key={rule.name}
                      className="px-5 py-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--ink-primary)]">{rule.name}</p>
                        <p className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                          {rule.cost}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => toggleRule(idx)}
                        aria-pressed={rule.restricted}
                        className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          locked
                            ? "border-[var(--hairline)] text-[var(--ink-muted)] cursor-not-allowed"
                            : rule.restricted
                            ? "border-[var(--accent-cobalt)]/40 bg-[var(--accent-cobalt)]/10 text-[var(--accent-cobalt)] cursor-pointer"
                            : "border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-secondary)] cursor-pointer"
                        }`}
                      >
                        {locked ? "Exempt" : rule.restricted ? "Gated" : "Open"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Stacked Bento Tiles */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="p-6 rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] space-y-2.5 flex-1">
                <div className="flex items-center gap-2.5 text-[var(--ink-primary)] font-medium text-base">
                  <Cpu
                    size={17}
                    strokeWidth={1.75}
                    className="text-[var(--accent-cobalt)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Native Android interception</span>
                </div>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Runs locally on Android 10–15 using an optimized foreground service with under 2%
                  daily battery impact and zero cloud pixel streaming.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] space-y-2.5 flex-1">
                <div className="flex items-center gap-2.5 text-[var(--ink-primary)] font-medium text-base">
                  <PhoneCall
                    size={17}
                    strokeWidth={1.75}
                    className="text-[var(--accent-cobalt)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Emergency access stays open</span>
                </div>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  Core phone calls, SMS, and emergency dialers are never restricted by app-gating
                  rules.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-[var(--hairline)] bg-[var(--surface-elevated)] flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink-primary)]">
                    <ShieldCheck
                      size={16}
                      className="text-[var(--accent-emerald)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>SHA-256 verified OTA</span>
                  </div>
                  <p className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                    Channel v{otaVersion} · Integrity checked
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOtaModalOpen(true)}
                  className="px-3.5 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-canvas)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-muted)] cursor-pointer shrink-0 transition-colors"
                >
                  Open Hub
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Action Band */}
      <section className="w-full border-t border-[var(--hairline)] bg-[var(--surface-elevated)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] mb-3 text-balance">
              Insights that empower families
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Review study retention, challenge accuracy, and screen limits with live telemetry
              directly from your device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/FocusDefend.apk"
              download="FocusDefend.apk"
              className="min-h-[48px] px-6 py-3 rounded-xl font-medium text-sm sm:text-base text-white bg-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt-hover)] inline-flex items-center gap-2.5 transition-colors"
            >
              <Download size={18} strokeWidth={1.75} aria-hidden="true" />
              Download FocusDefend APK
            </a>
            <button
              type="button"
              onClick={() => setOtaModalOpen(true)}
              className="min-h-[48px] px-5 py-3 rounded-xl font-medium text-sm sm:text-base border border-[var(--hairline)] bg-[var(--surface-canvas)] text-[var(--ink-primary)] hover:border-[var(--ink-muted)] inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <RefreshCw
                size={15}
                strokeWidth={1.75}
                className="text-[var(--accent-emerald)]"
                aria-hidden="true"
              />
              OTA update center
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
